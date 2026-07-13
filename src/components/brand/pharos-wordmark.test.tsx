import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PharosWordmark } from './pharos-wordmark'

describe('PharosWordmark', () => {
  it('renders the official product name', () => {
    const markup = renderToStaticMarkup(<PharosWordmark />)

    expect(markup).toContain('pharos-wordmark')
    expect(markup).toContain('Pharos')
    expect(markup).not.toContain('Seu guia financeiro.')
  })

  it('renders the official tagline when requested', () => {
    const markup = renderToStaticMarkup(<PharosWordmark showTagline />)

    expect(markup).toContain('pharos-tagline')
    expect(markup).toContain('Seu guia financeiro.')
  })
})
