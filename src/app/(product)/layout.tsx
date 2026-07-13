import type { ReactNode } from 'react'

import { AppShell } from '@/components/layout/app-shell'
import { requireUser } from '@/infrastructure/supabase/auth'

export default async function ProductLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { user } = await requireUser()
  return <AppShell userEmail={user.email ?? 'Conta Pharos'}>{children}</AppShell>
}
