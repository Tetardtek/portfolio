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

export interface BrainMilestone {
  date: string
  label: { fr: string; en: string }
}

export type Theme = 'dark' | 'light'
export type Lang = 'fr' | 'en'
