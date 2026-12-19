'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HiArrowRight, HiX } from 'react-icons/hi'
import { useTranslation } from '../../hooks/useTranslation'
import { CONSENT_CHANGED_EVENT, readConsent } from '../Analytics/consent'

const ACCENT = '#4b0082'
const INK = '#0a0a0a'

type PromoTexts = { badge: string; title: string; text: string; cta: string; close: string }

type PromoCardProps = {
  href: string
  texts: PromoTexts
  storageKey: string
  delayMs: number
  /** le visiteur s'est engagé dans la page (3 sections défilées ou 3 minutes) */
  engaged: boolean
  /** masque la carte sur les petits écrans pour ne pas recouvrir le contenu */
  desktopOnly?: boolean
}

function PromoCard({ href, texts: p, storageKey, delayMs, engaged, desktopOnly = false }: PromoCardProps) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!engaged) return
    try {
      if (sessionStorage.getItem(storageKey)) return
    } catch {
      // stockage indisponible : on affiche quand même la pub
    }
    // La pub attend que la bannière cookies soit fermée pour ne pas s'empiler dessus.
    let timer: ReturnType<typeof setTimeout> | undefined
    const start = () => {
      timer = setTimeout(() => setVisible(true), delayMs)
    }
    if (readConsent() !== null) {
      start()
      return () => clearTimeout(timer)
    }
    const onDecided = () => start()
    window.addEventListener(CONSENT_CHANGED_EVENT, onDecided, { once: true })
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, onDecided)
      clearTimeout(timer)
    }
  }, [storageKey, delayMs, engaged])

  const handleClose = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(storageKey, '1')
    } catch {
      // rien à faire
    }
  }

  const hidden = reduceMotion ? { opacity: 0 } : { x: '-120%', opacity: 0 }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label={p.badge}
          initial={hidden}
          animate={{ x: 0, opacity: 1 }}
          exit={hidden}
          transition={{ type: 'tween', duration: 0.6, ease: 'easeOut' }}
          className={`pointer-events-auto relative w-full bg-white border border-black/15 shadow-[0_12px_40px_rgba(0,0,0,0.18)] ${desktopOnly ? 'hidden sm:block' : ''}`}
          style={{ color: INK }}
        >
          <Link
            href={href}
            className="group block p-3 pr-10 sm:p-4 sm:pr-10 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
            style={{ color: INK }}
          >
            <span className="block text-xs font-semibold mb-1 sm:mb-2" style={{ color: ACCENT }}>
              {p.badge}
            </span>
            <span className="block font-extrabold text-base sm:text-lg leading-tight tracking-tight mb-1.5">
              {p.title}
            </span>
            <span className="hidden sm:block text-sm leading-snug text-black/65 mb-3">{p.text}</span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: ACCENT }}>
              {p.cta}
              <HiArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </span>
          </Link>

          <button
            type="button"
            onClick={handleClose}
            aria-label={p.close}
            className="absolute top-2 right-2 p-1.5 bg-transparent border-none cursor-pointer text-black/45 hover:text-black transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4b0082]"
          >
            <HiX aria-hidden="true" className="w-4 h-4" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

/** Section dont la fin, une fois défilée, déclenche les cartes (3e section de l'accueil) */
const TRIGGER_SECTION_ID = 'projects'
/** Sinon, les cartes arrivent après 3 minutes passées sur l'accueil */
const TRIGGER_DELAY_MS = 3 * 60 * 1000

function useEngaged() {
  const [engaged, setEngaged] = useState(false)

  useEffect(() => {
    if (engaged) return
    const onScroll = () => {
      const section = document.getElementById(TRIGGER_SECTION_ID)
      // La section des services est épinglée par GSAP : sa vraie fin est celle du « pin-spacer ».
      const block = section?.closest<HTMLElement>('.pin-spacer') ?? section
      if (block && block.getBoundingClientRect().bottom < window.innerHeight * 0.5) setEngaged(true)
    }
    const timer = setTimeout(() => setEngaged(true), TRIGGER_DELAY_MS)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [engaged])

  return engaged
}

// Cartes de pub flottantes de l'accueil (formation Machine Learning + formation Jarvis),
// empilées en bas à gauche pour ne jamais se chevaucher. Elles attendent que le visiteur
// ait défilé trois sections ou passé 3 minutes sur la page.
export default function JarvisPromo() {
  const { t } = useTranslation()
  const engaged = useEngaged()

  return (
    <div className="pointer-events-none fixed bottom-4 sm:bottom-[30px] left-4 sm:left-[30px] z-[900] flex flex-col gap-3 w-[min(20rem,calc(100vw-6rem))]">
      <PromoCard
        href="/formations/machine-learning"
        texts={t.mlPromo}
        storageKey="evoubap-ml-promo-closed"
        delayMs={0}
        engaged={engaged}
      />
      <PromoCard
        href="/formations/jarvis"
        texts={t.jarvisPromo}
        storageKey="evoubap-jarvis-promo-closed"
        delayMs={800}
        engaged={engaged}
        desktopOnly
      />
    </div>
  )
}
