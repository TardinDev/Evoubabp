'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import {
  OPEN_SETTINGS_EVENT,
  openCookieSettings,
  readConsent,
  saveConsent,
  type ConsentValue,
} from './consent'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-32XX2B66ZV'

// Supprime les cookies Google Analytics (_ga, _ga_XXXX) après un retrait du consentement.
function clearGaCookies() {
  const host = window.location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) return
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`
    })
  })
}

// Bannière de consentement + chargement conditionnel de Google Analytics.
// Vercel Analytics (sans cookies) reste actif indépendamment de ce choix.
export default function CookieConsent() {
  const [consent, setConsent] = useState<ConsentValue | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    setOpen(stored === null)

    const onOpenSettings = () => setOpen(true)
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpenSettings)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpenSettings)
  }, [])

  const choose = (value: ConsentValue) => {
    if (value === 'denied' && consent === 'granted') {
      ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true
      clearGaCookies()
    }
    saveConsent(value)
    setConsent(value)
    setOpen(false)
  }

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-6 z-[1000] w-auto sm:w-[min(40rem,calc(100vw-3rem))] bg-white text-[#0a0a0a] border border-black/15 shadow-[0_12px_40px_rgba(0,0,0,0.18)] p-4 sm:p-5"
        >
          <h2 id="cookie-consent-title" className="text-base font-extrabold m-0 mb-1.5">
            Mesure d&apos;audience
          </h2>
          <p className="text-sm leading-snug text-black/70 m-0 mb-4">
            J&apos;aimerais utiliser Google Analytics pour savoir quelles pages vous sont utiles. Ces cookies ne
            sont déposés que si vous acceptez, et vous pouvez changer d&apos;avis à tout moment en bas de page.{' '}
            <Link href="/politique-confidentialite" className="text-[#4b0082] font-semibold underline underline-offset-2">
              En savoir plus
            </Link>
          </p>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <button
              type="button"
              onClick={() => choose('denied')}
              className="min-h-11 px-5 text-sm font-semibold border border-[#4b0082] text-[#4b0082] bg-white cursor-pointer transition-colors duration-200 hover:bg-[#4b0082]/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
            >
              Tout refuser
            </button>
            <button
              type="button"
              onClick={() => choose('granted')}
              className="min-h-11 px-5 text-sm font-semibold border border-[#4b0082] text-white bg-[#4b0082] cursor-pointer transition-colors duration-200 hover:bg-[#3a0066] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082]"
            >
              Accepter
            </button>
          </div>
        </section>
      )}
    </>
  )
}

// Lien « Gérer les cookies » pour les pieds de page.
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={`bg-transparent border-none p-0 cursor-pointer text-left ${className ?? ''}`}
    >
      Gérer les cookies
    </button>
  )
}
