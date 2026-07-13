interface PharosLightBeamProps {
  gradientId: string
  groupId: string
  variant: 'compact' | 'full'
}

const beamPaths = {
  compact: 'M250 118 L500 82 L500 176 Z',
  full: 'M250 118 L690 56 L690 212 Z',
} as const

export function PharosLightBeam({ gradientId, groupId, variant }: PharosLightBeamProps) {
  return (
    <g id={groupId} data-part="lightBeam" data-variant={variant} className="pharos-light-beam">
      <path d={beamPaths[variant]} fill={`url(#${gradientId})`} />
    </g>
  )
}
