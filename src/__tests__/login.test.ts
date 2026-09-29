import { POST } from '@/app/api/auth/login/route'

// La route legacy ne lit pas la requête : elle répond 410 à tout POST.
// Le test lui passait un NextRequest que sa signature n'accepte pas : toléré
// par le build avec next 16.1.6, refusé avec 16.3.7 (PTF-7, mesuré le 30/09).
describe('POST /api/auth/login (deprecated)', () => {
  it('retourne 410 Gone — login par password est obsolète', async () => {
    const res = await POST()
    expect(res.status).toBe(410)
    const body = await res.json()
    expect(body.error).toContain('deprecated')
  })
})
