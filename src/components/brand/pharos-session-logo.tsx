import { PharosLogo, type PharosLogoProps } from './pharos-logo'

export function PharosSessionLogo(props: Omit<PharosLogoProps, 'animated'>) {
  return <PharosLogo {...props} animated className="pharos-session-logo" />
}
