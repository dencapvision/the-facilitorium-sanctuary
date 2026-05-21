import { NextResponse } from 'next/server'
// The client-side supabase import might not work here as we need the server-side client to exchange the code
import { createClient } from '@/utils/supabase/server'
import { type EmailOtpType } from '@supabase/supabase-js'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || origin
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType || 'magiclink'
  // default redirection should go to /lms/dashboard for this application
  const next = searchParams.get('next') ?? '/lms/dashboard'

  if (token_hash) {
    const supabase = await createClient()
    const { error } = await supabase.auth.verifyOtp({ token_hash, type })
    if (!error) {
      return NextResponse.redirect(`${appUrl}${next}`)
    } else {
      console.error('[Auth Callback] verifyOtp failed:', error)
    }
  } else if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${appUrl}${next}`)
    } else {
      console.error('[Auth Callback] exchangeCodeForSession failed:', error)
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${appUrl}/login?error=auth_failed&reason=verify_otp_or_code_exchange_failed`)
}
