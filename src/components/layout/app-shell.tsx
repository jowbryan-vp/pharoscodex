import { CircleDollarSign, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/dashboard" aria-label="FinFlow, início">
          <span className="brand-mark" aria-hidden="true">
            <CircleDollarSign size={22} />
          </span>
          <span>FinFlow</span>
        </Link>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          <Link className="nav-link" href="/dashboard">
            <LayoutDashboard size={18} aria-hidden="true" />
            Visão geral
          </Link>
        </nav>
      </aside>

      <header className="mobile-header">
        <Link className="brand" href="/dashboard" aria-label="FinFlow, início">
          <CircleDollarSign size={22} aria-hidden="true" />
          <span>FinFlow</span>
        </Link>
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}
