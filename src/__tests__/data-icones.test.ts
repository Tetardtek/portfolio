// PTF-18 — ce que le site affiche : la Stack et l'Infrastructure lues en base rendent des
// adresses d'icônes qu'Iconify sert, même saisies sous l'ancienne forme. La base est
// simulée : AUCUNE connexion ne part.
const query = jest.fn(async (sql: string) => {
  if (sql.includes('FROM technologies')) return [[
    { name: 'TypeORM', img: 'https://api.iconify.design/logos:typeorm.svg', category: 'backend' },
    { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'frontend' },
  ]]
  if (sql.includes('FROM infra_meta')) return [[{ description_fr: 'fr', description_en: 'en', specs: '[]' }]]
  if (sql.includes('FROM infra_services')) return [[
    { name: 'Gitea', description_fr: 'fr', description_en: 'en', url: '', img: 'https://api.iconify.design/simple-icons:gitea.svg' },
  ]]
  return [[]]
})

jest.mock('@/lib/db', () => ({ getPool: () => ({ query }) }))

import { getStack, getInfrastructure } from '@/lib/data'

describe('les icônes lues en base', () => {
  it('la Stack : l’adresse Iconify redressée, les autres intactes', async () => {
    const stack = await getStack()
    expect(stack.map((t) => t.img)).toEqual([
      'https://api.iconify.design/logos/typeorm.svg',
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    ])
  })

  it('l’Infrastructure : l’adresse Iconify redressée', async () => {
    const infra = await getInfrastructure()
    expect(infra.services[0].img).toBe('https://api.iconify.design/simple-icons/gitea.svg')
  })
})
