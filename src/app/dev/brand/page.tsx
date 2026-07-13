import { notFound } from 'next/navigation'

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
        <PharosBrandPreview title="Marca diurna">
          <PharosLogo mode="day" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Marca noturna" tone="dark">
          <PharosLogo mode="night" size="lg" showTagline />
        </PharosBrandPreview>
        <PharosBrandPreview title="Horizontal e vertical">
          <div className="brand-preview-stack">
            <PharosLogo mode="day" size="md" />
            <PharosLogo mode="day" orientation="vertical" size="md" showTagline />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Tamanhos">
          <div className="brand-size-row">
            <PharosLogo size="sm" />
            <PharosLogo size="md" />
            <PharosLogo size="lg" />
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
        <PharosBrandPreview title="Sidebar compacta" tone="dark">
          <div className="brand-sidebar-sample">
            <PharosLogo mode="night" size="sm" />
          </div>
        </PharosBrandPreview>
        <PharosBrandPreview title="Onboarding">
          <PharosLogo mode="day" orientation="vertical" size="lg" showTagline animated />
        </PharosBrandPreview>
        <PharosBrandPreview title="Ícone reduzido">
          <div className="brand-icon-row">
            <PharosMark mode="day" size={48} showBeam={false} title="Ícone Pharos diurno" />
            <PharosMark mode="night" size={48} showBeam={false} title="Ícone Pharos noturno" />
            <PharosMark size={32} showBeam={false} title="Ícone Pharos conforme o tema" />
          </div>
        </PharosBrandPreview>
      </div>
    </main>
  )
}
