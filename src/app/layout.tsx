import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { connection } from 'next/server'
import { SITE_URL } from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

// PTF-19 — le titre et la description choisis par Kevin le 18/11 (formulaire #88) : le titre reprend
// les mots du hero, la description dit ce que la page montre (« ce qui tourne en production »).
const TITRE = 'Kevin Turnaco — Développeur full-stack & infra'
const DESCRIPTION = 'Portfolio de Kevin Turnaco (Tetardtek), développeur full-stack & infra : ce qui tourne en production, projets, stack, infrastructure.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITRE,
  description: DESCRIPTION,
  keywords: ['développeur web', 'full-stack', 'React', 'Next.js', 'TypeScript', 'DevOps'],
  authors: [{ name: 'Kevin Turnaco' }],
  openGraph: {
    title: TITRE,
    description: DESCRIPTION,
    url: 'https://portfolio.tetardtek.com',
    siteName: 'Kevin Turnaco',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

// PTF-20 — le nonce de la CSP change à chaque requête : toutes les pages sont rendues à la demande.
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  await connection()
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
