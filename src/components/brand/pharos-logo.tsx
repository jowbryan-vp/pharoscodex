import { PRODUCT_NAME } from '@/config/product'

import { PharosMark } from './pharos-mark'

export interface PharosLogoProps {
  mode?: 'day' | 'night'
  variant?: 'compact' | 'full'
  orientation?: 'horizontal' | 'vertical'
  showWordmark?: boolean
  showTagline?: boolean
  animated?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PharosLogo({
  mode,
  variant = 'full',
  orientation = 'horizontal',
  showWordmark = true,
  showTagline = false,
  animated = false,
  size = 'md',
  className = '',
}: PharosLogoProps) {
  return (
    <div
      className={`pharos-logo pharos-logo-${variant} pharos-logo-${orientation} pharos-logo-${size} ${animated ? 'pharos-logo-intro' : ''} ${className}`.trim()}
      data-variant={variant}
      role="img"
      aria-label={PRODUCT_NAME}
    >
      <PharosMark mode={mode} variant={variant} size="100%" animated={animated} />
      {showWordmark ? (
        <span className="pharos-logo-copy">
          <span className="pharos-wordmark">{PRODUCT_NAME}</span>
          {showTagline ? <span className="pharos-tagline">Seu guia financeiro.</span> : null}
        </span>
      ) : null}
    </div>
  )
}
