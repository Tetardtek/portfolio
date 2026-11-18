// PTF-25 — la page /brain : une courte présentation (trois paragraphes) puis le récit de brain-story.
// Plus de cartes saisies en base, plus aucun chiffre saisi à la main dans le texte.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import fr from '@/i18n/fr.json'
import en from '@/i18n/en.json'

const page = readFileSync(join(process.cwd(), 'src/app/brain/page.tsx'), 'utf8')

describe.each([['fr', fr], ['en', en]] as const)('la présentation (%s)', (_langue, t) => {
  const paragraphes = [t.brain.description, ...t.brain.suite]

  it('tient en trois paragraphes', () => {
    expect(paragraphes).toHaveLength(3)
    for (const p of paragraphes) expect(p.trim().length).toBeGreaterThan(40)
  })

  it('ne porte aucun chiffre saisi à la main', () => {
    for (const p of paragraphes) expect(p).not.toMatch(/\d/)
  })

  it('nomme Ranvier et les deux machines, et dit que rien n’est exposé', () => {
    const texte = paragraphes.join(' ')
    expect(texte).toMatch(/Ranvier/)
    expect(texte).toMatch(/deux machines|two machines/)
    expect(texte).toMatch(/Internet/)
  })
})

describe('la page', () => {
  it('affiche la présentation depuis les textes du site', () => {
    expect(page).toContain('t.brain.description')
    expect(page).toContain('t.brain.suite.map')
  })

  it('ne lit plus les cartes saisies en base', () => {
    expect(page).not.toContain('/api/brain/features')
    expect(page).not.toContain('BrainFeature')
  })

  it('le code des cartes est parti : ni route, ni lecture de la table', () => {
    const racine = process.cwd()
    expect(existsSync(join(racine, 'src/app/api/brain/features'))).toBe(false)
    expect(existsSync(join(racine, 'src/app/api/admin/brain-features'))).toBe(false)
    const data = readFileSync(join(racine, 'src/lib/data.ts'), 'utf8')
    expect(data).not.toMatch(/brain_features|brain_milestones/)
  })

  it('garde le lien vers le template et lit le récit chez brain-story', () => {
    expect(page).toContain('https://github.com/Tetardtek/Cortex-Template')
    expect(page).toContain('/api/brain/recit')
  })
})
