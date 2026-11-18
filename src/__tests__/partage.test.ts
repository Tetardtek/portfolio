// PTF-19 — partage et référencement : adresse canonique, robots, sitemap, titre propre à /brain.
// Relevé en prod le 18/11 : aucune de ces balises ni de ces fichiers n'existait.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { metadata as brain } from '@/app/brain/layout'
import { accueilMetadata, SITE_URL, BRAIN_TITRE } from '@/lib/seo'
import fr from '@/i18n/fr.json'

// layout.tsx et page.tsx importent next/font et la base : on lit leur source plutôt que de les charger.
const source = (chemin: string) => readFileSync(join(__dirname, '..', 'app', chemin), 'utf8')

describe('l’adresse canonique', () => {
  it('le site est portfolio.tetardtek.com et le layout en fait la base', () => {
    expect(SITE_URL).toBe('https://portfolio.tetardtek.com')
    expect(source('layout.tsx')).toContain('metadataBase: new URL(SITE_URL)')
  })

  it('l’accueil et /brain ont chacun la leur, et la page d’accueil la porte', () => {
    expect(accueilMetadata.alternates?.canonical).toBe('/')
    expect(brain.alternates?.canonical).toBe('/brain')
    expect(source('page.tsx')).toContain('export const metadata = accueilMetadata')
  })

  it('la carte de partage est grande', () => {
    expect(source('layout.tsx')).toContain("twitter: { card: 'summary_large_image' }")
  })
})

describe('l’image de partage', () => {
  it('l’accueil et /brain en portent une (celle de /brain remplacerait sinon l’image héritée)', () => {
    expect(source('opengraph-image.tsx')).toContain('width: 1200')
    expect(source('brain/opengraph-image.tsx')).toContain("from '../opengraph-image'")
  })
})

describe('l’accueil — les mots choisis par Kevin (formulaire #88)', () => {
  it('le titre reprend le hero, la description dit ce qui tourne en production', () => {
    const layout = source('layout.tsx')
    expect(layout).toContain("const TITRE = 'Kevin Turnaco — Développeur full-stack & infra'")
    expect(layout).toContain('ce qui tourne en production')
    // l'ancien positionnement ne revient pas par une des variantes (og, twitter)
    expect(layout).not.toMatch(/développeur web full-stack|autodidacte/i)
  })
})

describe('robots.txt', () => {
  const r = robots()
  const regle = Array.isArray(r.rules) ? r.rules[0] : r.rules

  it('laisse le site ouvert et ferme /admin et /api', () => {
    expect(regle.allow).toBe('/')
    expect(regle.disallow).toEqual(expect.arrayContaining(['/admin', '/api']))
  })

  it('annonce le sitemap', () => {
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`)
  })
})

describe('sitemap.xml', () => {
  it('liste les deux pages publiques, et elles seules', () => {
    expect(sitemap().map((p) => p.url)).toEqual([SITE_URL, `${SITE_URL}/brain`])
  })
})

describe('/brain', () => {
  it('a son propre titre, fait de mots du site', () => {
    expect(brain.title).toBe(BRAIN_TITRE)
    expect(BRAIN_TITRE).toBe('The Brain — Kevin Turnaco')
    expect(brain.title).not.toMatch(/full-stack/)
  })

  it('reprend tel quel le texte du site pour la description', () => {
    expect(brain.description).toBe(fr.brain.description)
    expect(brain.openGraph?.description).toBe(fr.brain.description)
  })
})
