// PTF-8 — /api/admin/me est réservée à l'owner, comme les autres routes admin.
//
// SuperOAuth est simulé : `fetch` est remplacé, AUCUNE requête ne part (sans ça,
// auth.ts appellerait la vraie prod — SUPEROAUTH_URL a la prod pour défaut).

const OWNER = 'owner-1'
const INTRUS = 'autre-compte'

let jeton: string | undefined

jest.mock('next/headers', () => ({
  cookies: async () => ({
    get: (nom: string) => (nom === 'admin_token' && jeton ? { value: jeton } : undefined),
  }),
}))

const fetchSimule = jest.fn(async (url: string, init?: { headers?: Record<string, string> }) => {
  const porteur = init?.headers?.Authorization?.replace('Bearer ', '')
  const id = porteur === 'jeton-owner' ? OWNER : porteur === 'jeton-intrus' ? INTRUS : null
  if (!id || !String(url).endsWith('/api/v1/user/profile')) {
    return { ok: false, json: async () => ({}) }
  }
  return { ok: true, json: async () => ({ data: { user: { id, email: `${id}@example.com`, nickname: id } } }) }
})

type Route = { GET: () => Promise<Response> }
let route: Route

beforeAll(() => {
  process.env.OWNER_USER_ID = OWNER
  global.fetch = fetchSimule as unknown as typeof fetch
  jest.isolateModules(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    route = require('@/app/api/admin/me/route') as Route
  })
})

beforeEach(() => fetchSimule.mockClear())

describe('GET /api/admin/me', () => {
  it('refuse un compte SuperOAuth valide qui n’est pas l’owner', async () => {
    jeton = 'jeton-intrus'
    const res = await route.GET()
    expect(res.status).toBe(401)
  })

  it('rend le profil à l’owner', async () => {
    jeton = 'jeton-owner'
    const res = await route.GET()
    expect(res.status).toBe(200)
    expect((await res.json()).nickname).toBe(OWNER)
  })

  it('refuse sans cookie', async () => {
    jeton = undefined
    const res = await route.GET()
    expect(res.status).toBe(401)
  })

  it('ne parle qu’au SuperOAuth simulé', async () => {
    jeton = 'jeton-owner'
    await route.GET()
    expect(fetchSimule).toHaveBeenCalled()
    for (const [url] of fetchSimule.mock.calls) expect(String(url)).toMatch(/\/api\/v1\/user\/profile$/)
  })
})
