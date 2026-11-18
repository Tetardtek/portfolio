// PTF-16 — le portfolio renvoie vers le hub (Kevin, 18/11 : « la page des preuves techniques »).
// La section Contact transforme le nom du hub en lien : il doit figurer dans l'intro, dans les
// deux langues, sinon le renvoi disparaît sans bruit.
import fr from '@/i18n/fr.json'
import en from '@/i18n/en.json'
import { HUB_URL, HUB_NOM } from '@/lib/liens'

describe('le renvoi vers le hub', () => {
  it('le hub est tetardtek.com, en https', () => {
    expect(HUB_URL).toBe('https://tetardtek.com')
    expect(HUB_URL.endsWith(HUB_NOM)).toBe(true)
  })

  it.each([['fr', fr], ['en', en]])('l’intro du contact (%s) cite le hub une fois', (_langue, textes) => {
    expect(textes.contact.intro.split(HUB_NOM)).toHaveLength(2)
  })
})
