import { type NextRequest, NextResponse } from 'next/server'

import { hasPublicEnv } from '@/config/env'
import { sanitizeNextPath } from '@/infrastructure/supabase/auth'
import { createSupabaseServerClient } from '@/infrastructure/supabase/server'

export async function GET(request: NextRequest) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')
  const next = sanitizeNextPath(url.searchParams.get('next'))

  if (!hasPublicEnv()) {
    return NextResponse.redirect(new URL('/login?error=configuration', url.origin))
  }

  if (code) {
    const client = await createSupabaseServerClient()
    const { error } = await client.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(new URL(next, url.origin))
  }

  return NextResponse.redirect(new URL('/login?error=callback', url.origin))
}
