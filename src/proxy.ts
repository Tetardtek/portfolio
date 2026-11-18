import { NextRequest, NextResponse } from 'next/server'
import { construireCsp, nouveauNonce } from '@/lib/csp'

const PROTECTED = ['/admin/dashboard', '/api/admin']

// PTF-20 — la CSP à nonce passe par ici : Next lit le nonce dans l'en-tête de la REQUÊTE
// pour le poser sur ses scripts, et l'en-tête de la RÉPONSE l'impose au navigateur.
function avecCsp(req: NextRequest): NextResponse {
  const nonce = nouveauNonce()
  const csp = construireCsp(nonce, process.env.NODE_ENV === 'development')
  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)
  const res = NextResponse.next({ request: { headers: requestHeaders } })
  res.headers.set('Content-Security-Policy', csp)
  return res
}

export function proxy(req: NextRequest) {
  const isProtected = PROTECTED.some((p) => req.nextUrl.pathname.startsWith(p))
  if (!isProtected) return avecCsp(req)

  // Quick cookie presence check — full token validation is done in guard()
  const token = req.cookies.get('admin_token')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/admin', req.url))
  }

  return avecCsp(req)
}

// Les pages (pas les API, les fichiers statiques ni les images de partage) reçoivent la CSP ;
// /api/admin reste couvert pour la garde par cookie. Pas de `missing` sur les préchargements :
// ils ne doivent jamais échapper à la garde de l'admin.
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets|.*opengraph-image).*)',
    '/api/admin/:path*',
  ],
}
