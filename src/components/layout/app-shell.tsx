'use client'

import {
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'

import { PharosLogo } from '@/components/brand/pharos-logo'
import { ThemeSelect } from '@/components/theme/theme-select'
import { signOut } from '@/app/auth/actions'

interface AppShellProps {
  children: ReactNode
  defaultCollapsed?: boolean
  userEmail?: string
}

export function AppShell({
  children,
  defaultCollapsed = false,
  userEmail = 'Conta Pharos',
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const pathname = usePathname()
  const dashboardIsActive = pathname === '/dashboard'
  const accountsAreActive = pathname.startsWith('/accounts')
  const settingsAreActive = pathname.startsWith('/settings')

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
          <Link
            className={`nav-link ${settingsAreActive ? 'active' : ''}`.trim()}
            href="/settings"
            aria-current={settingsAreActive ? 'page' : undefined}
            title={collapsed ? 'Configurações' : undefined}
          >
            <Settings size={18} aria-hidden="true" />
            <span className="nav-label">Configurações</span>
          </Link>
          <Link
            className={`nav-link ${accountsAreActive ? 'active' : ''}`.trim()}
            href="/accounts"
            aria-current={accountsAreActive ? 'page' : undefined}
            aria-label="Contas"
            title={collapsed ? 'Contas' : undefined}
          >
            <Landmark size={18} aria-hidden="true" />
            <span className="nav-label">Contas</span>
          </Link>
        </nav>
        <div className="sidebar-theme">
          <ThemeSelect />
          <div className="sidebar-account" title={userEmail}>
            <span>{userEmail}</span>
            <form action={signOut}>
              <button className="sidebar-signout" type="submit">
                <LogOut size={16} aria-hidden="true" />
                Sair
              </button>
            </form>
          </div>
        </div>
      </aside>

      <header className="mobile-header">
        <Link className="brand" href="/dashboard" aria-label="Pharos, início">
          <PharosLogo variant="compact" size="sm" />
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Abrir menu">
            <Menu size={20} aria-hidden="true" />
          </summary>
          <nav aria-label="Navegação móvel">
            <Link href="/dashboard">
              <LayoutDashboard size={17} />
              Visão geral
            </Link>
            <Link href="/accounts">
              <Landmark size={17} />
              Contas
            </Link>
            <Link href="/settings">
              <Settings size={17} />
              Configurações
            </Link>
            <ThemeSelect />
            <form action={signOut}>
              <button type="submit">
                <LogOut size={17} />
                Sair
              </button>
            </form>
          </nav>
        </details>
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
