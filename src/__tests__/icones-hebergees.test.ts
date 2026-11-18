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

  it('chaque fichier de public/assets/icons est cité par le script (pas d\'orphelin)', () => {
    const presents = readdirSync(dossier)
    expect(presents.filter((f) => !fichiersCites.includes(f))).toEqual([])
  })
})
