// PTF-24 — écrit data/projets-affiches.json à partir de ce que rend sql/export/projets-affiches.sql
// (un tableau JSON sur l'entrée standard). Le fichier est versionné : le brain le lit sur disque pour
// signaler quand le site et l'état réel des projets divergent. Il ne dit que ce que la base disait
// le jour du relevé (`releve_le`) : une saisie faite depuis sans relancer l'export ne s'y voit pas.
// Un script CommonJS, lancé par `node` sans étape de build : `require` y est voulu.
/* eslint-disable @typescript-eslint/no-require-imports */
const { writeFileSync, readFileSync } = require('node:fs')
const { join } = require('node:path')
/* eslint-enable @typescript-eslint/no-require-imports */

const SORTIE = join(__dirname, '..', 'data', 'projets-affiches.json')
const CATEGORIES = ['ecosystem', 'tool', 'formation']

/** Le tableau brut de MySQL (booléens en 0/1) → l'export, trié par rang puis identifiant. */
function construire(brut, jour) {
  if (!Array.isArray(brut) || brut.length === 0) throw new Error('aucun projet reçu : la requête a-t-elle répondu ?')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(jour)) throw new Error(`date attendue AAAA-MM-JJ, reçu « ${jour} »`)
  const projets = brut.map((p) => {
    if (typeof p.id !== 'string' || p.id === '') throw new Error('un projet sans identifiant')
    if (!CATEGORIES.includes(p.categorie)) throw new Error(`${p.id} : catégorie inconnue « ${p.categorie} »`)
    return {
      id: p.id,
      titre: String(p.titre ?? ''),
      categorie: p.categorie,
      archive: p.archive === 1 || p.archive === true,
      en_avant: p.en_avant === 1 || p.en_avant === true,
      lien: String(p.lien ?? ''),
      depot: String(p.depot ?? ''),
      rang: Number(p.rang ?? 0),
    }
  }).sort((a, b) => a.rang - b.rang || a.id.localeCompare(b.id))
  const ids = projets.map((p) => p.id)
  const doubles = ids.filter((id, i) => ids.indexOf(id) !== i)
  if (doubles.length) throw new Error(`identifiants en double : ${doubles.join(', ')}`)
  return { releve_le: jour, source: 'table projects de la base de prod (sql/export/projets-affiches.sql)', projets }
}

function ecrire(exportation, chemin = SORTIE) {
  writeFileSync(chemin, JSON.stringify(exportation, null, 2) + '\n')
}

if (require.main === module) {
  try {
    const entree = readFileSync(0, 'utf8').trim()
    if (!entree || entree === 'NULL') throw new Error('entrée vide : la requête n’a rien rendu')
    const exportation = construire(JSON.parse(entree), new Date().toISOString().slice(0, 10))
    ecrire(exportation)
    const archives = exportation.projets.filter((p) => p.archive).length
    console.log(`data/projets-affiches.json écrit : ${exportation.projets.length} projets, dont ${archives} archivés (relevé du ${exportation.releve_le})`)
  } catch (e) {
    console.error(`export refusé, fichier inchangé : ${e.message}`)
    process.exit(1)
  }
}

module.exports = { construire, ecrire, SORTIE, CATEGORIES }
