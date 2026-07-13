import type { FinancialAuditEvent, FinancialCycle, FinancialPeriodMode } from './types'

export const cycleStartPolicy = 'on_received' as const

export interface TriggerIncomeReceipt {
  mode: FinancialPeriodMode
  incomeId: string
  settlementId: string
  userId: string
  expectedOn: string | null
  receivedOn: string
  occurredAt: string
  status: 'planned' | 'received' | 'cancelled'
}

export interface StartIncomeCycleResult {
  cycles: FinancialCycle[]
  auditEvents: FinancialAuditEvent[]
  created: boolean
}

export function startIncomeCycleOnReceipt(
  currentCycles: FinancialCycle[],
  receipt: TriggerIncomeReceipt,
  newCycleId: string,
): StartIncomeCycleResult {
  if (receipt.mode !== 'income_cycle' || receipt.status !== 'received') {
    return { cycles: currentCycles, auditEvents: [], created: false }
  }

  const existingCycle = currentCycles.find(
    (cycle) => cycle.triggerSettlementId === receipt.settlementId,
  )

  if (existingCycle) {
    return { cycles: currentCycles, auditEvents: [], created: false }
  }

  const auditEvents: FinancialAuditEvent[] = []
  const closedCycles = currentCycles.map((cycle) => {
    if (cycle.userId !== receipt.userId || cycle.status === 'closed') return cycle

    auditEvents.push({
      type: 'financial_cycle_closed',
      entityId: cycle.id,
      occurredAt: receipt.occurredAt,
    })

    return {
      ...cycle,
      status: 'closed' as const,
      endDate: receipt.receivedOn,
      closedAt: receipt.occurredAt,
    }
  })

  const newCycle: FinancialCycle = {
    id: newCycleId,
    userId: receipt.userId,
    triggerIncomeId: receipt.incomeId,
    triggerSettlementId: receipt.settlementId,
    expectedStartDate: receipt.expectedOn,
    actualStartDate: receipt.receivedOn,
    endDate: null,
    status: 'open',
    createdAt: receipt.occurredAt,
    closedAt: null,
  }

  auditEvents.push({
    type: 'financial_cycle_started',
    entityId: newCycle.id,
    occurredAt: receipt.occurredAt,
  })

  return {
    cycles: [...closedCycles, newCycle],
    auditEvents,
    created: true,
  }
}
