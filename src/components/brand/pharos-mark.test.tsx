import { Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PharosMark } from './pharos-mark'

describe('PharosMark', () => {
  it('renders the day version', () => {
    const markup = renderToStaticMarkup(<PharosMark mode="day" />)
    expect(markup).toContain('data-mode="day"')
    expect(markup).toContain('pharos-sun')
  })

  it('renders the night version', () => {
    const markup = renderToStaticMarkup(<PharosMark mode="night" />)
    expect(markup).toContain('data-mode="night"')
    expect(markup).toContain('pharos-moon-detail')
  })

  it.each(['compact', 'full'] as const)('renders the beam in the %s variant', (variant) => {
    const markup = renderToStaticMarkup(<PharosMark variant={variant} />)

    expect(markup).toContain(`data-variant="${variant}"`)
    expect(markup).toContain('data-part="lightBeam"')
    expect(markup).toContain('M250 118')
  })

  it('uses padded, variant-specific viewBoxes without clipping the beam', () => {
    const compact = renderToStaticMarkup(<PharosMark variant="compact" />)
    const full = renderToStaticMarkup(<PharosMark variant="full" />)

    expect(compact).toContain('viewBox="138 18 362 372"')
    expect(compact).toContain('M250 118 L470 88 L470 166 Z')
    expect(full).toContain('viewBox="120 18 600 372"')
    expect(full).toContain('M250 118 L690 56 L690 212 Z')
    expect(compact).toContain('overflow="visible"')
    expect(full).toContain('preserveAspectRatio="xMinYMid meet"')
  })

  it('omits the beam when it is disabled', () => {
    const markup = renderToStaticMarkup(<PharosMark showBeam={false} />)
    expect(markup).not.toContain('data-part="lightBeam"')
    expect(markup).toContain('viewBox="138 18 244 372"')
  })

  it('adds an accessible title only when provided', () => {
    const titled = renderToStaticMarkup(<PharosMark title="Marca Pharos" />)
    const decorative = renderToStaticMarkup(<PharosMark />)

    expect(titled).toContain('<title')
    expect(titled).toContain('Marca Pharos')
    expect(titled).toContain('role="img"')
    expect(decorative).toContain('aria-hidden="true"')
    expect(decorative).not.toContain('<title')
  })

  it('removes the animation class when reduced motion is requested', () => {
    const markup = renderToStaticMarkup(<PharosMark animated reducedMotion />)
    expect(markup).toContain('data-animated="false"')
    expect(markup).not.toContain('pharos-mark-animated')
  })

  it('uses unique SVG ids for multiple instances', () => {
    const markup = renderToStaticMarkup(
      <Fragment>
        <PharosMark title="Marca um" />
        <PharosMark title="Marca dois" />
      </Fragment>,
    )
    const ids = [...markup.matchAll(/ id="([^"]+)"/g)].map((match) => match[1])

    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
