'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { hasPublicEnv } from '@/config/env'
import { sanitizeNextPath } from '@/infrastructure/supabase/auth'
import { createSupabaseServerClient } from '@/infrastructure/supabase/server'

function configured() {
  if (!hasPublicEnv()) redirect('/login?error=configuration')
}

export async function signInWithGoogle(formData: FormData) {
  configured()
  const next = sanitizeNextPath(formData.get('next')?.toString() ?? null)
  const origin = (await headers()).get('origin') ?? 'http://localhost:3000'
  const client = await createSupabaseServerClient()
  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
  })

  if (error || !data.url) redirect('/login?error=oauth')
  redirect(data.url as `https://${string}`)
}

export async function sendMagicLink(formData: FormData) {
  configured()
  const email = formData.get('email')?.toString().trim().toLowerCase()
  const next = sanitizeNextPath(formData.get('next')?.toString() ?? null)
  if (!email || !email.includes('@')) redirect('/login?error=email')

  const origin = (await headers()).get('origin') ?? 'http://localhost:3000'
  const client = await createSupabaseServerClient()
  const { error } = await client.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
      shouldCreateUser: true,
    },
  })

  if (error) redirect('/login?error=email_provider')
  redirect(`/login?sent=1&next=${encodeURIComponent(next)}`)
}

export async function signOut() {
  if (hasPublicEnv()) {
    const client = await createSupabaseServerClient()
    await client.auth.signOut()
  }
  redirect('/login?signed_out=1')
}
