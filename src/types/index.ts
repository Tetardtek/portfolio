export interface ProjectDescription {
  fr: string
  en: string
}

export type ProjectCategory = 'ecosystem' | 'tool' | 'formation'

export interface Project {
  id: string
  title: string
  description: ProjectDescription
  techno: string[]
  img: string
  link: string
  github: string
  featured?: boolean
  spotlight?: boolean
  /** PTF-16 — n'existe plus en ligne : reste affiché, marqué, sans lien de démo */
  archived?: boolean
  category?: ProjectCategory
}

export interface Technology {
  name: string
  img: string
  category: string
}

export interface InfraService {
  name: string
  description: { fr: string; en: string }
  url?: string
  img: string
}

export interface Infrastructure {
  description: { fr: string; en: string }
  specs: string[]
  services: InfraService[]
}

export interface BrainFeature {
  icon: string
  title: { fr: string; en: string }
  desc: { fr: string; en: string }
}

// PTF-16 — le récit du brain vient de story.tetardtek.com/recit.json (brain-story),
// plus d'une liste saisie à la main : les « milestones » s'étaient arrêtées au 7 avril.
export interface Bilingue {
  fr: string
  en: string
}

export interface RecitSaison {
  num: number
  periode: Bilingue
  dit: Bilingue
  chapitres: number
  dernier: { titre: Bilingue; date: Bilingue; lien: Bilingue } | null
}

export interface Recit {
  version: number
  site: string
  chiffres: { date: string; commits: number; agents: number; jours: number; machines: number }
  chapitres: number
  saisons: RecitSaison[]
  liens: Bilingue
}

export type Theme = 'dark' | 'light'
export type Lang = 'fr' | 'en'
