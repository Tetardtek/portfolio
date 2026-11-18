// PTF-24 — l'export versionné des projets affichés (data/projets-affiches.json), lu par le brain.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { construire, CATEGORIES } = require('../../scripts/export-projets.cjs')

const brut = [
  { id: 'b', titre: 'B', categorie: 'tool', archive: 1, en_avant: 0, lien: '', depot: 'https://exemple.test/b', rang: 2 },
  { id: 'a', titre: 'A', categorie: 'ecosystem', archive: 0, en_avant: 1, lien: 'https://exemple.test', depot: '', rang: 1 },
]

describe('construire', () => {
  it('trie par rang et rend de vrais booléens', () => {
    const e = construire(brut, '2026-11-18')
    expect(e.releve_le).toBe('2026-11-18')
    expect(e.projets.map((p: { id: string }) => p.id)).toEqual(['a', 'b'])
    expect(e.projets[0]).toEqual({ id: 'a', titre: 'A', categorie: 'ecosystem', archive: false, en_avant: true, lien: 'https://exemple.test', depot: '', rang: 1 })
    expect(e.projets[1].archive).toBe(true)
  })

  it('n’emporte que les champs prévus (ni description, ni rien d’autre)', () => {
    const e = construire([{ ...brut[0], description_fr: 'texte', secret: 'x' }], '2026-11-18')
    expect(Object.keys(e.projets[0]).sort()).toEqual(['archive', 'categorie', 'depot', 'en_avant', 'id', 'lien', 'rang', 'titre'])
  })

  it.each([
    ['une liste vide', [], '2026-11-18'],
    ['autre chose qu’une liste', { erreur: 1 }, '2026-11-18'],
    ['un identifiant en double', [brut[0], brut[0]], '2026-11-18'],
    ['un projet sans identifiant', [{ ...brut[0], id: '' }], '2026-11-18'],
    ['une catégorie inconnue', [{ ...brut[0], categorie: 'autre' }], '2026-11-18'],
    ['une date mal formée', brut, '18/11/2026'],
  ])('refuse %s', (_cas, entree, jour) => {
    expect(() => construire(entree, jour)).toThrow()
  })
})

describe('data/projets-affiches.json', () => {
  const chemin = join(process.cwd(), 'data/projets-affiches.json')

  it('existe, daté, et se relit tel quel par le script (forme tenue)', () => {
    expect(existsSync(chemin)).toBe(true)
    const texte = readFileSync(chemin, 'utf8')
    const e = JSON.parse(texte)
    expect(e.releve_le).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(e.projets.length).toBeGreaterThan(0)
    for (const p of e.projets) expect(CATEGORIES).toContain(p.categorie)
    // Rejoué par le script, le fichier ne bouge pas : il n'a pas été retouché à la main.
    expect(JSON.stringify(construire(e.projets, e.releve_le), null, 2) + '\n').toBe(texte)
  })
})

describe('le déploiement', () => {
  it('une fusion qui ne change que data/ ne redéploie pas ; une PR reste vérifiée', () => {
    const flux = readFileSync(join(process.cwd(), '.gitea/workflows/deploy.yml'), 'utf8')
    const pousse = flux.slice(flux.indexOf('  push:'), flux.indexOf('  pull_request:'))
    const pr = flux.slice(flux.indexOf('  pull_request:'), flux.indexOf('jobs:'))
    expect(pousse).toMatch(/paths-ignore:\s*\n\s*- 'data\/\*\*'/)
    expect(pr).not.toMatch(/paths-ignore/)
  })
})
