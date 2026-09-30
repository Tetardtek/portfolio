// PTF-16 — /api/brain/recit sert le récit de brain-story, validé. `fetch` est simulé :
// aucune requête ne part vers story.tetardtek.com.
//
// La fixture est le vrai recit.json produit par le build de brain-story (PR #65) :
// si story change sa forme, c'est ici que ça se verra en premier.
import recitVrai from './fixtures/recit.json'

const fetchSimule = jest.fn()

beforeAll(() => {
  global.fetch = fetchSimule as unknown as typeof fetch
})
beforeEach(() => fetchSimule.mockReset())

import { GET } from '@/app/api/brain/recit/route'
import { RECIT_URL } from '@/lib/recit'

function reponse(corps: unknown, ok = true, status = 200) {
  return { ok, status, json: async () => corps }
}

describe('GET /api/brain/recit', () => {
  it('sert le récit de brain-story quand il est bien formé', async () => {
    fetchSimule.mockResolvedValue(reponse(recitVrai))
    const res = await GET()
    expect(res.status).toBe(200)
    const corps = await res.json()
    expect(corps.chapitres).toBe(recitVrai.chapitres)
    expect(corps.saisons.length).toBe(recitVrai.saisons.length)
    expect(fetchSimule).toHaveBeenCalledWith(RECIT_URL, expect.anything())
  })

  it('refuse un récit mal formé (502), plutôt que de casser la page', async () => {
    const sansSaisons: Record<string, unknown> = { ...recitVrai }
    delete sansSaisons.saisons
    fetchSimule.mockResolvedValue(reponse(sansSaisons))
    const res = await GET()
    expect(res.status).toBe(502)
  })

  it('refuse un chiffre qui n’en est pas un (502)', async () => {
    fetchSimule.mockResolvedValue(reponse({ ...recitVrai, chiffres: { ...recitVrai.chiffres, commits: '2 563' } }))
    const res = await GET()
    expect(res.status).toBe(502)
  })

  it('répond 502 si story répond une erreur', async () => {
    fetchSimule.mockResolvedValue(reponse({}, false, 503))
    expect((await GET()).status).toBe(502)
  })

  it('répond 502 si story est injoignable', async () => {
    fetchSimule.mockRejectedValue(new Error('ECONNREFUSED'))
    expect((await GET()).status).toBe(502)
  })
})
