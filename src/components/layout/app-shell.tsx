'use client'

import { LayoutDashboard, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'

import { PharosLogo } from '@/components/brand/pharos-logo'
import { ThemeSelect } from '@/components/theme/theme-select'

interface AppShellProps {
  children: ReactNode
  defaultCollapsed?: boolean
}

export function AppShell({ children, defaultCollapsed = false }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const pathname = usePathname()
  const dashboardIsActive = pathname === '/dashboard'

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-is-collapsed' : ''}`}>
      <aside className="sidebar" data-collapsed={collapsed ? 'true' : 'false'}>
        <div className="sidebar-header">
          <Link className="brand" href="/dashboard" aria-label="Pharos, início">
            <PharosLogo variant="compact" size="sm" showWordmark={!collapsed} />
          </Link>

          <button
            className="sidebar-toggle"
            type="button"
            onClick={() => setCollapsed((current) => !current)}
            aria-controls="primary-sidebar-navigation"
            aria-label={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen size={18} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="primary-sidebar-navigation"
          className="sidebar-nav"
          aria-label="Navegação principal"
        >
          <Link
            className={`nav-link ${dashboardIsActive ? 'active' : ''}`.trim()}
            href="/dashboard"
            aria-current={dashboardIsActive ? 'page' : undefined}
            aria-label="Visão geral"
            title={collapsed ? 'Visão geral' : undefined}
          >
            <LayoutDashboard size={18} aria-hidden="true" />
            <span className="nav-label">Visão geral</span>
          </Link>
        </nav>
        <div className="sidebar-theme">
          <ThemeSelect />
        </div>
      </aside>

      <header className="mobile-header">
        <Link className="brand" href="/dashboard" aria-label="Pharos, início">
          <PharosLogo variant="compact" size="sm" />
        </Link>
        <ThemeSelect />
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
