'use client'

import { useTheme } from '@/theme/theme-provider'
import { isThemePreference } from '@/theme/theme'

export function ThemeSelect() {
  const { preference, setPreference } = useTheme()

  return (
    <label className="theme-select">
      <span>Tema</span>
      <select
        aria-label="Tema da aplicação"
        value={preference}
        onChange={(event) => {
          if (isThemePreference(event.target.value)) setPreference(event.target.value)
        }}
      >
        <option value="system">Sistema</option>
        <option value="light">Claro</option>
        <option value="dark">Escuro</option>
      </select>
    </label>
  )
}
