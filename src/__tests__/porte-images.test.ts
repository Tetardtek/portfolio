// PTF-23 — la porte fermée (Kevin, formulaire #89 : « Oui, on ferme ») : plus aucune adresse tierce
// pour une image, ni à la saisie (dashboard), ni à la lecture (base), ni dans la configuration.
// La base est simulée : AUCUNE connexion ne part.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const query = jest.fn(async (sql: string) => {
  if (sql.includes('FROM technologies')) return [[
    { name: 'TypeORM', img: '/assets/icons/typeorm.svg', category: 'backend' },
    { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'frontend' },
  ]]
  if (sql.includes('FROM infra_meta')) return [[{ description_fr: 'fr', description_en: 'en', specs: '[]' }]]
  if (sql.includes('FROM infra_services')) return [[
    { name: 'Gitea', description_fr: 'fr', description_en: 'en', url: '', img: '/assets/icons/gitea.svg' },
    { name: 'Ailleurs', description_fr: 'fr', description_en: 'en', url: '', img: '//cdn.exemple.test/a.svg' },
  ]]
  return [[]]
})
jest.mock('@/lib/db', () => ({ getPool: () => ({ query }) }))

import { getStack, getInfrastructure } from '@/lib/data'
import { estImageDuSite } from '@/lib/images'
import { ProjectSchema, TechnologySchema, InfraServiceSchema } from '@/lib/schemas'
import nextConfig from '../../next.config'

const TIERCES = [
  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'http://exemple.test/a.svg',
  '//cdn.exemple.test/a.svg',
  '/\\cdn.exemple.test/a.svg',
  'data:image/svg+xml;base64,AAAA',
  'javascript:alert(1)',
  'assets/icons/react.svg',
  '/assets/../../etc/passwd',
  '/assets/icons/a.svg?x=http://exemple.test',
]

describe('une image du site', () => {
  it.each(['', '/assets/icons/react.svg', '/assets/img/sakuin.png'])('« %s » est acceptée', (v) => {
    expect(estImageDuSite(v)).toBe(true)
  })
  it.each(TIERCES)('« %s » est refusée', (v) => {
    expect(estImageDuSite(v)).toBe(false)
  })
})

describe('la saisie (dashboard)', () => {
  const projet = { id: 'p', title: 'P', description: { fr: '', en: '' }, techno: [], link: '', github: '' }
  const service = { name: 'S', description: { fr: '', en: '' } }

  it('accepte un chemin du site, et un projet sans image', () => {
    expect(TechnologySchema.safeParse({ name: 'React', img: '/assets/icons/react.svg', category: 'frontend' }).success).toBe(true)
    expect(InfraServiceSchema.safeParse({ ...service, img: '/assets/icons/gitea.svg' }).success).toBe(true)
    expect(ProjectSchema.safeParse({ ...projet, img: '' }).success).toBe(true)
  })

  it.each(TIERCES)('refuse « %s » pour une techno, un service et un projet', (img) => {
    expect(TechnologySchema.safeParse({ name: 'React', img, category: 'frontend' }).success).toBe(false)
    expect(InfraServiceSchema.safeParse({ ...service, img }).success).toBe(false)
    expect(ProjectSchema.safeParse({ ...projet, img }).success).toBe(false)
  })
})

describe('la lecture (base)', () => {
  it('la Stack : le chemin du site intact, l’adresse tierce rendue vide', async () => {
    expect((await getStack()).map((t) => t.img)).toEqual(['/assets/icons/typeorm.svg', ''])
  })
  it('l’Infrastructure : pareil', async () => {
    expect((await getInfrastructure()).services.map((s) => s.img)).toEqual(['/assets/icons/gitea.svg', ''])
  })
})

describe('la configuration', () => {
  it('ne déclare plus aucun hôte tiers pour les images', () => {
    expect(nextConfig.images?.remotePatterns ?? []).toEqual([])
    expect(nextConfig.images?.domains ?? []).toEqual([])
  })
  it('le redressement des adresses Iconify est parti', () => {
    const data = readFileSync(join(process.cwd(), 'src/lib/data.ts'), 'utf8')
    expect(data).not.toContain('adresseIcone')
  })
})
