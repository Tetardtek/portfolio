import type { Project } from '@/types'

// PTF-16 — les groupes de la section Projets.
//
// Avant : tout projet « mis en avant » (featured) allait dans la grande grille, titrée
// « Écosystème — chaque projet = un tenant SuperOAuth », quelle que soit sa catégorie. Un jeu
// ou un outil mis en avant s'y retrouvait présenté comme un tenant. Désormais la catégorie
// décide du groupe, et « mis en avant » ne décide que de la forme (grande carte ou ligne).
export interface GroupeProjets {
  /** Les grandes cartes ; dans l'écosystème, le projet « spotlight » passe en premier. */
  cartes: Project[]
  /** Les lignes compactes. */
  lignes: Project[]
}

export interface ProjetsGroupes {
  ecosysteme: GroupeProjets
  /** Catégorie `tool` : les jeux et les outils. */
  jeuxEtOutils: GroupeProjets
}

function groupe(projets: Project[], spotlightDabord: boolean): GroupeProjets {
  const cartes = projets.filter((p) => p.featured)
  if (spotlightDabord) cartes.sort((a, b) => (b.spotlight ? 1 : 0) - (a.spotlight ? 1 : 0))
  return { cartes, lignes: projets.filter((p) => !p.featured) }
}

/** Les projets hors formation, filtrés par techno s'il y a un filtre, rangés par groupe. */
export function regrouperProjets(projets: Project[], filtre: string | null): ProjetsGroupes {
  const retenus = filtre ? projets.filter((p) => p.techno.includes(filtre)) : projets
  return {
    ecosysteme: groupe(retenus.filter((p) => p.category === 'ecosystem'), true),
    jeuxEtOutils: groupe(retenus.filter((p) => p.category === 'tool'), false),
  }
}
