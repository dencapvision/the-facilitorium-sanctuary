import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createAdminClient } from '@/utils/supabase/admin'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams, origin } = new URL(req.url)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || origin
  const getFailUrl = (reason: string) => `${appUrl}/login?error=auth_failed&reason=${reason}`

  // LINE error callback
  if (searchParams.get('error')) {
    console.error('[LINE] OAuth error:', searchParams.get('error_description'))
    return NextResponse.redirect(getFailUrl(`line_oauth_err_${searchParams.get('error')}`))
  }

  const code = searchParams.get('code')
  const state = searchParams.get('state')

  // Verify CSRF state
  const cookieStore = await cookies()
  const storedState = cookieStore.get('line_oauth_state')?.value
  const nextRoute = cookieStore.get('line_oauth_next')?.value ?? '/lms/dashboard'
  // Clear the state and next cookies
  cookieStore.set('line_oauth_state', '', { maxAge: 0, path: '/' })
  cookieStore.set('line_oauth_next', '', { maxAge: 0, path: '/' })

  if (!code || !state || state !== storedState) {
    console.error('[LINE] State mismatch or missing code', {
      hasCode: !!code,
      hasState: !!state,
      hasStoredState: !!storedState,
      stateMatch: state === storedState
    })
    return NextResponse.redirect(
      getFailUrl(
        !code ? 'missing_code' : !state ? 'missing_state' : !storedState ? 'missing_cookie_state' : 'state_mismatch'
      )
    )
  }

  // ── Step 1: Exchange authorization code for LINE tokens ──────────────────
  const tokenRes = await fetch('https://api.line.me/oauth2/v2.1/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: `${appUrl}/api/auth/line/callback`,
      client_id: process.env.LINE_LOGIN_CHANNEL_ID!,
      client_secret: process.env.LINE_LOGIN_CHANNEL_SECRET!,
    }),
  })

  if (!tokenRes.ok) {
    const errorText = await tokenRes.text()
    console.error('[LINE] Token exchange failed:', errorText)
    let errorDetail = 'token_exchange_failed'
    try {
      const errJson = JSON.parse(errorText)
      if (errJson.error) {
        errorDetail = `token_exchange_${errJson.error}`
      }
    } catch (_) {}
    return NextResponse.redirect(getFailUrl(errorDetail))
  }

  const tokens: { access_token: string; id_token?: string } = await tokenRes.json()

  // ── Step 2: Get LINE user profile ────────────────────────────────────────
  const profileRes = await fetch('https://api.line.me/v2/profile', {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  })

  if (!profileRes.ok) {
    const errorText = await profileRes.text()
    console.error('[LINE] Profile fetch failed:', errorText)
    let errorDetail = 'profile_fetch_failed'
    try {
      const errJson = JSON.parse(errorText)
      if (errJson.error) {
        errorDetail = `profile_${errJson.error}`
      }
    } catch (_) {}
    return NextResponse.redirect(getFailUrl(errorDetail))
  }

  const profile: { userId: string; displayName: string; pictureUrl?: string } =
    await profileRes.json()

  // Extract email from OIDC id_token payload (only if LINE granted it)
  let lineEmail: string | null = null
  if (tokens.id_token) {
    try {
      const base64Url = tokens.id_token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = Buffer.from(base64, 'base64').toString('utf8')
      const payload = JSON.parse(jsonPayload)
      lineEmail = payload.email ?? null
    } catch (e) {
      console.error('[LINE] id_token decode failed:', e)
      // id_token decode failed — email stays null
    }
  }

  // Use real email if available, otherwise use a stable synthetic one
  const email = lineEmail ?? `${profile.userId}@line.facilitorium`

  const supabaseAdmin = createAdminClient()

  // ── Step 3: Find or create Supabase user ─────────────────────────────────
  let userEmail = email
  let existingRow = null

  const { data: foundRow } = await supabaseAdmin
    .from('users')
    .select('id, email')
    .eq('line_user_id', profile.userId)
    .maybeSingle()

  if (foundRow) {
    existingRow = foundRow
    userEmail = foundRow.email
  } else {
    // 1. ถ้าไม่เจอจาก line_user_id แต่มี email จริงจาก LINE ลองเช็คว่าผู้ใช้เคยสมัครไว้แล้วหรือไม่
    let rowByEmail = null
    if (lineEmail) {
      const { data: foundUser } = await supabaseAdmin
        .from('users')
        .select('id, email')
        .eq('email', lineEmail)
        .maybeSingle()
      rowByEmail = foundUser
    }

    if (rowByEmail) {
      // 2. กรณีพบผู้ใช้ที่มีอีเมลตรงกัน: ทำการผูกบัญชี (Link Account)
      console.log(`[LINE] Auto-linking existing email ${lineEmail} to LINE ID ${profile.userId}`)
      
      // อัปเดตข้อมูล LINE ID ลงใน public.users
      const { error: updateErr } = await supabaseAdmin
        .from('users')
        .update({ line_user_id: profile.userId, name: profile.displayName })
        .eq('id', rowByEmail.id)
        
      if (updateErr) {
        console.error('[LINE] Failed to update line_user_id for existing user:', updateErr)
      }

      // อัปเดต metadata บน auth.users ของ Supabase ให้สอดคล้องกัน
      await supabaseAdmin.auth.admin.updateUserById(
        rowByEmail.id,
        {
          user_metadata: {
            sub: profile.userId,
            full_name: profile.displayName,
            avatar_url: profile.pictureUrl ?? null,
            line_id: profile.userId,
          }
        }
      )

      existingRow = rowByEmail
      userEmail = rowByEmail.email
    } else {
      // 3. กรณีเป็นผู้ใช้ใหม่เอี่ยม: สร้างบัญชีตามเดิม
      let createdUser = null

      const { data: created, error: createErr } =
        await supabaseAdmin.auth.admin.createUser({
          email,
          email_confirm: true,
          user_metadata: {
            sub: profile.userId,          // trigger reads this → line_user_id
            full_name: profile.displayName,
            avatar_url: profile.pictureUrl ?? null,
            line_id: profile.userId,
          },
        })

      if (createErr) {
        // หากได้รับข้อผิดพลาดว่าผู้ใช้นี้สมัครอยู่แล้ว (Already registered) ให้ดึงข้อมูลมาแทน
        if (createErr.message.includes('already been registered') || createErr.message.includes('already registered')) {
          console.log(`[LINE] User ${email} already exists in auth.users, retrieving directly from auth schema...`)
          const { data: authUser, error: authUserErr } = await (supabaseAdmin as any)
            .schema('auth')
            .from('users')
            .select('id, email')
            .eq('email', email)
            .maybeSingle()
          
          if (!authUserErr && authUser) {
            createdUser = { id: authUser.id, email: authUser.email } as any
          } else {
            console.error('[LINE] Retrieving user from auth schema failed after conflict:', authUserErr)
            return NextResponse.redirect(getFailUrl('user_retrieval_failed'))
          }
        } else {
          console.error('[LINE] createUser failed:', createErr)
          const errMsg = encodeURIComponent(createErr.message)
          return NextResponse.redirect(getFailUrl(`user_creation_failed_${errMsg}`))
        }
      } else if (created.user) {
        createdUser = created.user
      }

      if (!createdUser) {
        return NextResponse.redirect(getFailUrl('user_creation_failed_unknown'))
      }

      // Sync line_user_id ไปที่ public.users (ใช้ upsert แทน เพื่อเสถียรภาพ 100% เผื่อข้อมูลฝั่ง public.users ตกหล่น)
      const { error: syncErr } = await supabaseAdmin
        .from('users')
        .upsert({
          id: createdUser.id,
          email: createdUser.email!,
          line_user_id: profile.userId,
          name: profile.displayName
        }, {
          onConflict: 'id'
        })

      if (syncErr) {
        console.error('[LINE] Failed to sync to public.users:', syncErr)
      }

      existingRow = { id: createdUser.id, email: createdUser.email! }
      userEmail = createdUser.email!
    }
  }

  // ── Step 4: Generate magic link → creates a Supabase session ─────────────
  // redirectTo points at our PKCE callback so cookies are set server-side.
  const { data: linkData, error: linkErr } =
    await supabaseAdmin.auth.admin.generateLink({
      type: 'magiclink',
      email: userEmail,
      options: {
        redirectTo: `${appUrl}/api/auth/callback?next=${encodeURIComponent(nextRoute)}`,
      },
    })

  if (linkErr || !linkData?.properties?.hashed_token) {
    console.error('[LINE] generateLink failed or missing hashed_token:', linkErr)
    return NextResponse.redirect(getFailUrl('generate_link_failed'))
  }

  const tokenHash = linkData.properties.hashed_token
  // Redirect to our server-side callback with token_hash and type=magiclink
  const redirectUrl = `${appUrl}/api/auth/callback?token_hash=${tokenHash}&type=magiclink&next=${encodeURIComponent(nextRoute)}`
  
  return NextResponse.redirect(redirectUrl)
}
