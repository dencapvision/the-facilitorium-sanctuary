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

  // Create the redirect response beforehand so we can attach Set-Cookie headers to it
  const response = NextResponse.redirect(`${appUrl}${next}`)

  if (token_hash) {
    console.log('[Auth Callback] Verifying token_hash via lightweight REST API...');
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    
    try {
      const verifyRes = await fetch(`${supabaseUrl}/auth/v1/verify?type=${type}`, {
        method: 'POST',
        headers: {
          'apikey': supabaseKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token_hash }),
      });

      if (!verifyRes.ok) {
        const errText = await verifyRes.text();
        console.error('[Auth Callback] verifyOtp REST API failed:', errText);
        return NextResponse.redirect(`${appUrl}/login?error=auth_failed&reason=verify_otp_failed_response`);
      }

      const tokenData = await verifyRes.json();
      if (tokenData.access_token && tokenData.refresh_token) {
        const refId = new URL(supabaseUrl).hostname.split('.')[0];
        const cookieName = `sb-${refId}-auth-token`;
        const sessionData = {
          access_token: tokenData.access_token,
          refresh_token: tokenData.refresh_token,
          expires_at: Math.floor(Date.now() / 1000) + tokenData.expires_in,
        };

        response.cookies.set(cookieName, JSON.stringify(sessionData), {
          path: '/',
          httpOnly: true,
          secure: true,
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 * 365, // 1 year
        });

        console.log('[Auth Callback] Lightweight verifyOtp successful, session cookie set.');
        return response;
      } else {
        console.error('[Auth Callback] verifyOtp response missing tokens:', tokenData);
      }
    } catch (err) {
      console.error('[Auth Callback] Exception during lightweight verifyOtp:', err);
    }
  } else if (code) {
    console.log('[Auth Callback] Verifying auth code via standard SSR client...');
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
            response.cookies.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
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

