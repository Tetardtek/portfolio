// PTF-18 — Iconify ne sert plus la forme `api.iconify.design/<jeu>:<nom>.svg` (404 depuis
// l'automne 2026) ; il sert `api.iconify.design/<jeu>/<nom>.svg`. Les adresses des icônes
// sont saisies dans le dashboard et vivent en base : on les redresse à la lecture, pour
// qu'une adresse collée sous l'ancienne forme ne casse pas l'affichage.
const ICONIFY_DEUX_POINTS = /^(https:\/\/api\.iconify\.design\/[a-z0-9-]+):/

export function adresseIcone(url: string): string {
  return url.replace(ICONIFY_DEUX_POINTS, '$1/')
}
