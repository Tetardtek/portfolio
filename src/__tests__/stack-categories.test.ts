// PTF-18 — les titres de la Stack s'affichaient bruts (« languages », « DB »…) : les
// catégories de la base n'étaient pas les clés des traductions, et Stack.tsx retombe sur
// la valeur brute. Chaque catégorie connue (celles du seed) a un titre, dans les deux langues.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import fr from '@/i18n/fr.json'
import en from '@/i18n/en.json'

const seed = readFileSync(join(__dirname, '../../sql/seed.sql'), 'utf8')
const bloc = seed.slice(seed.indexOf('INSERT INTO technologies'), seed.indexOf('INSERT INTO infra_meta'))
const categories = Array.from(new Set(Array.from(bloc.matchAll(/', '([^']+)'\)[,;]/g), (m) => m[1])))

describe('les catégories de la Stack', () => {
  it('le seed en porte (le test lit bien quelque chose)', () => {
    expect(categories.length).toBeGreaterThanOrEqual(8)
    expect(categories).toContain('languages')
  })

  it.each(categories)('« %s » a un titre en français et en anglais', (cat) => {
    expect((fr.stack.categories as Record<string, string>)[cat]).toBeTruthy()
    expect((en.stack.categories as Record<string, string>)[cat]).toBeTruthy()
  })

  it('les deux langues traduisent les mêmes catégories', () => {
    expect(Object.keys(en.stack.categories).sort()).toEqual(Object.keys(fr.stack.categories).sort())
  })
})
