// PTF-16 — saveProjects écrit `archived`, et sa requête est cohérente : autant de
// colonnes que de `?` et de valeurs. La base est simulée : AUCUNE connexion ne part.
//
// Pourquoi ce test : en ajoutant `archived`, la liste VALUES est restée à 11 `?`
// pour 12 colonnes — l'enregistrement du dashboard aurait échoué en prod, et aucun
// test ne couvrait saveProjects.

const query = jest.fn().mockResolvedValue([[], []])
const conn = {
  beginTransaction: jest.fn(),
  commit: jest.fn(),
  rollback: jest.fn(),
  release: jest.fn(),
  query,
}

jest.mock('@/lib/db', () => ({
  getPool: () => ({ getConnection: async () => conn }),
}))

import { saveProjects } from '@/lib/data'
import type { Project } from '@/types'

const projet: Project = {
  id: 'clickerz',
  title: 'Clickerz',
  description: { fr: 'fr', en: 'en' },
  techno: ['TypeScript'],
  img: '',
  link: '',
  github: '',
  featured: true,
  spotlight: false,
  archived: true,
  category: 'ecosystem',
}

function insertProjet() {
  const appel = query.mock.calls.find(([sql]) => String(sql).includes('INSERT INTO projects'))
  if (!appel) throw new Error('aucun INSERT INTO projects')
  return { sql: String(appel[0]), valeurs: appel[1] as unknown[] }
}

beforeEach(() => query.mockClear())

describe('saveProjects', () => {
  it('a autant de colonnes que de ? et de valeurs', async () => {
    await saveProjects([projet])
    const { sql, valeurs } = insertProjet()
    const colonnes = sql.match(/INSERT INTO projects \(([^)]*)\)/)![1].split(',').map((c) => c.trim())
    const marques = (sql.match(/VALUES \(([^)]*)\)/)![1].match(/\?/g) ?? []).length
    expect(marques).toBe(colonnes.length)
    expect(valeurs).toHaveLength(colonnes.length)
  })

  it('écrit archived à sa place', async () => {
    await saveProjects([projet])
    const { sql, valeurs } = insertProjet()
    const colonnes = sql.match(/INSERT INTO projects \(([^)]*)\)/)![1].split(',').map((c) => c.trim())
    expect(colonnes).toContain('archived')
    expect(valeurs[colonnes.indexOf('archived')]).toBe(true)
  })

  it('archived vaut false quand il n’est pas donné', async () => {
    const sansArchived: Project = { ...projet, archived: undefined }
    await saveProjects([sansArchived])
    const { sql, valeurs } = insertProjet()
    const colonnes = sql.match(/INSERT INTO projects \(([^)]*)\)/)![1].split(',').map((c) => c.trim())
    expect(valeurs[colonnes.indexOf('archived')]).toBe(false)
  })
})
