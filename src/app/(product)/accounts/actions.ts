'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { parseAccountForm } from '@/application/account-form-parser'
import {
  archiveAccountForUser,
  createAccountForUser,
  restoreAccountForUser,
  updateAccountForUser,
} from '@/application/accounts'
import { requireUser } from '@/infrastructure/supabase/auth'
import { SupabaseFinancialAccountRepository } from '@/infrastructure/supabase/repositories'

export interface AccountActionState {
  error?: string
  fieldErrors?: Record<string, string[] | undefined>
}

export async function createAccount(
  _state: AccountActionState,
  formData: FormData,
): Promise<AccountActionState> {
  const parsed = parseAccountForm(formData)
  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors }

  try {
    const { client, user } = await requireUser()
    await createAccountForUser(new SupabaseFinancialAccountRepository(client), user.id, parsed.data)
  } catch {
    return { error: 'Não foi possível criar a conta. Revise os dados e tente novamente.' }
  }

  revalidatePath('/dashboard')
  revalidatePath('/accounts')
  redirect('/accounts?success=created')
}

export async function updateAccount(
  accountId: string,
  _state: AccountActionState,
  formData: FormData,
): Promise<AccountActionState> {
  const parsed = parseAccountForm(formData)
  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors }

  if (formData.get('balanceChanged') === 'true' && formData.get('confirmBalance') !== 'on') {
    return { fieldErrors: { initialBalanceCents: ['Confirme a alteração do saldo inicial.'] } }
  }

  try {
    const { client, user } = await requireUser()
    await updateAccountForUser(
      new SupabaseFinancialAccountRepository(client),
      user.id,
      accountId,
      parsed.data,
    )
  } catch {
    return { error: 'Não foi possível salvar as alterações. Tente novamente.' }
  }

  revalidatePath('/dashboard')
  revalidatePath('/accounts')
  redirect(`/accounts/${accountId}?success=updated`)
}

export async function setAccountArchived(formData: FormData) {
  const accountId = formData.get('accountId')?.toString()
  if (!accountId) redirect('/accounts?error=invalid_account')
  const archived = formData.get('archived') === 'true'
  const { client, user } = await requireUser()
  const repository = new SupabaseFinancialAccountRepository(client)
  if (archived) await archiveAccountForUser(repository, user.id, accountId)
  else await restoreAccountForUser(repository, user.id, accountId)
  revalidatePath('/dashboard')
  revalidatePath('/accounts')
  redirect(`/accounts?success=${archived ? 'archived' : 'restored'}`)
}
