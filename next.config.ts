import type { NextConfig } from "next";

// PTF-18 — les en-têtes de sécurité que la réponse ne portait pas. La Content-Security-Policy
// n'est pas ici : elle demande un nonce par requête, posé par src/proxy.ts (PTF-20).
const ENTETES_SECURITE = [
  // Un an, ce domaine seulement (ni includeSubDomains, ni preload : les autres
  // sous-domaines ont leur propre configuration).
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: ENTETES_SECURITE }]
  },
  // PTF-23 — aucun hôte tiers pour les images : elles sont toutes dans public/assets/.
};

export default nextConfig;
