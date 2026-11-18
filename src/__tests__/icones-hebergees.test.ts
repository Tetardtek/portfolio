// PTF-23 — les icônes sont hébergées sur le site (Kevin, formulaire #82) : le script de données
// remplace chaque adresse tierce par un fichier de public/assets/icons/. Ce test rougit si une
// icône citée manque, si un fichier n'est cité par personne, ou si le script repose une adresse http.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const racine = join(__dirname, '../..')
const script = readFileSync(join(racine, 'sql/data/20261118-ptf23-icones.sql'), 'utf8')
const dossier = join(racine, 'public/assets/icons')

// Les valeurs posées : `SET img = '<valeur>'` (la garde `AND img = 'http…'` désigne l'ancienne adresse, pas la nouvelle).
const posees = Array.from(script.matchAll(/SET img = '([^']*)'/g), (m) => m[1])
const fichiersCites = Array.from(new Set(posees.filter((v) => v.startsWith('/assets/icons/')).map((v) => v.slice('/assets/icons/'.length))))

describe('les icônes hébergées', () => {
  it('le script en pose (le test lit bien quelque chose)', () => {
    expect(posees.length).toBeGreaterThanOrEqual(40)
  })

  it('plus aucune ligne du script ne pose une adresse http', () => {
    expect(posees.filter((v) => /^https?:/i.test(v))).toEqual([])
    expect(posees.filter((v) => !v.startsWith('/assets/icons/'))).toEqual([])
  })

  it.each(fichiersCites)('« %s » existe dans public/assets/icons et n\'est pas vide', (f) => {
    const chemin = join(dossier, f)
    expect(existsSync(chemin)).toBe(true)
    expect(statSync(chemin).size).toBeGreaterThan(0)
  })

  // Ajouté à la relecture : une page d'erreur enregistrée sous un nom en .svg (ce qu'un hôte tiers
  // rend quand une icône a bougé) passait le test « non vide ». Et un SVG ouvert directement dans le
  // navigateur s'exécute sur le domaine du site : aucun script, aucun gestionnaire d'événement.
  it.each(fichiersCites)('« %s » est bien une image SVG, sans script', (f) => {
    const contenu = readFileSync(join(dossier, f), 'utf8')
    expect(contenu.trimStart().slice(0, 300)).toMatch(/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i)
    expect(contenu).not.toMatch(/<script|<foreignObject|<iframe|javascript:|\son[a-z]+\s*=/i)
  })

  it('chaque fichier de public/assets/icons est cité par le script (pas d\'orphelin)', () => {
    const presents = readdirSync(dossier)
    expect(presents.filter((f) => !fichiersCites.includes(f))).toEqual([])
  })
})
