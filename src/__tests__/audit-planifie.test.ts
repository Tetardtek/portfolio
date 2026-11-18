// PTF-22 — l'audit planifié : ce qu'il lit de `npm audit`, quand il rougit, ce qu'il affiche.
// npm n'est pas appelé : seules les décisions sont éprouvées.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { resumer, estRouge, rapport } = require('../../scripts/ci/audit-planifie.cjs')

// La forme de `npm audit --json` (npm 10 et 11), réduite à ce que le script lit.
const audit = (v: Record<string, number>, paquets: Record<string, { severity: string }> = {}) => ({
  vulnerabilities: paquets,
  metadata: { vulnerabilities: { info: 0, low: 0, moderate: 0, high: 0, critical: 0, ...v } },
})

describe('resumer', () => {
  it('compte par gravité et nomme les paquets hauts et critiques', () => {
    const r = resumer(audit({ critical: 1, high: 2, moderate: 1 }, {
      next: { severity: 'critical' }, zod: { severity: 'high' }, 'source-map-js': { severity: 'high' }, nodemailer: { severity: 'moderate' },
    }))
    expect(r).toMatchObject({ critiques: 1, hautes: 2, moderees: 1, basses: 0 })
    expect(r.paquets).toEqual(['next (critical)', 'source-map-js (high)', 'zod (high)'])
  })

  it('une sortie vide ou inattendue ne plante pas : zéro partout', () => {
    expect(resumer({})).toMatchObject({ critiques: 0, hautes: 0, moderees: 0, basses: 0, paquets: [] })
    expect(resumer(null)).toMatchObject({ critiques: 0, hautes: 0 })
  })
})

describe('estRouge — le seuil de deploy.yml (haute ou critique)', () => {
  it('une critique ou une haute rougit', () => {
    expect(estRouge(resumer(audit({ critical: 1 })))).toBe(true)
    expect(estRouge(resumer(audit({ high: 1 })))).toBe(true)
  })
  it('des modérées et des basses seules ne rougissent pas', () => {
    expect(estRouge(resumer(audit({ moderate: 3, low: 2 })))).toBe(false)
    expect(estRouge(resumer(audit({})))).toBe(false)
  })
})

describe('rapport — ce que le run affiche', () => {
  it('rouge : les comptes, les paquets, et le mot ROUGE', () => {
    const texte = rapport(resumer(audit({ critical: 1, high: 1 }, { next: { severity: 'critical' }, zod: { severity: 'high' } })))
    expect(texte).toContain('1 critique(s), 1 haute(s)')
    expect(texte).toContain('  - next (critical)')
    expect(texte).toContain('ROUGE')
    expect(texte).not.toContain('VERT')
  })
  it('vert : il le dit', () => {
    expect(rapport(resumer(audit({ moderate: 1 })))).toContain('VERT')
  })
})
