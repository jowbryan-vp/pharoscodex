import Image from 'next/image'
import { notFound } from 'next/navigation'

import { PharosBrandPreview } from '@/components/brand/pharos-brand-preview'
import { PharosLogo } from '@/components/brand/pharos-logo'
import { PharosMark } from '@/components/brand/pharos-mark'
import { ThemeSelect } from '@/components/theme/theme-select'

const palette = [
  { label: 'Primária', token: '--primary', className: 'brand-swatch-primary' },
  { label: 'Destaque', token: '--accent', className: 'brand-swatch-accent' },
  { label: 'Superfície', token: '--surface', className: 'brand-swatch-surface' },
  { label: 'Texto', token: '--foreground', className: 'brand-swatch-foreground' },
  { label: 'Sucesso', token: '--success', className: 'brand-swatch-success' },
  { label: 'Alerta', token: '--warning', className: 'brand-swatch-warning' },
  { label: 'Erro', token: '--error', className: 'brand-swatch-error' },
  { label: 'Informação', token: '--information', className: 'brand-swatch-information' },
] as const

const states = [
  { label: 'Sucesso', className: 'brand-state-success' },
  { label: 'Alerta', className: 'brand-state-warning' },
  { label: 'Erro', className: 'brand-state-error' },
  { label: 'Informação', className: 'brand-state-information' },
] as const

export default function BrandDevelopmentPage() {
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <main className="brand-lab">
      <header className="brand-lab-header">
        <div>
          <p className="eyebrow">Identidade visual</p>
          <h1>Pharos</h1>
        </div>
        <ThemeSelect />
      </header>

      <div className="brand-lab-grid">
        <PharosBrandPreview title="Marca diurna">
          <PharosLogo mode="day" variant="full" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Marca noturna" tone="dark">
          <PharosLogo mode="night" variant="full" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Full horizontal e vertical">
          <div className="brand-preview-stack">
            <PharosLogo mode="day" variant="full" size="md" />
            <PharosLogo mode="day" variant="full" orientation="vertical" size="md" showTagline />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Compact em dia e noite">
          <div className="brand-size-row">
            <PharosLogo mode="day" variant="compact" size="sm" />
            <PharosLogo mode="night" variant="compact" size="sm" />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Feixe animado">
          <PharosMark mode="day" size="min(100%, 430px)" animated title="Pharos diurno animado" />
        </PharosBrandPreview>
        <PharosBrandPreview title="Feixe estático e movimento reduzido" tone="dark">
          <div className="brand-size-row">
            <PharosMark mode="night" size={220} title="Pharos noturno estático" />
            <PharosMark
              mode="night"
              size={220}
              animated
              reducedMotion
              title="Pharos noturno com movimento reduzido"
            />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Sidebar aberta e recolhida" tone="dark">
          <div className="brand-sidebar-row">
            <div className="brand-sidebar-sample">
              <PharosLogo mode="night" variant="compact" size="sm" />
            </div>
            <div className="brand-sidebar-sample brand-sidebar-sample-collapsed">
              <PharosMark mode="night" variant="compact" size={56} />
            </div>
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Onboarding">
          <PharosLogo
            mode="day"
            variant="full"
            orientation="vertical"
            size="lg"
            showTagline
            animated
          />
        </PharosBrandPreview>
        <PharosBrandPreview title="Ícone e favicon">
          <div className="brand-icon-row">
            <PharosMark mode="day" variant="compact" size={64} title="Ícone Pharos diurno" />
            <PharosMark mode="night" variant="compact" size={64} title="Ícone Pharos noturno" />
            <Image src="/icon.svg" width={48} height={48} alt="Favicon do Pharos" />
          </div>
        </PharosBrandPreview>

        <section className="brand-system-section" aria-labelledby="palette-title">
          <h2 id="palette-title">Paleta semântica</h2>
          <div className="brand-token-grid">
            {palette.map((color) => (
              <div className="brand-token" key={color.token}>
                <div className={`brand-token-swatch ${color.className}`} />
                <strong>{color.label}</strong>
                <code>{color.token}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="brand-system-section" aria-labelledby="typography-title">
          <h2 id="typography-title">Tipografia</h2>
          <div className="brand-type-grid">
            <div className="brand-type-sample">
              <div className="brand-type-display">Direção</div>
              <span>Display · 38 px</span>
            </div>
            <div className="brand-type-sample">
              <div className="brand-type-title">Clareza financeira</div>
              <span>Título · 28 px</span>
            </div>
            <div className="brand-type-sample">
              <div className="brand-type-body">
                Informação calma, legível e orientada a decisões.
              </div>
              <span>Corpo · 14 px</span>
            </div>
          </div>
        </section>

        <section className="brand-system-section" aria-labelledby="states-title">
          <h2 id="states-title">Estados de interface</h2>
          <div className="brand-state-grid">
            {states.map((state) => (
              <div className={`brand-state ${state.className}`} key={state.label}>
                <strong>{state.label}</strong>
                <span>Estado semântico</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
