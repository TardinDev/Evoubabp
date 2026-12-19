'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HiArrowLeft, HiArrowRight, HiX } from 'react-icons/hi'
import { useTranslation } from '../../hooks/useTranslation'
import { aiProjects, aiProjectsTexts, type AiProject } from '../../data/aiProjects'
import { PROJET_POULES_PATHS } from '../../data/projetPoules'
import AiVisual, { INK, OK } from './AiVisual'
import { scrollToSection } from '../../utils/scrollToSection'

const ACCENT = '#4b0082'
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]'

function ProjectCard({ project, featured, onOpen, openLabel }: { project: AiProject; featured: boolean; onOpen: () => void; openLabel: string }) {
  const { language } = useTranslation()
  return (
    <li className={featured ? 'sm:col-span-2 lg:row-span-2' : ''}>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        data-ai-card={project.id}
        className={`group flex h-full w-full ${featured ? 'flex-col' : 'max-sm:flex-row flex-col'} text-left bg-white border border-black/10 cursor-pointer p-0 transition-colors duration-300 hover:border-[#4b0082] ${focusRing}`}
        style={{ color: INK }}
      >
        <AiVisual project={project} language={language} className={featured ? 'aspect-[3/2] lg:aspect-auto lg:flex-1 lg:min-h-[300px] w-full' : 'max-sm:w-[40%] max-sm:shrink-0 max-sm:aspect-auto max-sm:self-stretch max-sm:min-h-[120px] aspect-[16/10] w-full'} />
        <span className={`flex flex-col p-4 sm:p-5 ${featured ? '' : 'flex-1 max-sm:p-3'}`}>
          <span className="mb-1.5 text-[13px] font-semibold" style={{ color: ACCENT }}>
            {project.domain}
          </span>
          <span className={`block font-extrabold leading-[1.2] tracking-[-0.01em] ${featured ? 'text-xl sm:text-2xl' : 'text-[15px] sm:text-[17px]'}`}>
            {project.title}
          </span>
          <span className={`mt-2 text-sm leading-snug text-black/60 ${featured ? 'block' : 'hidden sm:block'}`}>{project.forWho}</span>
          {featured && <span className="mt-3 block max-w-[60ch] text-[15px] leading-relaxed text-black/75">{project.problem}</span>}
          {project.status && (
            <span className="mt-3 flex items-center gap-2 text-[13px] font-semibold" style={{ color: OK }}>
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: OK }} aria-hidden="true" />
              {project.status}
            </span>
          )}
          <span className={`mt-auto inline-flex items-center gap-2 text-sm font-semibold ${featured ? 'pt-4' : 'pt-2 sm:pt-4'}`} style={{ color: ACCENT }}>
            {openLabel}
            <HiArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </span>
      </button>
    </li>
  )
}

function ProjectDialog({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: AiProject
  onClose: (then?: () => void) => void
  onPrev: () => void
  onNext: () => void
}) {
  const { language } = useTranslation()
  const c = aiProjectsTexts[language]
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    dialogRef.current?.focus()
    dialogRef.current?.scrollTo({ top: 0 })
  }, [project.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'ArrowRight' && !(e.target instanceof HTMLElement && e.target.closest('a,button'))) onNext()
      if (e.key === 'ArrowLeft' && !(e.target instanceof HTMLElement && e.target.closest('a,button'))) onPrev()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  const goContact = () =>
    onClose(() => {
      scrollToSection('contact')
    })

  const titleId = `ai-project-title-${project.id}`

  return (
    <motion.div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(27, 21, 48, 0.72)' }} onClick={() => onClose()} aria-hidden="true" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        lang={language}
        tabIndex={-1}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
        className="relative grid w-full max-w-[1040px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto outline-none bg-white shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:grid-cols-[1fr_1.05fr]"
        style={{ color: INK }}
      >
        <div style={{ backgroundColor: INK }}>
          <div className="flex flex-col md:sticky md:top-0">
            <AiVisual key={project.id} project={project} language={language} className="aspect-[16/10] w-full" />
            <p className="m-0 px-5 py-3 text-xs leading-snug text-white/60">{c.note}</p>
          </div>
        </div>

        <div className="flex flex-col p-5 sm:p-8">
          <p className="m-0 mb-2 text-[13px] font-semibold" style={{ color: ACCENT }}>
            {project.domain}
          </p>
          <h2 id={titleId} className="m-0 pr-8 text-[22px] sm:text-[27px] font-extrabold leading-[1.18] tracking-[-0.015em]">
            {project.title}
          </h2>
          {project.status && (
            <p className="m-0 mt-3 flex items-center gap-2 text-[13px] font-semibold" style={{ color: OK }}>
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: OK }} aria-hidden="true" />
              {project.status}
            </p>
          )}

          <dl className="m-0 mt-5 grid gap-4 text-[15px] leading-relaxed">
            <div>
              <dt className="font-bold">{c.forWho}</dt>
              <dd className="m-0 text-black/75">{project.forWho}</dd>
            </div>
            <div>
              <dt className="font-bold">{c.problem}</dt>
              <dd className="m-0 text-black/75">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-bold">{c.how}</dt>
              <dd className="m-0">
                <ol className="m-0 mt-1 grid gap-2 p-0 list-none">
                  {project.steps.map((step, i) => (
                    <li key={i} className="grid grid-cols-[1.75rem_1fr] items-baseline text-black/75">
                      <span className="font-bold" style={{ color: ACCENT }}>{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </dd>
            </div>
            <div className="border-l-[3px] pl-4" style={{ borderColor: OK }}>
              <dt className="font-bold">{c.impact}</dt>
              <dd className="m-0 text-black/80">{project.impact}</dd>
            </div>
            <div>
              <dt className="sr-only">{c.tech}</dt>
              <dd className="m-0 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span key={tech} className="border border-black/15 px-2 py-0.5 text-xs font-medium text-black/70">
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={goContact}
              className={`inline-flex items-center rounded-full border-none bg-[#4b0082] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap transition-colors duration-300 hover:bg-[#1b1530] ${focusRing}`}
            >
              {c.cta}
            </button>
            {project.id === 'poules' && (
              <Link
                href={PROJET_POULES_PATHS[language]}
                className={`text-sm font-semibold underline underline-offset-4 decoration-[#4b0082]/40 hover:decoration-[#4b0082] ${focusRing}`}
                style={{ color: ACCENT }}
              >
                {c.details}
              </Link>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4">
            <button
              type="button"
              onClick={onPrev}
              className={`inline-flex items-center gap-2 border-none bg-transparent p-1 text-sm font-semibold cursor-pointer text-black/70 hover:text-black ${focusRing}`}
            >
              <HiArrowLeft aria-hidden="true" className="h-4 w-4" />
              {c.previous}
            </button>
            <button
              type="button"
              onClick={onNext}
              className={`inline-flex items-center gap-2 border-none bg-transparent p-1 text-sm font-semibold cursor-pointer text-black/70 hover:text-black ${focusRing}`}
            >
              {c.next}
              <HiArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onClose()}
          aria-label={c.close}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border-none bg-white/95 cursor-pointer text-black/60 shadow hover:text-black ${focusRing}`}
        >
          <HiX aria-hidden="true" className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function AiProjectsSection() {
  const { language } = useTranslation()
  const c = aiProjectsTexts[language]
  const projects = aiProjects[language]
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const lastId = useRef<string | null>(null)
  const afterClose = useRef<(() => void) | null>(null)
  const isOpen = openIndex !== null

  // Page figée derrière la fenêtre, focus rendu à la carte à la fermeture.
  useEffect(() => {
    if (!isOpen) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      // focus rendu à la carte du dernier projet affiché (après « suivant », c'est une autre carte)
      document.querySelector<HTMLElement>(`[data-ai-card="${lastId.current}"]`)?.focus({ preventScroll: true })
      const then = afterClose.current
      afterClose.current = null
      if (then) setTimeout(then, 30)
    }
  }, [isOpen])

  const open = (i: number) => setOpenIndex(i)
  useEffect(() => {
    if (openIndex !== null) lastId.current = projects[openIndex].id
  }, [openIndex, projects])
  const close = (then?: () => void) => {
    afterClose.current = then ?? null
    setOpenIndex(null)
  }
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + projects.length) % projects.length))

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-14 sm:py-20" style={{ backgroundColor: '#eeebf3', color: INK }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 sm:mb-10 max-w-[62ch]">
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em]">{c.title}</h1>
          <p className="m-0 mt-3 text-[17px] leading-relaxed text-black/70">{c.intro}</p>
        </div>

        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={i === 0}
              onOpen={() => open(i)}
              openLabel={c.open}
            />
          ))}
          <li className="lg:col-span-2 xl:col-span-3">
            <div className="flex h-full flex-col justify-center gap-6 p-6 sm:p-8 text-white" style={{ backgroundColor: INK }}>
              <div>
                <p className="m-0 text-xl sm:text-2xl font-extrabold leading-tight">{c.customTitle}</p>
                <p className="m-0 mt-3 max-w-[48ch] text-[15px] leading-relaxed text-white/75">{c.customText}</p>
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  if (scrollToSection('contact')) e.preventDefault()
                }}
                className="inline-flex self-start items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold no-underline transition-colors duration-300 hover:bg-[#f3ecd6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ color: INK }}
              >
                {c.customCta}
              </a>
            </div>
          </li>
        </ul>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <ProjectDialog
            key="ai-project-dialog"
            project={projects[openIndex]}
            onClose={close}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
