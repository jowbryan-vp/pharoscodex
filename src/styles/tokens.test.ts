import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const tokens = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8')

describe('brand system tokens', () => {
  it.each([
    '--primary',
    '--surface-hover',
    '--surface-selected',
    '--disabled-opacity',
    '--error',
    '--success',
    '--warning',
    '--information',
    '--elevation-1',
    '--transition-fast',
  ])('defines %s', (token) => {
    expect(tokens).toContain(`${token}:`)
  })

  it('defines light and dark theme scopes', () => {
    expect(tokens).toContain(':root {')
    expect(tokens).toContain("[data-theme='dark']")
  })
})
