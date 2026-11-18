// PTF-20 — la CSP doit exister sur les pages, et ne jamais laisser 'unsafe-inline' aux scripts.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { NextRequest } from 'next/server'
import { proxy, config } from '@/proxy'
import { construireCsp } from '@/lib/csp'

function directive(csp: string, nom: string): string {
  return csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(nom + ' ')) ?? ''
}

function pageRes(path: string) {
  return proxy(new NextRequest(`http://localhost${path}`))
}

describe('la Content-Security-Policy', () => {
  it.each(['/', '/brain', '/admin'])('la réponse de %s porte l’en-tête', (path) => {
    const csp = pageRes(path).headers.get('Content-Security-Policy')
    expect(csp).toBeTruthy()
  })

  it('n’autorise jamais unsafe-inline dans script-src', () => {
    const csp = pageRes('/').headers.get('Content-Security-Policy')!
    const scripts = directive(csp, 'script-src')
    expect(scripts).toMatch(/'nonce-[^']+'/)
    expect(scripts).not.toContain('unsafe-inline')
  })

  it('production : pas de unsafe-eval ; développement : oui', () => {
    expect(directive(construireCsp('n', false), 'script-src')).not.toContain('unsafe-eval')
    expect(directive(construireCsp('n', true), 'script-src')).toContain('unsafe-eval')
  })

  it('porte les verrous de base', () => {
    const csp = construireCsp('n')
    expect(directive(csp, 'frame-ancestors')).toBe("frame-ancestors 'none'")
    expect(directive(csp, 'base-uri')).toBe("base-uri 'self'")
    expect(directive(csp, 'form-action')).toBe("form-action 'self'")
    expect(directive(csp, 'object-src')).toBe("object-src 'none'")
  })

  it('le nonce change à chaque requête et passe à Next par l’en-tête de requête', () => {
    const a = pageRes('/').headers
    const b = pageRes('/').headers
    expect(a.get('Content-Security-Policy')).not.toBe(b.get('Content-Security-Policy'))
    expect(a.get('x-middleware-request-x-nonce')).toBeTruthy()
    expect(a.get('x-middleware-request-content-security-policy')).toBe(a.get('Content-Security-Policy'))
  })

  it('le matcher couvre les pages et toujours l’admin', () => {
    const m = config.matcher as string[]
    const motif = (s: string) => new RegExp('^' + s.replace(/:path\*/g, '.*') + '$')
    const couvre = (p: string) => m.some((s) => motif(s).test(p))
    for (const p of ['/', '/brain', '/admin', '/admin/dashboard', '/api/admin/projects']) {
      expect(couvre(p)).toBe(true)
    }
    for (const p of ['/_next/static/x.js', '/api/contact']) {
      expect(couvre(p)).toBe(false)
    }
  })

  // Ajouté à la relecture : une page prérendue (statique) porte des scripts SANS nonce, que la CSP
  // bloquerait — le site s'afficherait sans s'animer ni répondre. Le layout racine doit rester rendu
  // à la demande tant que la CSP porte un nonce.
  it('le layout racine est rendu à la demande (sinon les scripts n’ont pas de nonce)', () => {
    const layout = readFileSync(join(process.cwd(), 'src/app/layout.tsx'), 'utf8')
    expect(layout).toMatch(/^\s*await connection\(\)/m)
  })

  it('la CSP ne desserre pas la garde : /admin/dashboard sans cookie redirige toujours', () => {
    const res = pageRes('/admin/dashboard')
    expect(res.status).toBe(307)
  })
})
