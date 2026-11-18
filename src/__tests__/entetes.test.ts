// PTF-18 — la réponse ne portait aucun en-tête de sécurité, et annonçait « X-Powered-By ».
import config from '../../next.config'

describe('les en-têtes de sécurité', () => {
  it('toutes les pages les portent', async () => {
    const regles = await config.headers!()
    const toutes = regles.find((r) => r.source === '/:path*')
    const cles = Object.fromEntries((toutes?.headers ?? []).map((h) => [h.key, h.value]))
    expect(cles['Strict-Transport-Security']).toMatch(/max-age=\d{8,}/)
    expect(cles['X-Content-Type-Options']).toBe('nosniff')
    expect(cles['X-Frame-Options']).toBe('DENY')
    expect(cles['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
  })

  it('« X-Powered-By » n’est plus annoncé', () => {
    expect(config.poweredByHeader).toBe(false)
  })
})
