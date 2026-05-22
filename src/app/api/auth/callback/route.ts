import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { type EmailOtpType } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || origin
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType || 'magiclink'
  // default redirection should go to /lms/dashboard for this application
  const next = searchParams.get('next') ?? '/lms/dashboard'

  const cookieStore = await cookies()

  if (token_hash) {
    console.log('[Auth Callback] Verifying token_hash via standard SSR client...');

    const response = NextResponse.redirect(`${appUrl}${next}`)

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options })
            response.cookies.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.set({ name, value: '', ...options })
            response.cookies.set({ name, value: '', ...options })
          },
        },
      }
    )

    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      type,
    })

    if (!error) {
      console.log('[Auth Callback] Standard verifyOtp successful.');
      return response
    } else {
      console.error('[Auth Callback] verifyOtp failed:', error)
    }
  } else if (code) {
    console.log('[Auth Callback] Verifying auth code via standard SSR client...');

    const response = NextResponse.redirect(`${appUrl}${next}`)

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options })
            response.cookies.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.set({ name, value: '', ...options })
            response.cookies.set({ name, value: '', ...options })
          },
        },
      }
    )

    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      console.log('[Auth Callback] Standard auth code exchange successful.');
      return response
    } else {
      console.error('[Auth Callback] exchangeCodeForSession failed:', error)
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${appUrl}/login?error=auth_failed&reason=verify_otp_or_code_exchange_failed`)
}

