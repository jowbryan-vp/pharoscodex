import { describe, expect, it } from 'vitest'

import { advanceOnboarding, completeOnboarding } from './onboarding'

describe('progresso do onboarding', () => {
  it('persiste a etapa mais avançada e não perde progresso ao voltar', () => {
    const progress = advanceOnboarding({ onboardingStatus: 'in_progress', onboardingStep: 3 }, 2)
    expect(progress).toEqual({ onboardingStatus: 'in_progress', onboardingStep: 3 })
  })

  it('conclui o onboarding na etapa cinco', () => {
    expect(completeOnboarding()).toEqual({ onboardingStatus: 'completed', onboardingStep: 5 })
  })
})
