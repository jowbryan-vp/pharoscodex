import { describe, expect, it } from 'vitest'

import type { FinancialAccount, FinancialAccountInput } from '@/domain/accounts'

import {
  archiveAccountForUser,
  createAccountForUser,
  restoreAccountForUser,
  updateAccountForUser,
  type FinancialAccountRepository,
} from './accounts'

const ownerId = '10000000-0000-4000-8000-000000000002'
const input: FinancialAccountInput = {
  name: 'Conta principal',
  institutionName: null,
  accountType: 'checking',
  initialBalanceCents: 1000,
  initialBalanceDate: '2026-07-13',
  currency: 'BRL',
  includeInAvailableCash: true,
  includeInNetWorth: true,
  allowNegativeBalance: true,
  color: null,
  icon: null,
}

class MemoryRepository implements FinancialAccountRepository {
  account: FinancialAccount | undefined
  async create(userId: string, values: FinancialAccountInput) {
    this.account = {
      ...values,
      id: '10000000-0000-4000-8000-000000000001',
      userId,
      status: 'active',
      createdAt: '2026-07-13T12:00:00.000Z',
      updatedAt: '2026-07-13T12:00:00.000Z',
      archivedAt: null,
    }
    return this.account
  }
  async update(userId: string, accountId: string, values: FinancialAccountInput) {
    if (!this.account || this.account.userId !== userId || this.account.id !== accountId)
      throw new Error('not found')
    this.account = { ...this.account, ...values }
    return this.account
  }
  async setArchived(userId: string, accountId: string, archived: boolean) {
    if (!this.account || this.account.userId !== userId || this.account.id !== accountId)
      throw new Error('not found')
    this.account = {
      ...this.account,
      status: archived ? 'archived' : 'active',
      archivedAt: archived ? '2026-07-13T13:00:00.000Z' : null,
    }
    return this.account
  }
}

describe('casos de uso de contas', () => {
  it('cria uma conta vinculada ao usuário autenticado', async () => {
    const repository = new MemoryRepository()
    expect((await createAccountForUser(repository, ownerId, input)).userId).toBe(ownerId)
  })
  it('edita somente a conta pertencente ao usuário informado', async () => {
    const repository = new MemoryRepository()
    const account = await createAccountForUser(repository, ownerId, input)
    expect(
      (await updateAccountForUser(repository, ownerId, account.id, { ...input, name: 'Nova' }))
        .name,
    ).toBe('Nova')
    await expect(
      updateAccountForUser(repository, '20000000-0000-4000-8000-000000000002', account.id, input),
    ).rejects.toThrow('not found')
  })
  it('arquiva e restaura sem exclusão física', async () => {
    const repository = new MemoryRepository()
    const account = await createAccountForUser(repository, ownerId, input)
    expect((await archiveAccountForUser(repository, ownerId, account.id)).status).toBe('archived')
    expect((await restoreAccountForUser(repository, ownerId, account.id)).status).toBe('active')
  })
})
