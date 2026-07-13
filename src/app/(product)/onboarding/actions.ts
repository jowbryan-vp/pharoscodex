'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

import type { AccountActionState } from '@/app/(product)/accounts/actions'
import { parseAccountForm } from '@/application/account-form-parser'
import { financialPeriodModeSchema } from '@/domain/profile'
import { requireUser } from '@/infrastructure/supabase/auth'
import {
  SupabaseFinancialAccountRepository,
  SupabaseProfileRepository,
} from '@/infrastructure/supabase/repositories'

async function repositories() {
  const { client, user } = await requireUser()
  return {
    user,
    accounts: new SupabaseFinancialAccountRepository(client),
    profiles: new SupabaseProfileRepository(client),
  }
}

export async function startOnboarding() {
  const { user, profiles } = await repositories()
  await profiles.saveProgress(user.id, { onboardingStatus: 'in_progress', onboardingStep: 2 })
  revalidatePath('/onboarding')
}

export async function savePeriodMode(formData: FormData) {
  const mode = financialPeriodModeSchema.safeParse(formData.get('financialPeriodMode'))
  if (!mode.success) redirect('/onboarding?error=period')
  const { user, profiles } = await repositories()
  await profiles.saveProgress(user.id, {
    financialPeriodMode: mode.data,
    onboardingStatus: 'in_progress',
    onboardingStep: 3,
  })
  revalidatePath('/onboarding')
}

export async function saveBasicProfile(formData: FormData) {
  const parsed = z
    .object({
      displayName: z.string().trim().min(1).max(80),
      timezone: z.string().trim().min(1).max(80),
    })
    .safeParse({
      displayName: formData.get('displayName'),
      timezone: formData.get('timezone'),
    })
  if (!parsed.success) redirect('/onboarding?error=profile')
  const { user, profiles } = await repositories()
  await profiles.saveProgress(user.id, {
    ...parsed.data,
    onboardingStatus: 'in_progress',
    onboardingStep: 4,
  })
  revalidatePath('/onboarding')
}

export async function createFirstAccount(
  _state: AccountActionState,
  formData: FormData,
): Promise<AccountActionState> {
  const parsed = parseAccountForm(formData)
  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors }
  try {
    const { user, profiles, accounts } = await repositories()
    const existingAccounts = await accounts.list(user.id)
    if (existingAccounts.length === 0) await accounts.create(user.id, parsed.data)
    await profiles.saveProgress(user.id, { onboardingStatus: 'in_progress', onboardingStep: 5 })
  } catch {
    return { error: 'Não foi possível criar a conta. Tente novamente.' }
  }
  revalidatePath('/onboarding')
  revalidatePath('/dashboard')
  redirect('/onboarding')
}

export async function completeOnboarding() {
  const { user, profiles } = await repositories()
  await profiles.saveProgress(user.id, { onboardingStatus: 'completed', onboardingStep: 5 })
  revalidatePath('/dashboard')
  redirect('/dashboard?onboarding=completed')
}
