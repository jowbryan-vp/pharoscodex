import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { sanitizeNextPath } from './auth'

describe('redirecionamento de autenticação', () => {
  it('mantém uma rota interna protegida', () =>
    expect(sanitizeNextPath('/accounts')).toBe('/accounts'))
  it('bloqueia open redirect absoluto', () =>
    expect(sanitizeNextPath('https://example.com')).toBe('/dashboard'))
  it('bloqueia URL relativa de protocolo', () =>
    expect(sanitizeNextPath('//example.com')).toBe('/dashboard'))

  it('protege o grupo privado no layout do servidor', () => {
    const layout = readFileSync(resolve('src/app/(product)/layout.tsx'), 'utf8')
    expect(layout).toContain('await requireUser()')
  })
})
