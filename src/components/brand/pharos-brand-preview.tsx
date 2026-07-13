import { useId, type ReactNode } from 'react'

interface PharosBrandPreviewProps {
  title: string
  tone?: 'light' | 'dark'
  children: ReactNode
}

export function PharosBrandPreview({ title, tone = 'light', children }: PharosBrandPreviewProps) {
  const titleId = `brand-preview-${useId().replaceAll(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <section
      className={`brand-preview brand-preview-${tone}`}
      data-tone={tone}
      aria-labelledby={titleId}
    >
      <h2 id={titleId}>{title}</h2>
      <div className="brand-preview-stage">{children}</div>
    </section>
  )
}
