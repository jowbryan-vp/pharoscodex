import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { ThemeProvider } from '@/theme/theme-provider'

import { AppShell } from './app-shell'

describe('AppShell sidebar', () => {
  it('renders the open sidebar with symbol and wordmark', () => {
    const markup = renderToStaticMarkup(
      <ThemeProvider>
        <AppShell>Conteúdo</AppShell>
      </ThemeProvider>,
    )

    expect(markup).toContain('data-collapsed="false"')
    expect(markup).toContain('pharos-mark')
    expect(markup).toContain('pharos-wordmark')
    expect(markup).toContain('aria-label="Recolher sidebar"')
  })

  it('renders the collapsed sidebar with the symbol only', () => {
    const markup = renderToStaticMarkup(
      <ThemeProvider>
        <AppShell defaultCollapsed>Conteúdo</AppShell>
      </ThemeProvider>,
    )
    const sidebar = markup.slice(markup.indexOf('<aside'), markup.indexOf('</aside>'))

    expect(sidebar).toContain('data-collapsed="true"')
    expect(sidebar).toContain('pharos-mark')
    expect(sidebar).not.toContain('pharos-wordmark')
    expect(sidebar).toContain('aria-label="Expandir sidebar"')
    expect(sidebar).toContain('aria-label="Visão geral"')
  })
})
