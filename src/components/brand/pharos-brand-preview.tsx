import type { ReactNode } from 'react'

interface PharosBrandPreviewProps {
  title: string
  tone?: 'light' | 'dark'
  children: ReactNode
}

export function PharosBrandPreview({ title, tone = 'light', children }: PharosBrandPreviewProps) {
  return (
    <section className={`brand-preview brand-preview-${tone}`}>
      <h2>{title}</h2>
      <div className="brand-preview-stage">{children}</div>
    </section>
  )
}
