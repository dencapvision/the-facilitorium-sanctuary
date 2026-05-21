import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { type EmailOtpType } from '@supabase/supabase-js'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || origin
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType || 'magiclink'
  // default redirection should go to /lms/dashboard for this application
  const next = searchParams.get('next') ?? '/lms/dashboard'

  // Create the redirect response beforehand so we can attach Set-Cookie headers to it
  const response = NextResponse.redirect(`${appUrl}${next}`)

  if (token_hash || code) {
    const cookieStore = await cookies()

    // Create a Supabase server client that syncs cookie updates directly to our redirect response
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            try {
              cookieStore.set({ name, value, ...options })
            } catch (_) {}
            response.cookies.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            try {
              cookieStore.set({ name, value: '', ...options })
            } catch (_) {}
            response.cookies.set({ name, value: '', ...options })
          },
        },
      }
    )

    if (token_hash) {
      const { error } = await supabase.auth.verifyOtp({ token_hash, type })
      if (!error) {
        return response
      } else {
        console.error('[Auth Callback] verifyOtp failed:', error)
      }
    } else if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      if (!error) {
        return response
      } else {
        console.error('[Auth Callback] exchangeCodeForSession failed:', error)
      }
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${appUrl}/login?error=auth_failed&reason=verify_otp_or_code_exchange_failed`)
}
