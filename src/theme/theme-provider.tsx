'use client'

import { createContext, useContext, useMemo, useSyncExternalStore } from 'react'

import {
  isThemePreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
} from './theme'

interface ThemeContextValue {
  preference: ThemePreference
  resolvedTheme: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const THEME_CHANGE_EVENT = 'pharos-theme-change'

function getSystemTheme(): ResolvedTheme | null {
  if (typeof window === 'undefined' || !window.matchMedia) return null
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(preference: ThemePreference): ResolvedTheme {
  const resolvedTheme = resolveTheme({
    preference,
    systemTheme: getSystemTheme(),
    hour: new Date().getHours(),
  })
  document.documentElement.dataset.theme = resolvedTheme
  document.documentElement.style.colorScheme = resolvedTheme
  return resolvedTheme
}

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const snapshot = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      const handleSystemChange = () => {
        if ((window.localStorage.getItem(THEME_STORAGE_KEY) ?? 'system') === 'system') {
          applyTheme('system')
          onStoreChange()
        }
      }
      const handlePreferenceChange = () => onStoreChange()
      media.addEventListener('change', handleSystemChange)
      window.addEventListener('storage', handlePreferenceChange)
      window.addEventListener(THEME_CHANGE_EVENT, handlePreferenceChange)
      return () => {
        media.removeEventListener('change', handleSystemChange)
        window.removeEventListener('storage', handlePreferenceChange)
        window.removeEventListener(THEME_CHANGE_EVENT, handlePreferenceChange)
      }
    },
    () => {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
      const preference = isThemePreference(stored) ? stored : 'system'
      const resolved = resolveTheme({
        preference,
        systemTheme: getSystemTheme(),
        hour: new Date().getHours(),
      })
      return `${preference}:${resolved}`
    },
    () => 'system:light',
  )
  const [preference, resolvedTheme] = snapshot.split(':') as [ThemePreference, ResolvedTheme]

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      resolvedTheme,
      setPreference: (nextPreference) => {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextPreference)
        applyTheme(nextPreference)
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
      },
    }),
    [preference, resolvedTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider.')
  return context
}
