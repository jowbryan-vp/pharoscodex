import { describe, expect, it } from 'vitest'

import { resolveTheme, themeToBrandMode } from './theme'

describe('theme resolution', () => {
  it('integrates the light theme with the day brand', () => {
    expect(
      themeToBrandMode(resolveTheme({ preference: 'light', systemTheme: 'dark', hour: 23 })),
    ).toBe('day')
  })

  it('integrates the dark theme with the night brand', () => {
    expect(
      themeToBrandMode(resolveTheme({ preference: 'dark', systemTheme: 'light', hour: 10 })),
    ).toBe('night')
  })

  it('gives manual preference priority over the system', () => {
    expect(resolveTheme({ preference: 'light', systemTheme: 'dark', hour: 23 })).toBe('light')
    expect(resolveTheme({ preference: 'dark', systemTheme: 'light', hour: 10 })).toBe('dark')
  })

  it('uses system preference before the clock fallback', () => {
    expect(resolveTheme({ preference: 'system', systemTheme: 'dark', hour: 10 })).toBe('dark')
    expect(resolveTheme({ preference: 'system', systemTheme: 'light', hour: 23 })).toBe('light')
  })

  it('uses the local hour only when no system preference is available', () => {
    expect(resolveTheme({ preference: 'system', systemTheme: null, hour: 6 })).toBe('light')
    expect(resolveTheme({ preference: 'system', systemTheme: null, hour: 17 })).toBe('light')
    expect(resolveTheme({ preference: 'system', systemTheme: null, hour: 18 })).toBe('dark')
    expect(resolveTheme({ preference: 'system', systemTheme: null, hour: 5 })).toBe('dark')
  })
})
