// PTF-23 — la porte fermée : le site ne sert que ses propres images (public/assets/…). Une adresse
// tierce n'entre plus par le dashboard (schemas.ts la refuse) ; et si une ligne de la base en porte
// une malgré tout (posée par SQL), la lecture la rend vide — `next/image` plante sur un hôte qui
// n'est pas déclaré, et plus aucun ne l'est (next.config.ts).

/** Vrai pour '' (pas d'image) et pour un chemin du site : `/assets/…`. Faux pour tout le reste. */
export function estImageDuSite(valeur: string): boolean {
  if (valeur === '') return true
  return /^\/(?![/\\])[^\s\\:?#]*$/.test(valeur) && !valeur.split('/').includes('..')
}

/** Ce que la lecture rend : le chemin s'il est du site, sinon rien. */
export function imageDuSite(valeur: string | null | undefined): string {
  return typeof valeur === 'string' && estImageDuSite(valeur) ? valeur : ''
}

export const MESSAGE_IMAGE = 'Une image vient du site : un chemin comme /assets/icons/nom.svg, pas une adresse http.'
