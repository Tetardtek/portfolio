import type { NextConfig } from "next";

// PTF-18 — les en-têtes de sécurité que la réponse ne portait pas. Pas de
// Content-Security-Policy ici : Next et Framer Motion posent des styles et des scripts
// en ligne, elle demande des nonces et un essai à part.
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
  images: {
    remotePatterns: [
      { hostname: 'cdn.jsdelivr.net' },
      { hostname: 'cdn.worldvectorlogo.com' },
      { hostname: 'api.iconify.design' },
      { hostname: 'unpkg.com' },
      { hostname: 'raw.githubusercontent.com' },
      { hostname: 'cdn.brandfetch.io' },
    ],
  },
};

export default nextConfig;
