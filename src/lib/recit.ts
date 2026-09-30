import { RecitSchema } from '@/lib/schemas'
import type { Recit } from '@/types'

// PTF-16 — la source du récit : brain-story, qui le tient à jour et en vérifie les
// chiffres contre git (sa CI). Lu côté serveur (le navigateur ne peut pas lire un
// autre domaine sans CORS), gardé une heure en cache par Next.
export const RECIT_URL = 'https://story.tetardtek.com/recit.json'

export async function lireRecit(): Promise<Recit | null> {
  try {
    const res = await fetch(RECIT_URL, { next: { revalidate: 3600 } })
    if (!res.ok) {
      console.error('[recit]', RECIT_URL, res.status)
      return null
    }
    const parse = RecitSchema.safeParse(await res.json())
    if (!parse.success) {
      console.error('[recit] forme inattendue :', parse.error.issues[0]?.path.join('.'))
      return null
    }
    return parse.data
  } catch (err) {
    console.error('[recit]', err)
    return null
  }
}
