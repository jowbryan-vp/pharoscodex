import { onboardingProgressSchema, type OnboardingStatus } from './profile'

export interface OnboardingProgress {
  onboardingStatus: OnboardingStatus
  onboardingStep: number
}

export function advanceOnboarding(
  progress: OnboardingProgress,
  nextStep: number,
): OnboardingProgress {
  const current = onboardingProgressSchema.parse(progress)
  const step = Math.max(current.onboardingStep, nextStep)
  return onboardingProgressSchema.parse({
    onboardingStatus:
      step === 5 && current.onboardingStatus === 'completed' ? 'completed' : 'in_progress',
    onboardingStep: step,
  })
}

export function completeOnboarding(): OnboardingProgress {
  return { onboardingStatus: 'completed', onboardingStep: 5 }
}
