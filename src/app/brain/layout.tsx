// PTF-19 — `page.tsx` est un composant client : il ne peut pas exporter de métadonnées.
// Ce layout porte le titre, la description et l'adresse canonique de /brain.
import type { Metadata } from 'next'
import { brainMetadata } from '@/lib/seo'

export const metadata: Metadata = brainMetadata

export default function BrainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
