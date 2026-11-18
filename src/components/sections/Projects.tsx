'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import type { Project, Technology, Lang } from '@/types'
import { TechBadgeList } from '@/components/ui/TechBadge'
import { regrouperProjets } from '@/lib/projets'

interface Props {
  projects: Project[]
  lang: Lang
  stack: Technology[]
  t: {
    title: string
    subtitle: string
    demo: string
    code: string
    filter_all: string
    ecosystem_label: string
    tools_label: string
    formation_label: string
    formation_toggle: string
    formation_hide: string
    archived: string
  }
}

// PTF-16 — un projet archivé reste affiché (la preuve de ce qui a été construit),
// marqué, sans lien de démo mort.
function ArchivedBadge({ label }: { label: string }) {
  return (
    <span className="ml-2 align-middle px-2 py-0.5 rounded-full border border-border text-muted font-mono text-[10px] uppercase tracking-wider">
      {label}
    </span>
  )
}

// PTF-16 — un projet sans image (un démon, un outil sans écran) : pas d'image cassée, un fond
// aux couleurs du site et son nom. `petit` : la vignette d'une ligne compacte (l'initiale).
function SansImage({ titre, petit }: { titre: string; petit?: boolean }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, var(--bg-high), var(--bg-card))' }}
    >
      <span className={`font-mono font-bold text-gradient ${petit ? 'text-xl' : 'text-2xl tracking-wide'}`}>
        {petit ? titre.charAt(0) : titre}
      </span>
    </div>
  )
}

function FeaturedCard({ project, t, lang, stack, large }: { project: Project; t: Props['t']; lang: Lang; stack: Technology[]; large?: boolean }) {
  const [copied, setCopied] = useState(false)

  function handleCopy(e: React.MouseEvent) {
    e.preventDefault()
    navigator.clipboard.writeText(project.link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.article
      className={`glass overflow-hidden group relative flex flex-col ${large ? 'row-span-2' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35 }}
    >
      {/* Image */}
      <div className={`relative overflow-hidden bg-high shrink-0 ${large ? 'h-56' : 'h-40'}`}>
        {project.img ? (
          <>
            <Image
              src={project.img}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
          </>
        ) : (
          <SansImage titre={project.title} />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 gap-3 p-5">
        <h3 className="font-mono font-bold text-pink text-lg leading-tight">
          {project.title}
          {project.archived && <ArchivedBadge label={t.archived} />}
        </h3>
        <p className="text-muted text-sm leading-relaxed flex-1">{project.description[lang]}</p>

        {/* Technos */}
        <TechBadgeList techno={project.techno} stack={stack} max={6} />

        {/* Links */}
        <div className="flex gap-3 pt-1">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 rounded-btn font-semibold text-sm text-white hover:opacity-90 transition-opacity bg-gradient-vc"
            >
              {t.demo}
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 rounded-btn border border-border text-muted hover:border-purple hover:text-purple text-sm transition-colors"
            >
              {t.code}
            </a>
          )}
          {project.link && (
            <motion.button
              onClick={handleCopy}
              className="px-3 py-2 rounded-btn border border-border text-muted hover:border-cyan hover:text-cyan text-sm transition-colors shrink-0"
              whileTap={{ scale: 0.9 }}
              aria-label="Copier le lien"
              title="Copier le lien"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'check' : 'copy'}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  {copied ? '✓' : '⎘'}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function CompactCard({ project, t, lang, stack, delay }: { project: Project; t: Props['t']; lang: Lang; stack: Technology[]; delay: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.article
      className="glass flex flex-col overflow-hidden cursor-pointer"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3 }}
      onClick={() => setOpen((o) => !o)}
    >
      {/* Main row */}
      <div className="flex items-center gap-4 p-4 group">
        {/* Miniature */}
        <div className="relative w-14 h-14 rounded-btn overflow-hidden bg-high shrink-0">
          {project.img
            ? <Image src={project.img} alt={project.title} fill sizes="56px" className="object-cover" />
            : <SansImage titre={project.title} petit />}
        </div>

        {/* Infos */}
        <div className="flex-1 min-w-0">
          <h4 className="font-mono font-semibold text-text text-sm truncate">
            {project.title}
            {project.archived && <ArchivedBadge label={t.archived} />}
          </h4>
          <div className="mt-1.5">
            <TechBadgeList techno={project.techno} stack={stack} max={4} size="sm" />
          </div>
        </div>

        {/* Links + chevron */}
        <div className="flex items-center gap-2 shrink-0">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1 rounded-btn text-xs font-mono text-white hover:opacity-90 transition-opacity bg-gradient-vc"
              onClick={(e) => e.stopPropagation()}
            >
              {t.demo}
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1 rounded-btn border border-border text-xs font-mono text-muted hover:border-purple hover:text-purple transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              {t.code}
            </a>
          )}
          <motion.span
            className="font-mono text-muted text-xs ml-1"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            ▾
          </motion.span>
        </div>
      </div>

      {/* Description expandable */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="desc"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-4 pb-4 text-muted text-sm leading-relaxed border-t border-border pt-3">
              {project.description[lang]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export function Projects({ projects, lang, stack, t }: Props) {
  const ecosystemProjects = projects.filter((p) => p.category === 'ecosystem')
  const toolProjects = projects.filter((p) => p.category === 'tool')
  const formationProjects = projects.filter((p) => p.category === 'formation')

  const mainProjects = [...ecosystemProjects, ...toolProjects]

  const stackNames = new Set(stack.map((s) => s.name))
  const allTechnos = Array.from(new Set(mainProjects.flatMap((p) => p.techno).filter((n) => stackNames.has(n)))).sort()
  const techCounts = mainProjects.reduce<Record<string, number>>(
    (acc, p) => { p.techno.forEach((n) => { acc[n] = (acc[n] ?? 0) + 1 }); return acc },
    {}
  )
  const [filter, setFilter] = useState<string | null>(null)
  const [showFormation, setShowFormation] = useState(false)

  // PTF-16 — la catégorie décide du groupe (src/lib/projets.ts)
  const { ecosysteme, jeuxEtOutils } = regrouperProjets(mainProjects, filter)
  const featured = ecosysteme.cartes
  const compact = ecosysteme.lignes

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="font-mono text-xs text-cyan tracking-widest uppercase">{t.subtitle}</span>
        <h2 className="mt-2 text-4xl font-bold text-text">{t.title}</h2>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setFilter(null)}
          className={`px-4 py-1.5 rounded-full font-mono text-sm border transition-colors ${filter === null ? 'border-pink text-pink bg-surface' : 'border-border text-muted hover:border-purple hover:text-purple'}`}
        >
          {t.filter_all}
        </button>
        {allTechnos.map((name) => {
          const tech = stack.find((s) => s.name === name)
          const isActive = filter === name
          return (
            <button
              key={name}
              onClick={() => setFilter(name)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-sm border transition-colors ${isActive ? 'border-pink text-pink bg-surface' : 'border-border text-muted hover:border-purple hover:text-purple'}`}
            >
              {tech?.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={tech.img} alt="" className="tech-icon w-3.5 h-3.5 object-contain" />
              )}
              {name}
              <span className="opacity-50 text-xs">({techCounts[name] ?? 0})</span>
            </button>
          )
        })}
      </div>

      {/* Ecosystem label */}
      {featured.length > 0 && (
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-cyan uppercase tracking-wider">{t.ecosystem_label}</span>
          <div className="flex-1 h-px bg-border" />
          <span className="font-mono text-xs text-muted">
            {lang === 'fr' ? 'Chaque projet = un tenant SuperOAuth' : 'Every project = a SuperOAuth tenant'}
          </span>
        </div>
      )}

      {/* Bento grid — projets featured */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8 auto-rows-auto">
          {featured.map((project) => {
            const isSpotlight = !!project.spotlight && featured.length > 2
            return (
              <div key={project.id} className={isSpotlight ? 'lg:col-span-2' : ''}>
                <FeaturedCard project={project} t={t} lang={lang} stack={stack} large={isSpotlight} />
              </div>
            )
          })}
        </div>
      )}

      {/* Écosystème — lignes compactes */}
      {compact.length > 0 && (
        <div className="flex flex-col gap-3 mb-8">
          {compact.map((project, i) => (
            <CompactCard key={project.id} project={project} t={t} lang={lang} stack={stack} delay={i * 0.06} />
          ))}
        </div>
      )}

      {/* Jeux et outils — PTF-16 : un groupe à part, qui ne se présente pas comme des tenants */}
      {(jeuxEtOutils.cartes.length > 0 || jeuxEtOutils.lignes.length > 0) && (
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-cyan uppercase tracking-wider">{t.tools_label}</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          {jeuxEtOutils.cartes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8 auto-rows-auto">
              {jeuxEtOutils.cartes.map((project) => (
                <FeaturedCard key={project.id} project={project} t={t} lang={lang} stack={stack} />
              ))}
            </div>
          )}
          {jeuxEtOutils.lignes.length > 0 && (
            <div className="flex flex-col gap-3 mb-8">
              {jeuxEtOutils.lignes.map((project, i) => (
                <CompactCard key={project.id} project={project} t={t} lang={lang} stack={stack} delay={i * 0.06} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Formation projects — collapsible */}
      {formationProjects.length > 0 && (
        <div className="mt-12">
          <button
            onClick={() => setShowFormation(!showFormation)}
            className="flex items-center gap-3 w-full group"
          >
            <div className="flex-1 h-px bg-border group-hover:bg-purple transition-colors" />
            <span className="font-mono text-xs text-muted group-hover:text-purple uppercase tracking-wider transition-colors">
              {showFormation ? t.formation_hide : t.formation_toggle}
            </span>
            <motion.span
              className="font-mono text-muted text-xs"
              animate={{ rotate: showFormation ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▾
            </motion.span>
            <div className="flex-1 h-px bg-border group-hover:bg-purple transition-colors" />
          </button>

          <AnimatePresence initial={false}>
            {showFormation && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-3 mt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs text-muted uppercase tracking-wider">{t.formation_label}</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                  {formationProjects.map((project, i) => (
                    <CompactCard key={project.id} project={project} t={t} lang={lang} stack={stack} delay={i * 0.06} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}
