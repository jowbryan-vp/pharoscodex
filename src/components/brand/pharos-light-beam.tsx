interface PharosLightBeamProps {
  gradientId: string
  groupId: string
}

export function PharosLightBeam({ gradientId, groupId }: PharosLightBeamProps) {
  return (
    <g id={groupId} data-part="light-beam" className="pharos-light-beam">
      <path d="M250 118 L690 56 L690 212 Z" fill={`url(#${gradientId})`} />
    </g>
  )
}
