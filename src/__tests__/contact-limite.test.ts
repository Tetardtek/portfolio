// PTF-18 — la limite du formulaire (5 messages par quart d'heure) lisait la PREMIÈRE valeur
// de `x-forwarded-for` : celle que le visiteur envoie lui-même. En en changeant à chaque
// requête, il repartait d'un compteur neuf. Aucun mail ne part : l'envoi est simulé.
import { NextRequest } from 'next/server'
import { ipDuVisiteur } from '@/lib/rateLimit'

const envoi = jest.fn(async () => undefined)
jest.mock('@/lib/mail', () => ({ sendContactEmail: () => envoi() }))

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { POST } = require('@/app/api/contact/route') as { POST: (req: NextRequest) => Promise<Response> }

const message = { name: 'Ada', email: 'ada@example.com', message: 'Bonjour, un message assez long pour passer.' }

function requete(entetes: Record<string, string>) {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...entetes },
    body: JSON.stringify(message),
  })
}

describe('ipDuVisiteur', () => {
  it('prend x-real-ip, qu’Apache écrase', () => {
    expect(ipDuVisiteur(new Headers({ 'x-real-ip': '203.0.113.7', 'x-forwarded-for': '1.2.3.4, 203.0.113.7' }))).toBe('203.0.113.7')
  })
  it('sinon la DERNIÈRE valeur de x-forwarded-for, celle que le mandataire ajoute', () => {
    expect(ipDuVisiteur(new Headers({ 'x-forwarded-for': '1.2.3.4, 5.6.7.8 , 203.0.113.7' }))).toBe('203.0.113.7')
  })
  it('sans en-tête : « unknown »', () => {
    expect(ipDuVisiteur(new Headers())).toBe('unknown')
  })
})

describe('POST /api/contact — la limite', () => {
  it('un visiteur qui invente son x-forwarded-for est quand même limité', async () => {
    const statuts: number[] = []
    for (let i = 0; i < 7; i++) {
      // Ce qu'Apache transmet : la valeur inventée par le visiteur, puis sa vraie adresse.
      const res = await POST(requete({ 'x-forwarded-for': `10.9.8.${i}, 198.51.100.20` }))
      statuts.push(res.status)
    }
    expect(statuts).toEqual([200, 200, 200, 200, 200, 429, 429])
    expect(envoi).toHaveBeenCalledTimes(5)
  })
})
