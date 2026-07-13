import { redirect } from 'next/navigation'

import { hasPublicEnv } from '@/config/env'

import { createSupabaseServerClient } from './server'

export function sanitizeNextPath(value: string | null, fallback = '/dashboard') {
  return value?.startsWith('/') && !value.startsWith('//') ? value : fallback
}

export async function requireUser() {
  if (!hasPublicEnv()) {
    redirect('/login?error=configuration')
  }

  const client = await createSupabaseServerClient()
  const { data, error } = await client.auth.getUser()

  if (error || !data.user) {
    redirect('/login?error=session_expired')
  }

  return { client, user: data.user }
}
