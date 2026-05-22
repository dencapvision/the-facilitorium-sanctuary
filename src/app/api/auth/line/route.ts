import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { origin, searchParams } = new URL(req.url)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || origin

  const channelId = process.env.LINE_LOGIN_CHANNEL_ID
  if (!channelId) {
    console.error('[LINE] LINE_LOGIN_CHANNEL_ID is not set')
    return NextResponse.redirect(`${appUrl}/login?error=auth_failed&reason=missing_channel_id`)
  }

  const state = crypto.randomUUID()
  const next = searchParams.get('next') ?? '/lms/dashboard'
  const cookieStore = await cookies()

  cookieStore.set('line_oauth_state', state, {
    httpOnly: true,
    secure: true, // Force secure since production uses HTTPS
    sameSite: 'lax',
    maxAge: 300, // 5 minutes
    path: '/',
  })

  cookieStore.set('line_oauth_next', next, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 300, // 5 minutes
    path: '/',
  })

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: channelId,
    redirect_uri: `${appUrl}/api/auth/line/callback`,
    state,
    scope: 'profile openid email',
  })

  return NextResponse.redirect(
    `https://access.line.me/oauth2/v2.1/authorize?${params.toString()}`
  )
}
