import type { SupabaseClient } from '@supabase/supabase-js'

import {
  financialAccountInputSchema,
  type FinancialAccount,
  type FinancialAccountInput,
} from '@/domain/accounts'
import type { FinancialPeriodMode, Profile } from '@/domain/profile'

import {
  mapFinancialAccount,
  mapProfile,
  type FinancialAccountRow,
  type ProfileRow,
} from './mappers'

function assertData<T>(data: T | null, error: { message: string } | null): T {
  if (error || data === null) {
    throw new Error('Não foi possível acessar seus dados agora.')
  }
  return data
}

export class SupabaseProfileRepository {
  constructor(private readonly client: SupabaseClient) {}

  async get(userId: string): Promise<Profile> {
    const { data, error } = await this.client.from('profiles').select('*').eq('id', userId).single()
    return mapProfile(assertData(data as ProfileRow | null, error))
  }

  async saveProgress(
    userId: string,
    values: Partial<{
      displayName: string
      timezone: string
      financialPeriodMode: FinancialPeriodMode
      onboardingStatus: Profile['onboardingStatus']
      onboardingStep: number
    }>,
  ): Promise<Profile> {
    const payload = {
      ...(values.displayName === undefined ? {} : { display_name: values.displayName }),
      ...(values.timezone === undefined ? {} : { timezone: values.timezone }),
      ...(values.financialPeriodMode === undefined
        ? {}
        : { financial_period_mode: values.financialPeriodMode }),
      ...(values.onboardingStatus === undefined
        ? {}
        : { onboarding_status: values.onboardingStatus }),
      ...(values.onboardingStep === undefined ? {} : { onboarding_step: values.onboardingStep }),
    }
    const { data, error } = await this.client
      .from('profiles')
      .update(payload)
      .eq('id', userId)
      .select('*')
      .single()
    return mapProfile(assertData(data as ProfileRow | null, error))
  }
}

export class SupabaseFinancialAccountRepository {
  constructor(private readonly client: SupabaseClient) {}

  async list(userId: string): Promise<FinancialAccount[]> {
    const { data, error } = await this.client
      .from('financial_accounts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    return assertData(data as FinancialAccountRow[] | null, error).map(mapFinancialAccount)
  }

  async get(userId: string, accountId: string): Promise<FinancialAccount> {
    const { data, error } = await this.client
      .from('financial_accounts')
      .select('*')
      .eq('user_id', userId)
      .eq('id', accountId)
      .single()
    return mapFinancialAccount(assertData(data as FinancialAccountRow | null, error))
  }

  async create(userId: string, input: FinancialAccountInput): Promise<FinancialAccount> {
    const values = financialAccountInputSchema.parse(input)
    const { data, error } = await this.client
      .from('financial_accounts')
      .insert({ user_id: userId, ...toAccountValues(values) })
      .select('*')
      .single()
    return mapFinancialAccount(assertData(data as FinancialAccountRow | null, error))
  }

  async update(
    userId: string,
    accountId: string,
    input: FinancialAccountInput,
  ): Promise<FinancialAccount> {
    const values = financialAccountInputSchema.parse(input)
    const { data, error } = await this.client
      .from('financial_accounts')
      .update(toAccountValues(values))
      .eq('user_id', userId)
      .eq('id', accountId)
      .select('*')
      .single()
    return mapFinancialAccount(assertData(data as FinancialAccountRow | null, error))
  }

  async setArchived(userId: string, accountId: string, archived: boolean) {
    const { data, error } = await this.client
      .from('financial_accounts')
      .update({
        status: archived ? 'archived' : 'active',
        archived_at: archived ? new Date().toISOString() : null,
      })
      .eq('user_id', userId)
      .eq('id', accountId)
      .select('*')
      .single()
    return mapFinancialAccount(assertData(data as FinancialAccountRow | null, error))
  }
}

function toAccountValues(input: FinancialAccountInput) {
  return {
    name: input.name,
    institution_name: input.institutionName,
    account_type: input.accountType,
    initial_balance_cents: input.initialBalanceCents,
    initial_balance_date: input.initialBalanceDate,
    currency: input.currency,
    include_in_available_cash: input.includeInAvailableCash,
    include_in_net_worth: input.includeInNetWorth,
    allow_negative_balance: input.allowNegativeBalance,
    color: input.color,
    icon: input.icon,
  }
}
