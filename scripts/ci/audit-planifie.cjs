#!/usr/bin/env node
// PTF-22 — l'audit planifié des dépendances de production.
//
// La CI auditait à chaque PR et à chaque déploiement, jamais entre deux : du 30/09 au 18/11,
// sans aucune PR, le portfolio est repassé de 0 à 4 vulnérabilités sans que rien ne le dise.
// Ce script tourne chaque semaine (.gitea/workflows/audit.yml) : il lance `npm audit`, dit ce
// qu'il trouve, et sort en erreur dès qu'une vulnérabilité haute ou critique apparaît — le run
// rougit. Il n'écrit rien sur la forge et n'ouvre aucune PR : la montée de version reste une
// décision humaine.
//
// Qui prévient Kevin : le bot Discord du brain, qui lit l'état de ce run sur la forge
// (Kevin, 18/11 : « Discord : c'est l'occasion que le bot du brain me serve »).
//
// Un script CommonJS, lancé par `node` sans étape de build : `require` y est voulu.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { execFileSync } = require('node:child_process')

/** Le compte par gravité, depuis la sortie JSON de `npm audit`. */
function resumer(audit) {
  const v = (audit && audit.metadata && audit.metadata.vulnerabilities) || {}
  const n = (k) => Number(v[k] || 0)
  const paquets = Object.entries((audit && audit.vulnerabilities) || {})
    .filter(([, d]) => d.severity === 'high' || d.severity === 'critical')
    .map(([nom, d]) => `${nom} (${d.severity})`)
    .sort()
  return { critiques: n('critical'), hautes: n('high'), moderees: n('moderate'), basses: n('low'), paquets }
}

/** Rouge : au moins une vulnérabilité haute ou critique — le seuil de deploy.yml. */
function estRouge(resume) {
  return resume.critiques + resume.hautes > 0
}

/** Ce que le run affiche — la première ligne est celle qu'un lecteur de journal cherche. */
function rapport(resume) {
  return [
    `npm audit --omit=dev : ${resume.critiques} critique(s), ${resume.hautes} haute(s), ${resume.moderees} modérée(s), ${resume.basses} basse(s)`,
    ...resume.paquets.map((p) => `  - ${p}`),
    estRouge(resume)
      ? 'ROUGE : la CI refusera toute PR tant que ce n\'est pas monté (--audit-level=high).'
      : 'VERT : aucune vulnérabilité haute ou critique en production.',
  ].join('\n')
}

function auditer() {
  try {
    return JSON.parse(execFileSync('npm', ['audit', '--omit=dev', '--json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }))
  } catch (e) {
    // npm audit sort en erreur dès qu'il trouve quelque chose : sa sortie JSON reste sur stdout.
    // Sans sortie (réseau, registre injoignable), l'échec remonte : un audit qui n'a pas pu
    // tourner n'est pas un audit vert.
    if (e.stdout) return JSON.parse(e.stdout)
    throw e
  }
}

module.exports = { resumer, estRouge, rapport }

if (require.main === module) {
  try {
    const resume = resumer(auditer())
    console.log(rapport(resume))
    process.exitCode = estRouge(resume) ? 1 : 0
  } catch (e) {
    console.error(`l'audit n'a pas pu tourner : ${e.message}`)
    process.exitCode = 2
  }
}
