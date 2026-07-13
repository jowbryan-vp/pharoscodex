import { useId, type CSSProperties } from 'react'

import { PharosLightBeam } from './pharos-light-beam'

const markViewBoxes = {
  compact: '138 18 362 372',
  full: '120 18 600 372',
  symbol: '138 18 244 372',
} as const

export interface PharosMarkProps {
  mode?: 'day' | 'night'
  variant?: 'compact' | 'full'
  size?: number | string
  animated?: boolean
  showBeam?: boolean
  className?: string
  title?: string
  description?: string
  reducedMotion?: boolean
}

export function PharosMark({
  mode,
  variant = 'full',
  size = 96,
  animated = false,
  showBeam = true,
  className = '',
  title,
  description = 'Farol do Pharos com astro ao fundo e feixe saindo da lanterna.',
  reducedMotion = false,
}: PharosMarkProps) {
  const instanceId = `pharos-${useId().replaceAll(/[^a-zA-Z0-9_-]/g, '')}`
  const sunId = `${instanceId}-sun`
  const moonId = `${instanceId}-moon`
  const beamId = `${instanceId}-beam`
  const titleId = `${instanceId}-title`
  const descriptionId = `${instanceId}-description`
  const classes = [
    'pharos-mark',
    animated && !reducedMotion ? 'pharos-mark-animated' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const style = { width: typeof size === 'number' ? `${size}px` : size } as CSSProperties

  return (
    <svg
      className={classes}
      data-animated={animated && !reducedMotion ? 'true' : 'false'}
      data-mode={mode ?? 'auto'}
      data-variant={variant}
      viewBox={showBeam ? markViewBoxes[variant] : markViewBoxes.symbol}
      preserveAspectRatio="xMinYMid meet"
      overflow="visible"
      style={style}
      role={title ? 'img' : undefined}
      aria-labelledby={title ? `${titleId} ${descriptionId}` : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title id={titleId}>{title}</title> : null}
      {title ? <desc id={descriptionId}>{description}</desc> : null}
      <defs>
        <linearGradient
          id={sunId}
          x1="168"
          y1="26"
          x2="352"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--brand-day-sun-start)" />
          <stop offset="1" stopColor="var(--brand-day-sun-end)" />
        </linearGradient>
        <radialGradient id={moonId} cx="238" cy="96" r="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--brand-night-moon-start)" />
          <stop offset="1" stopColor="var(--brand-night-moon-end)" />
        </radialGradient>
        <linearGradient
          id={beamId}
          x1="250"
          y1="118"
          x2={variant === 'compact' ? '470' : '690'}
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--brand-beam-start)" stopOpacity="0.78" />
          <stop offset="1" stopColor="var(--brand-beam-end)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g
        id={`${instanceId}-celestialBody`}
        data-part="celestialBody"
        className="pharos-celestial-body"
      >
        <circle className="pharos-sun" cx="260" cy="118" r="92" fill={`url(#${sunId})`} />
        <g className="pharos-moon">
          <circle cx="260" cy="118" r="92" fill={`url(#${moonId})`} />
          <circle cx="228" cy="88" r="13" className="pharos-moon-detail" opacity="0.32" />
          <circle cx="287" cy="113" r="17" className="pharos-moon-detail" opacity="0.24" />
          <circle cx="246" cy="149" r="10" className="pharos-moon-detail" opacity="0.26" />
        </g>
      </g>

      {showBeam ? (
        <PharosLightBeam
          gradientId={beamId}
          groupId={`${instanceId}-lightBeam`}
          variant={variant}
        />
      ) : null}

      <g id={`${instanceId}-lighthouse`} data-part="lighthouse" className="pharos-lighthouse">
        <path d="M168 338 L226 136 L294 136 L342 338 Z" className="pharos-lighthouse-main" />
        <path d="M190 302 L320 258 L328 290 L182 337 Z" className="pharos-lighthouse-stripe" />
        <path d="M204 248 L307 213 L315 247 L195 288 Z" className="pharos-lighthouse-stripe" />
        <path d="M218 194 L295 168 L303 201 L209 233 Z" className="pharos-lighthouse-stripe" />
        <rect x="218" y="106" width="84" height="42" rx="3" className="pharos-lighthouse-main" />
        <rect x="228" y="115" width="18" height="24" className="pharos-lighthouse-stripe" />
        <rect x="252" y="115" width="18" height="24" className="pharos-lighthouse-stripe" />
        <rect x="276" y="115" width="16" height="24" className="pharos-lighthouse-stripe" />
        <path d="M208 106 L260 72 L312 106 Z" className="pharos-lighthouse-main" />
        <circle cx="260" cy="72" r="5" className="pharos-lighthouse-main" />
        <path d="M160 338 H350 L336 360 H174 Z" className="pharos-lighthouse-main" />
        <rect x="148" y="360" width="214" height="18" rx="4" className="pharos-lighthouse-main" />
      </g>
    </svg>
  )
}
