// PTF-20 — la Content-Security-Policy, posée par le proxy avec un nonce par requête.
// Scripts : jamais de 'unsafe-inline' ; 'strict-dynamic' laisse les scripts chargés par un
// script à nonce s'exécuter. 'unsafe-eval' seulement en développement (React s'en sert pour
// reconstruire les piles d'erreurs), jamais en production.
// Styles : 'unsafe-inline' est gardé exprès — Framer Motion et React posent des attributs
// `style` en ligne, qu'un nonce ne peut pas couvrir. Le risque est limité (pas de script).
export function construireCsp(nonce: string, dev = false): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')
}

export function nouveauNonce(): string {
  return Buffer.from(crypto.randomUUID()).toString('base64')
}
