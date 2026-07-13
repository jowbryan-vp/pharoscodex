import { PRODUCT_NAME } from '@/config/product'

import { PharosMark } from './pharos-mark'

export interface PharosLogoProps {
  mode?: 'day' | 'night'
  orientation?: 'horizontal' | 'vertical'
  showTagline?: boolean
  animated?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PharosLogo({
  mode,
  orientation = 'horizontal',
  showTagline = false,
  animated = false,
  size = 'md',
  className = '',
}: PharosLogoProps) {
  return (
    <div
      className={`pharos-logo pharos-logo-${orientation} pharos-logo-${size} ${animated ? 'pharos-logo-intro' : ''} ${className}`.trim()}
      role="img"
      aria-label={PRODUCT_NAME}
    >
      <PharosMark mode={mode} size="100%" animated={animated} showBeam={size !== 'sm'} />
      <span className="pharos-logo-copy">
        <span className="pharos-wordmark">{PRODUCT_NAME}</span>
        {showTagline ? <span className="pharos-tagline">Seu guia financeiro.</span> : null}
      </span>
    </div>
  )
}
