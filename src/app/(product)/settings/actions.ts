'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { financialPeriodModeSchema } from '@/domain/profile'
import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseProfileRepository } from '@/infrastructure/supabase/repositories'

export async function updateFinancialPeriod(formData: FormData) {
  const parsed = financialPeriodModeSchema.safeParse(formData.get('financialPeriodMode'))
  if (!parsed.success) redirect('/settings?error=period')
  const { client, user } = await requireUser()
  await new SupabaseProfileRepository(client).saveProgress(user.id, {
    financialPeriodMode: parsed.data,
  })
  revalidatePath('/settings')
  redirect('/settings?success=period')
}
