import { LayoutDashboard } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { PharosLogo } from '@/components/brand/pharos-logo'
import { ThemeSelect } from '@/components/theme/theme-select'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/dashboard" aria-label="Pharos, início">
          <PharosLogo size="sm" />
        </Link>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          <Link className="nav-link" href="/dashboard">
            <LayoutDashboard size={18} aria-hidden="true" />
            Visão geral
          </Link>
        </nav>
        <ThemeSelect />
      </aside>

      <header className="mobile-header">
        <Link className="brand" href="/dashboard" aria-label="Pharos, início">
          <PharosLogo size="sm" />
        </Link>
        <ThemeSelect />
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
