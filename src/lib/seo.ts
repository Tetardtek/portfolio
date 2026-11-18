// PTF-19 — partage et référencement. Une seule adresse du site, citée ici ; les pages publiques
// (celles que le sitemap annonce et que robots laisse ouvertes) sont listées une fois.
import type { Metadata } from 'next'
import fr from '@/i18n/fr.json'

export const SITE_URL = 'https://portfolio.tetardtek.com'

/** Les deux pages publiques. `/admin` et `/api` n'en font pas partie. */
export const PAGES_PUBLIQUES = ['/', '/brain'] as const

export const BRAIN_TITRE = 'The Brain — Kevin Turnaco'
/** Le texte du site, tel quel (`brain.description`) : pas de seconde rédaction à tenir. */
export const BRAIN_DESCRIPTION = fr.brain.description

export const accueilMetadata: Metadata = {
  alternates: { canonical: '/' },
}

export const brainMetadata: Metadata = {
  title: BRAIN_TITRE,
  description: BRAIN_DESCRIPTION,
  alternates: { canonical: '/brain' },
  openGraph: {
    title: BRAIN_TITRE,
    description: BRAIN_DESCRIPTION,
    url: '/brain',
    siteName: 'Kevin Turnaco',
    type: 'website',
  },
}
