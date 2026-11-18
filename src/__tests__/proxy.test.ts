import { NextRequest } from 'next/server'
import { proxy } from '@/proxy'

function req(path: string, token?: string) {
  const headers: HeadersInit = {}
  if (token) headers['cookie'] = `admin_token=${token}`
  return new NextRequest(`http://localhost${path}`, { headers })
}

function isNext(res: Response) {
  return res.headers.get('x-middleware-next') === '1'
}

function isRedirect(res: Response) {
  return res.status === 307
}

describe('proxy', () => {
  describe('routes publiques — laisse passer sans vérification', () => {
    it('laisse passer /', () => {
      expect(isNext(proxy(req('/')))).toBe(true)
    })

    it('laisse passer /contact', () => {
      expect(isNext(proxy(req('/contact')))).toBe(true)
    })

    it('laisse passer /admin (page de login)', () => {
      expect(isNext(proxy(req('/admin')))).toBe(true)
    })
  })

  describe('routes protégées — sans cookie', () => {
    it('redirige /admin/dashboard sans token', () => {
      const res = proxy(req('/admin/dashboard'))
      expect(isRedirect(res)).toBe(true)
      expect(res.headers.get('location')).toBe('http://localhost/admin')
    })

    it('redirige /api/admin/projects sans token', () => {
      expect(isRedirect(proxy(req('/api/admin/projects')))).toBe(true)
    })

    it('redirige les sous-routes de /admin/dashboard', () => {
      expect(isRedirect(proxy(req('/admin/dashboard/settings')))).toBe(true)
    })
  })

  describe('PTF-20 — la CSP accompagne la garde', () => {
    it('une route protégée avec token porte la CSP', () => {
      const res = proxy(req('/admin/dashboard', 'some_token'))
      expect(res.headers.get('Content-Security-Policy')).toContain('script-src')
    })
  })

  describe('routes protégées — avec cookie', () => {
    it('laisse passer /admin/dashboard avec token présent', () => {
      expect(isNext(proxy(req('/admin/dashboard', 'some_token')))).toBe(true)
    })

    it('laisse passer /api/admin/projects avec token présent', () => {
      expect(isNext(proxy(req('/api/admin/projects', 'some_token')))).toBe(true)
    })
  })
})
