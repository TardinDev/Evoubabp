'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HiX } from 'react-icons/hi'
import { useTranslation } from '../../hooks/useTranslation'
import { PROJET_POULES_PATHS, projetPoules } from '../../data/projetPoules'

const STORAGE_KEY = 'evoubap-poules-spotlight-seen'
const EMAIL = 'tardindavy@gmail.com'
const INDIGO = '#4b0082'
const INK = '#1b1530'
const STRAW = '#f3ecd6'
const STATUS = { ok: '#1f9d55', watch: '#c27c0e' } as const

const TEXTS = {
  fr: {
    status: 'Projet en cours, terminé à 90 %',
    title: 'Cette IA surveille un poulailler. La même méthode peut surveiller votre activité.',
    text: "Des caméras filment les poules, un modèle repère celles qui semblent malades, et l'éleveur reçoit une alerte sur son téléphone. Il isole la poule le jour même au lieu de découvrir le problème quand la ponte chute.",
    domainsTitle: 'La même méthode, appliquée ailleurs',
    domains: [
      { title: 'Industrie', text: 'repérer un défaut avant que la pièce parte chez le client' },
      { title: 'Commerce', text: 'voir une rupture de stock en rayon sans faire le tour du magasin' },
      { title: 'Agriculture', text: 'reconnaître une maladie du cacao ou du manioc sur une photo' },
      { title: 'Logistique', text: 'compter et vérifier les colis d’un chargement' },
    ],
    closing: 'L’IA ne remplace pas votre équipe : elle regarde là où personne ne peut regarder en permanence, pour que vous décidiez plus tôt.',
    primary: 'Voir le projet en détail',
    secondary: 'Parler de mon activité',
    mailSubject: 'Projet IA : appliquer la méthode à mon activité',
    dismiss: 'Continuer vers le site',
    close: 'Fermer',
    imageAlt: "Poules pondeuses encadrées par l'IA : trois jugées normales, une à surveiller",
  },
  en: {
    status: 'Project in progress, 90% done',
    title: 'This AI watches a hen house. The same method can watch over your business.',
    text: 'Cameras film the hens, a model spots the ones that look sick, and the farmer gets an alert on their phone. They isolate the hen the same day instead of finding out when egg production drops.',
    domainsTitle: 'The same method, applied elsewhere',
    domains: [
      { title: 'Manufacturing', text: 'catch a defect before the part ships to the customer' },
      { title: 'Retail', text: 'see an empty shelf without walking the store' },
      { title: 'Agriculture', text: 'recognise a cocoa or cassava disease from a photo' },
      { title: 'Logistics', text: 'count and check the parcels in a load' },
    ],
    closing: 'AI does not replace your team: it watches where nobody can watch all the time, so you can decide sooner.',
    primary: 'See the full project',
    secondary: 'Talk about my business',
    mailSubject: 'AI project: applying the method to my business',
    dismiss: 'Continue to the site',
    close: 'Close',
    imageAlt: 'Laying hens boxed by the AI: three judged normal, one to watch',
  },
} as const

// Fenêtre affichée à l'arrivée sur l'accueil, une fois par session :
// le projet poules comme exemple concret de ce que l'IA apporte à une entreprise.
export default function PoulesSpotlight() {
  const { language } = useTranslation()
  const c = TEXTS[language]
  const detections = projetPoules[language].detections
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return
    } catch {
      // stockage indisponible : on affiche quand même
    }
    const timer = setTimeout(() => setOpen(true), 700)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setOpen(false)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // rien à faire
    }
  }

  // Échap pour fermer, focus gardé dans la fenêtre, page figée derrière.
  useEffect(() => {
    if (!open) return
    previousFocus.current = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => {
      dialogRef.current?.focus()
    }, 50)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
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
    return () => {
      clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previousFocus.current?.focus?.()
    }
  }, [open])

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mailSubject)}`
  const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'rgba(27, 21, 48, 0.72)' }}
            onClick={close}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="poules-spotlight-title"
            lang={language}
            tabIndex={-1}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
            className="relative w-full max-w-[980px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto outline-none bg-white shadow-[0_24px_80px_rgba(0,0,0,0.35)] grid md:grid-cols-[1.05fr_1fr]"
            style={{ color: INK }}
          >
            {/* La photo du poulailler, avec les cadres de détection */}
            <div className="relative bg-[#2a2238] aspect-[16/10] md:aspect-auto md:min-h-full">
              <Image
                src="/images/projets/poules/detection-poules.webp"
                alt={c.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover"
              />
              {detections.map((d, i) => {
                const color = STATUS[d.status]
                return (
                  <div
                    key={i}
                    className="poules-box absolute"
                    style={{
                      left: `${d.x}%`,
                      top: `${d.y}%`,
                      width: `${d.w}%`,
                      height: `${d.h}%`,
                      border: `2px solid ${color}`,
                      animationDelay: `${0.5 + i * 0.35}s`,
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute left-[-2px] top-0 -translate-y-full px-1.5 py-0.5 text-[10px] sm:text-[12px] font-semibold text-white whitespace-nowrap"
                      style={{ backgroundColor: color }}
                    >
                      {d.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Le message */}
            <div className="flex flex-col p-5 sm:p-8">
              <p className="flex items-center gap-2 m-0 mb-3 text-[13px] font-semibold" style={{ color: STATUS.ok }}>
                <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: STATUS.ok }} aria-hidden="true" />
                {c.status}
              </p>

              <h2
                id="poules-spotlight-title"
                className="m-0 pr-8 text-[22px] sm:text-[27px] font-extrabold leading-[1.18] tracking-[-0.015em]"
              >
                {c.title}
              </h2>

              <p className="m-0 mt-3 text-[15px] leading-[1.6] text-[#4a4458]">{c.text}</p>

              <div className="mt-5 p-4 sm:p-5" style={{ backgroundColor: STRAW }}>
                <p className="m-0 mb-2.5 text-[14px] font-bold">{c.domainsTitle}</p>
                <ul className="m-0 p-0 list-none space-y-1.5">
                  {c.domains.map((d) => (
                    <li key={d.title} className="text-[14px] leading-[1.45] text-[#4a4458]">
                      <strong className="font-semibold" style={{ color: INK }}>{d.title}</strong> : {d.text}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="m-0 mt-4 text-[14px] leading-[1.55] text-[#4a4458]">{c.closing}</p>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <Link
                  href={PROJET_POULES_PATHS[language]}
                  onClick={close}
                  className={`inline-flex items-center justify-center min-h-11 px-5 text-[14px] font-semibold whitespace-nowrap text-white no-underline transition-colors duration-200 hover:bg-[#3a0066] ${focusRing}`}
                  style={{ backgroundColor: INDIGO }}
                >
                  {c.primary}
                </Link>
                <a
                  href={mailto}
                  onClick={close}
                  className={`inline-flex items-center justify-center min-h-11 px-5 text-[14px] font-semibold whitespace-nowrap no-underline border bg-white transition-colors duration-200 hover:bg-[#4b0082]/[0.06] ${focusRing}`}
                  style={{ color: INDIGO, borderColor: INDIGO }}
                >
                  {c.secondary}
                </a>
              </div>

              <button
                type="button"
                onClick={close}
                className={`self-start mt-4 p-0 bg-transparent border-none cursor-pointer text-[13px] text-[#6b6580] underline underline-offset-2 hover:text-[#1b1530] ${focusRing}`}
              >
                {c.dismiss}
              </button>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label={c.close}
              className={`absolute top-2 right-2 md:top-3 md:right-3 p-2 bg-white/90 border-none cursor-pointer text-[#1b1530]/60 hover:text-[#1b1530] transition-colors duration-200 ${focusRing}`}
            >
              <HiX aria-hidden="true" className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
