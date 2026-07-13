import type { FinancialAccount, FinancialAccountInput } from '@/domain/accounts'

export interface FinancialAccountRepository {
  create(userId: string, input: FinancialAccountInput): Promise<FinancialAccount>
  update(userId: string, accountId: string, input: FinancialAccountInput): Promise<FinancialAccount>
  setArchived(userId: string, accountId: string, archived: boolean): Promise<FinancialAccount>
}

export function createAccountForUser(
  repository: FinancialAccountRepository,
  userId: string,
  input: FinancialAccountInput,
) {
  return repository.create(userId, input)
}

export function updateAccountForUser(
  repository: FinancialAccountRepository,
  userId: string,
  accountId: string,
  input: FinancialAccountInput,
) {
  return repository.update(userId, accountId, input)
}

export function archiveAccountForUser(
  repository: FinancialAccountRepository,
  userId: string,
  accountId: string,
) {
  return repository.setArchived(userId, accountId, true)
}

export function restoreAccountForUser(
  repository: FinancialAccountRepository,
  userId: string,
  accountId: string,
) {
  return repository.setArchived(userId, accountId, false)
}
