import { z } from 'zod'
import { estImageDuSite, MESSAGE_IMAGE } from './images'

// PTF-23 — une image saisie dans le dashboard est un chemin du site, jamais une adresse tierce.
const ImageSchema = z.string().refine(estImageDuSite, { message: MESSAGE_IMAGE })

const BilingualSchema = z.object({
  fr: z.string(),
  en: z.string(),
})

export const ProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: BilingualSchema,
  techno: z.array(z.string()),
  img: ImageSchema,
  link: z.string(),
  github: z.string(),
  featured: z.boolean().optional(),
  spotlight: z.boolean().optional(),
  archived: z.boolean().optional(),
  category: z.enum(['ecosystem', 'tool', 'formation']).optional(),
})

export const ProjectsSchema = z.array(ProjectSchema)

export const TechnologySchema = z.object({
  name: z.string().min(1),
  img: ImageSchema,
  category: z.string().min(1),
})

export const StackSchema = z.array(TechnologySchema)

export const InfraServiceSchema = z.object({
  name: z.string().min(1),
  description: BilingualSchema,
  url: z.string().optional(),
  img: ImageSchema,
})

export const InfrastructureSchema = z.object({
  description: BilingualSchema,
  specs: z.array(z.string()),
  services: z.array(InfraServiceSchema),
})

export const BrainFeatureSchema = z.object({
  icon: z.string().min(1),
  title: BilingualSchema,
  desc: BilingualSchema,
})

export const BrainFeaturesSchema = z.array(BrainFeatureSchema)

// PTF-16 — /recit.json de brain-story. Validé avant d'être servi : un récit mal formé
// ne s'affiche pas (la route répond 502), plutôt que de casser la page.
const LienSchema = BilingualSchema.extend({ fr: z.string().url(), en: z.string().url() })

export const RecitSchema = z.object({
  version: z.literal(1),
  site: z.string().url(),
  chiffres: z.object({
    date: z.string().min(1),
    commits: z.number().int().nonnegative(),
    agents: z.number().int().nonnegative(),
    jours: z.number().int().nonnegative(),
    machines: z.number().int().nonnegative(),
  }),
  chapitres: z.number().int().nonnegative(),
  saisons: z.array(z.object({
    num: z.number().int(),
    periode: BilingualSchema,
    dit: BilingualSchema,
    chapitres: z.number().int().nonnegative(),
    dernier: z.object({ titre: BilingualSchema, date: BilingualSchema, lien: LienSchema }).nullable(),
  })).min(1),
  liens: LienSchema,
})

export const ContactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
})
