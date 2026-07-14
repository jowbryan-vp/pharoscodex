import type {
  FinancialAccount,
  FinancialAccountInput,
  FinancialAccountType,
} from '@/domain/accounts'

import { addCents, cents } from './money'

const everydayCashTypes = new Set<FinancialAccountType>(['checking', 'digital', 'cash'])
const assetOnlyTypes = new Set<FinancialAccountType>(['savings', 'reserve', 'investment'])

export function getAccountTypeDefaults(type: FinancialAccountType) {
  return {
    includeInAvailableCash: everydayCashTypes.has(type),
    includeInNetWorth: everydayCashTypes.has(type) || assetOnlyTypes.has(type),
    allowNegativeBalance: type === 'checking' || type === 'digital',
  }
}

export function filterActiveAccounts(accounts: FinancialAccount[]): FinancialAccount[] {
  return accounts.filter((account) => account.status === 'active')
}

export function calculateAvailableCash(accounts: FinancialAccount[]) {
  return addCents(
    ...filterActiveAccounts(accounts)
      .filter((account) => account.includeInAvailableCash)
      .map((account) => cents(account.initialBalanceCents)),
  )
}

export function calculateNetWorth(accounts: FinancialAccount[]) {
  return addCents(
    ...filterActiveAccounts(accounts)
      .filter((account) => account.includeInNetWorth)
      .map((account) => cents(account.initialBalanceCents)),
  )
}

export function validateInitialBalance(initialBalanceCents: number, allowNegativeBalance: boolean) {
  cents(initialBalanceCents)
  return allowNegativeBalance || initialBalanceCents >= 0
}

export function validateAccountTypeConfiguration(account: FinancialAccountInput) {
  const defaults = getAccountTypeDefaults(account.accountType)
  return {
    valid: validateInitialBalance(account.initialBalanceCents, account.allowNegativeBalance),
    differsFromSuggestion:
      account.includeInAvailableCash !== defaults.includeInAvailableCash ||
      account.includeInNetWorth !== defaults.includeInNetWorth ||
      account.allowNegativeBalance !== defaults.allowNegativeBalance,
  }
}

export function initialBalanceRevenueCents() {
  return cents(0)
}
