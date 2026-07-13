import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PharosLogo } from './pharos-logo'

describe('PharosLogo', () => {
  it.each(['day', 'night'] as const)('renders the %s theme mode', (mode) => {
    const markup = renderToStaticMarkup(<PharosLogo mode={mode} />)

    expect(markup).toContain(`data-mode="${mode}"`)
  })

  it.each(['compact', 'full'] as const)('renders the %s variant with its beam', (variant) => {
    const markup = renderToStaticMarkup(<PharosLogo variant={variant} />)

    expect(markup).toContain(`pharos-logo-${variant}`)
    expect(markup).toContain('data-part="lightBeam"')
  })

  it('keeps the wordmark visible by default', () => {
    const markup = renderToStaticMarkup(<PharosLogo variant="compact" />)

    expect(markup).toContain('pharos-wordmark')
    expect(markup).toContain('Pharos')
    expect(markup).toContain('role="img"')
    expect(markup).toContain('aria-label="Pharos"')
  })

  it('can render the symbol alone for a collapsed sidebar', () => {
    const markup = renderToStaticMarkup(<PharosLogo variant="compact" showWordmark={false} />)

    expect(markup).toContain('pharos-mark')
    expect(markup).not.toContain('pharos-wordmark')
  })
})
