import { describe, expect, it } from 'vitest'

import { cycleStartPolicy, startIncomeCycleOnReceipt } from './periods'
import type { FinancialCycle } from './types'

const previousCycle: FinancialCycle = {
  id: 'cycle-previous',
  userId: 'user-1',
  triggerIncomeId: 'income-previous',
  triggerSettlementId: 'settlement-previous',
  expectedStartDate: '2026-06-26',
  actualStartDate: '2026-06-26',
  endDate: null,
  status: 'open',
  createdAt: '2026-06-26T12:00:00.000Z',
  closedAt: null,
}

const receivedTrigger = {
  mode: 'income_cycle' as const,
  incomeId: 'income-july',
  settlementId: 'settlement-july',
  userId: 'user-1',
  expectedOn: '2026-07-26',
  receivedOn: '2026-07-26',
  occurredAt: '2026-07-26T12:00:00.000Z',
  status: 'received' as const,
}

describe('financial period rules', () => {
  it('uses receipt as the default cycle start policy', () => {
    expect(cycleStartPolicy).toBe('on_received')
  })

  it('does not start a cycle for planned income', () => {
    const result = startIncomeCycleOnReceipt(
      [],
      { ...receivedTrigger, status: 'planned' },
      'cycle-july',
    )

    expect(result.created).toBe(false)
    expect(result.cycles).toHaveLength(0)
  })

  it('does not start an income cycle in calendar month mode', () => {
    const result = startIncomeCycleOnReceipt(
      [],
      { ...receivedTrigger, mode: 'calendar_month' },
      'cycle-july',
    )

    expect(result.created).toBe(false)
  })

  it('closes the previous cycle and opens one on effective receipt', () => {
    const result = startIncomeCycleOnReceipt([previousCycle], receivedTrigger, 'cycle-july')

    expect(result.created).toBe(true)
    expect(result.cycles[0]).toMatchObject({
      id: previousCycle.id,
      status: 'closed',
      endDate: receivedTrigger.receivedOn,
    })
    expect(result.cycles[1]).toMatchObject({
      id: 'cycle-july',
      status: 'open',
      actualStartDate: receivedTrigger.receivedOn,
    })
    expect(result.auditEvents.map((event) => event.type)).toEqual([
      'financial_cycle_closed',
      'financial_cycle_started',
    ])
  })

  it('is idempotent for the same trigger settlement', () => {
    const first = startIncomeCycleOnReceipt([], receivedTrigger, 'cycle-july')
    const repeated = startIncomeCycleOnReceipt(first.cycles, receivedTrigger, 'cycle-duplicate')

    expect(repeated.created).toBe(false)
    expect(repeated.cycles).toEqual(first.cycles)
    expect(repeated.auditEvents).toEqual([])
  })

  it('never closes a cycle owned by another user', () => {
    const otherUserCycle = {
      ...previousCycle,
      id: 'cycle-other-user',
      userId: 'user-2',
    }
    const result = startIncomeCycleOnReceipt([otherUserCycle], receivedTrigger, 'cycle-july')

    expect(result.cycles[0]).toEqual(otherUserCycle)
    expect(result.auditEvents).toHaveLength(1)
    expect(result.auditEvents[0]?.type).toBe('financial_cycle_started')
  })
})
