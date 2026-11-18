/**
 * Rate limiter in-memory basé sur l'IP.
 * Adapté à un déploiement single-instance (VPS).
 * Ne persiste pas entre redémarrages du serveur — suffisant pour un portfolio.
 */

interface Entry {
  count: number
  resetAt: number
}

const store = new Map<string, Entry>()

interface RateLimitOptions {
  /** Fenêtre de temps en millisecondes */
  windowMs: number
  /** Nombre maximum de requêtes autorisées par fenêtre */
  max: number
}

interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetAt: number
}

export function rateLimit(ip: string, options: RateLimitOptions): RateLimitResult {
  const now = Date.now()
  const entry = store.get(ip)

  if (!entry || now > entry.resetAt) {
    // Première requête ou fenêtre expirée : on repart à zéro
    store.set(ip, { count: 1, resetAt: now + options.windowMs })
    return { allowed: true, remaining: options.max - 1, resetAt: now + options.windowMs }
  }

  if (entry.count >= options.max) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt }
  }

  entry.count++
  return { allowed: true, remaining: options.max - entry.count, resetAt: entry.resetAt }
}

/**
 * PTF-18 — l'adresse du visiteur, telle que le mandataire la donne.
 *
 * Derrière Apache (un seul mandataire), deux en-têtes la portent :
 *  - `x-real-ip`, qu'Apache ÉCRASE (`RequestHeader set`, apache/portfolio.tetardtek.com.conf) ;
 *  - `x-forwarded-for`, auquel il AJOUTE l'adresse en dernier — les valeurs d'avant sont
 *    celles que le visiteur a envoyées lui-même.
 * Lire la première valeur de `x-forwarded-for` laissait donc le visiteur choisir son
 * adresse, et repartir d'un compteur neuf à chaque requête.
 */
export function ipDuVisiteur(headers: Headers): string {
  const reelle = headers.get('x-real-ip')?.trim()
  if (reelle) return reelle
  const chaine = headers.get('x-forwarded-for')?.split(',').map((v) => v.trim()).filter(Boolean)
  return chaine?.at(-1) ?? 'unknown'
}
