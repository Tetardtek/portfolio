// PTF-16 — la catégorie décide du groupe. Un jeu ou un outil mis en avant ne va plus dans la
// grille « Écosystème — chaque projet = un tenant SuperOAuth ».
import { regrouperProjets } from '@/lib/projets'
import type { Project } from '@/types'

function projet(id: string, p: Partial<Project>): Project {
  return { id, title: id, description: { fr: '', en: '' }, techno: [], img: '', link: '', github: '', ...p }
}

const projets: Project[] = [
  projet('sakuin', { category: 'ecosystem', featured: true, techno: ['TypeScript'] }),
  projet('superoauth', { category: 'ecosystem', featured: true, spotlight: true, techno: ['TypeScript'] }),
  projet('dofus-adventure', { category: 'tool', featured: true, techno: ['Rust', 'Bevy'] }),
  projet('liseur', { category: 'tool', featured: false, techno: ['Rust'] }),
  projet('portfolio-v2', { category: 'tool', featured: false, techno: ['TypeScript'] }),
  projet('stupeflix', { category: 'formation', featured: false, techno: ['TypeScript'] }),
]

const ids = (l: Project[]) => l.map((p) => p.id)

describe('regrouperProjets', () => {
  it('un jeu mis en avant va dans « Jeux et outils », pas dans l’écosystème', () => {
    const g = regrouperProjets(projets, null)
    expect(ids(g.ecosysteme.cartes)).not.toContain('dofus-adventure')
    expect(ids(g.jeuxEtOutils.cartes)).toEqual(['dofus-adventure'])
  })

  it('l’écosystème garde ses cartes, le projet spotlight en premier', () => {
    expect(ids(regrouperProjets(projets, null).ecosysteme.cartes)).toEqual(['superoauth', 'sakuin'])
  })

  it('les outils non mis en avant restent en lignes, dans leur groupe', () => {
    const g = regrouperProjets(projets, null)
    expect(ids(g.jeuxEtOutils.lignes)).toEqual(['liseur', 'portfolio-v2'])
    expect(g.ecosysteme.lignes).toEqual([])
  })

  it('les projets de formation ne sont dans aucun des deux groupes', () => {
    const g = regrouperProjets(projets, null)
    const tous = [...g.ecosysteme.cartes, ...g.ecosysteme.lignes, ...g.jeuxEtOutils.cartes, ...g.jeuxEtOutils.lignes]
    expect(ids(tous)).not.toContain('stupeflix')
  })

  it('le filtre par techno s’applique aux deux groupes', () => {
    const g = regrouperProjets(projets, 'Rust')
    expect(ids(g.ecosysteme.cartes)).toEqual([])
    expect(ids(g.jeuxEtOutils.cartes)).toEqual(['dofus-adventure'])
    expect(ids(g.jeuxEtOutils.lignes)).toEqual(['liseur'])
  })
})
