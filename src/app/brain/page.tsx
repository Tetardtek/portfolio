'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navbar } from '@/components/sections/Navbar'
import { Footer } from '@/components/sections/Footer'
import { BackToTop } from '@/components/ui/BackToTop'
import type { Lang, BrainFeature, Recit } from '@/types'
import fr from '@/i18n/fr.json'
import en from '@/i18n/en.json'

const translations = { fr, en }

export default function BrainPage() {
  const [lang, setLang] = useState<Lang>('fr')
  const [features, setFeatures] = useState<BrainFeature[]>([])
  const [recit, setRecit] = useState<Recit | null>(null)
  const t = translations[lang]

  useEffect(() => {
    fetch('/api/brain/features').then(r => r.json()).then(setFeatures)
    // PTF-16 — le récit vient de brain-story ; s'il est indisponible, la section ne s'affiche pas
    fetch('/api/brain/recit').then(r => (r.ok ? r.json() : null)).then(setRecit).catch(() => setRecit(null))
  }, [])

  return (
    <>
      <Navbar lang={lang} onLangChange={setLang} nav={t.nav} />

      <main className="pt-24">
        {/* Hero */}
        <section className="px-6 max-w-4xl mx-auto text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs text-cyan tracking-widest uppercase">
              {t.brain.subtitle}
            </span>
            <h1 className="mt-3 text-5xl md:text-6xl font-bold text-gradient">
              {t.brain.title}
            </h1>
            <p className="mt-6 text-muted text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              {t.brain.description}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a
                href="https://story.tetardtek.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-card font-semibold text-white text-sm transition-opacity hover:opacity-90 bg-gradient-vc"
              >
                {t.brain.cta_demo}
              </a>
              <a
                href="https://github.com/Tetardtek/Cortex-Template"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-card font-semibold border border-border text-muted text-sm hover:border-cyan hover:text-cyan transition-colors"
              >
                {t.brain.cta_github}
              </a>
              <Link
                href="/#brain"
                className="px-6 py-3 rounded-card font-semibold border border-border text-muted text-sm hover:border-pink hover:text-pink transition-colors"
              >
                ← {lang === 'fr' ? 'Retour au portfolio' : 'Back to portfolio'}
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features grid */}
        {features.length > 0 && (
          <section className="px-6 max-w-5xl mx-auto py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feat, i) => (
                <motion.div
                  key={i}
                  className="glass p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <div className="text-2xl mb-3">{feat.icon}</div>
                  <h3 className="font-mono font-bold text-pink text-sm mb-2">{feat.title[lang]}</h3>
                  <p className="text-muted text-sm leading-relaxed">{feat.desc[lang]}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Le récit — PTF-16 : tenu par brain-story (story.tetardtek.com), plus saisi à la main */}
        {recit && (
          <section className="px-6 max-w-3xl mx-auto py-16">
            <motion.h2
              className="text-2xl font-bold text-text text-center mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {lang === 'fr' ? 'Le récit' : 'The story'}
            </motion.h2>
            <p className="text-center text-muted text-sm mb-10">
              {lang === 'fr'
                ? `${recit.chapitres} chapitres, racontés depuis les commits`
                : `${recit.chapitres} chapters, told from the commits`}
            </p>

            {/* Les chiffres — ceux de brain-story, vérifiés contre git par sa CI */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {([
                [recit.chiffres.commits, lang === 'fr' ? 'commits' : 'commits'],
                [recit.chiffres.agents, lang === 'fr' ? 'agents' : 'agents'],
                [recit.chiffres.jours, lang === 'fr' ? 'jours' : 'days'],
                [recit.chiffres.machines, lang === 'fr' ? 'machines' : 'machines'],
              ] as const).map(([valeur, libelle]) => (
                <div key={libelle} className="glass p-4 text-center">
                  <div className="font-mono font-bold text-pink text-2xl">
                    {valeur.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US')}
                  </div>
                  <div className="text-muted text-xs mt-1">{libelle}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-muted text-xs -mt-8 mb-12">
              {lang === 'fr' ? `au ${recit.chiffres.date}` : `as of ${recit.chiffres.date}`}
            </p>

            {/* Les saisons */}
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
              <div className="flex flex-col gap-8">
                {recit.saisons.map((s, i) => (
                  <motion.div
                    key={s.num}
                    className="flex items-start gap-4 pl-10 relative"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <div
                      className="absolute left-3 top-1.5 w-3 h-3 rounded-full border-2 border-pink"
                      style={{ background: 'var(--surface)' }}
                    />
                    <div>
                      <span className="font-mono text-xs text-cyan">
                        {lang === 'fr' ? `Saison ${s.num}` : `Season ${s.num}`} — {s.periode[lang]}
                      </span>
                      <p className="text-text text-sm mt-0.5">{s.dit[lang]}</p>
                      {s.dernier && (
                        <a
                          href={s.dernier.lien[lang]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-1 text-xs text-muted hover:text-purple transition-colors"
                        >
                          {lang === 'fr' ? 'Dernier chapitre' : 'Latest chapter'} : {s.dernier.titre[lang]} →
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="text-center mt-12">
              <a
                href={recit.liens[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-card font-semibold text-white text-sm transition-opacity hover:opacity-90 bg-gradient-vc"
              >
                {lang === 'fr' ? 'Lire le récit' : 'Read the story'}
              </a>
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} t={t.footer} />
      <BackToTop />
    </>
  )
}
