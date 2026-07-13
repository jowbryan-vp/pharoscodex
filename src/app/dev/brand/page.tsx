import { notFound } from 'next/navigation'
import Image from 'next/image'

import { PharosBrandPreview } from '@/components/brand/pharos-brand-preview'
import { PharosLogo } from '@/components/brand/pharos-logo'
import { PharosMark } from '@/components/brand/pharos-mark'
import { ThemeSelect } from '@/components/theme/theme-select'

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
        <PharosBrandPreview title="Full · superfície clara">
          <PharosLogo mode="day" variant="full" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Full · superfície escura" tone="dark">
          <PharosLogo mode="night" variant="full" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Full horizontal e vertical">
          <div className="brand-preview-stack">
            <PharosLogo mode="day" variant="full" size="md" />
            <PharosLogo mode="day" variant="full" orientation="vertical" size="md" showTagline />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Compact · claro e escuro">
          <div className="brand-mode-pair">
            <div className="brand-mode-sample brand-mode-sample-light">
              <PharosLogo mode="day" variant="compact" size="sm" />
            </div>
            <div className="brand-mode-sample brand-mode-sample-dark">
              <PharosLogo mode="night" variant="compact" size="sm" />
            </div>
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Tema atual · automático">
          <PharosLogo variant="compact" size="md" showTagline />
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
        <PharosBrandPreview title="Escala responsiva">
          <div className="brand-size-row">
            <PharosLogo mode="day" variant="compact" size="sm" />
            <PharosLogo mode="day" variant="compact" size="md" />
            <PharosMark mode="day" variant="compact" size={48} title="Símbolo compacto" />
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
      </div>
    </main>
  )
}
