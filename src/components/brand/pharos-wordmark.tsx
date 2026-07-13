import { PRODUCT_NAME } from '@/config/product'

export interface PharosWordmarkProps {
  showTagline?: boolean
  className?: string
}

export function PharosWordmark({ showTagline = false, className = '' }: PharosWordmarkProps) {
  return (
    <span className={`pharos-logo-copy ${className}`.trim()}>
      <span className="pharos-wordmark">{PRODUCT_NAME}</span>
      {showTagline ? <span className="pharos-tagline">Seu guia financeiro.</span> : null}
    </span>
  )
}
