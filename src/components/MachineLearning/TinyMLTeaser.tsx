'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import { AP, containerWide, section } from './appleStyle'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Status = 'idle' | 'sending' | 'success' | 'invalid' | 'error'

// Dessin au trait d'un microcontrôleur : la puce, ses broches, et un petit
// « réseau de neurones » gravé dessus. Purement décoratif.
function ChipDrawing() {
  const pins = [0, 1, 2, 3, 4, 5]
  const S = 'rgba(245,245,247,0.55)'
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true" className="w-full max-w-[340px] h-auto mx-auto">
      {/* Broches */}
      {pins.map((i) => {
        const p = 82 + i * 31
        return (
          <g key={i} stroke={S} strokeWidth={2} strokeLinecap="round">
            <line x1={p} y1={30} x2={p} y2={62} />
            <line x1={p} y1={258} x2={p} y2={290} />
            <line x1={30} y1={p} x2={62} y2={p} />
            <line x1={258} y1={p} x2={290} y2={p} />
          </g>
        )
      })}
      {/* Boîtier */}
      <rect x={62} y={62} width={196} height={196} rx={22} fill="#1D1D1F" stroke="rgba(245,245,247,0.8)" strokeWidth={2} />
      <circle cx={84} cy={84} r={5} fill="none" stroke={S} strokeWidth={2} />
      {/* Réseau gravé : 3 entrées, 4 neurones cachés, 1 sortie */}
      {(() => {
        const inputs = [120, 160, 200].map((y) => ({ x: 104, y }))
        const hidden = [108, 145, 175, 212].map((y) => ({ x: 160, y }))
        const out = { x: 216, y: 160 }
        return (
          <g>
            {inputs.flatMap((a, i) =>
              hidden.map((b, j) => (
                <line key={`ih${i}${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(245,245,247,0.22)" strokeWidth={1.2} />
              )),
            )}
            {hidden.map((b, j) => (
              <line key={`ho${j}`} x1={b.x} y1={b.y} x2={out.x} y2={out.y} stroke="rgba(245,245,247,0.22)" strokeWidth={1.2} />
            ))}
            {[...inputs, ...hidden].map((n, i) => (
              <circle key={`n${i}`} cx={n.x} cy={n.y} r={6} fill="#1D1D1F" stroke="rgba(245,245,247,0.8)" strokeWidth={1.6} />
            ))}
            <circle cx={out.x} cy={out.y} r={9} fill={AP.accent} stroke="#F5F5F7" strokeWidth={1.6} />
          </g>
        )
      })()}
    </svg>
  )
}

export default function TinyMLTeaser() {
  const { t, language } = useTranslation()
  const ml = t.machineLearning
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // champ piège anti-spam, invisible pour les humains
  const [status, setStatus] = useState<Status>('idle')
  const startedAt = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const value = email.trim()
    if (!EMAIL_REGEX.test(value)) {
      setStatus('invalid')
      inputRef.current?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/tinyml-waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value, website, startedAt: startedAt.current, language }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus(res.status === 400 ? 'invalid' : 'error')
      }
    } catch {
      setStatus('error')
    }
  }

  const message =
    status === 'success' ? ml.tinymlSuccess : status === 'invalid' ? ml.tinymlErrorInvalid : status === 'error' ? ml.tinymlErrorServer : ''

  return (
    <section id="tinyml" className={`${section} scroll-mt-28`} style={{ backgroundColor: '#000000', color: '#F5F5F7' }}>
      <div className={containerWide}>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full px-3.5 py-1 text-[14px] m-0 mb-6 border border-white/25 text-white/85">
              {ml.tinymlBadge}
            </p>
            <h2 className="font-semibold tracking-[-0.025em] leading-[1.05] text-[40px] sm:text-[52px] md:text-[64px] m-0">
              {ml.tinymlTitle}
            </h2>
            <p className="text-[19px] md:text-[21px] leading-[1.45] text-[#A1A1A6] mt-6 mb-0 max-w-[620px]">
              {ml.tinymlSubtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <ChipDrawing />
          </div>
        </div>

        <ul className="list-none m-0 p-0 mt-16 grid md:grid-cols-3 gap-x-10 gap-y-8 border-t border-white/15 pt-10">
          {ml.tinymlPoints.map((p) => (
            <li key={p.title}>
              <h3 className="text-[21px] font-semibold leading-tight m-0 mb-2">{p.title}</h3>
              <p className="text-[17px] leading-[1.5] text-[#A1A1A6] m-0">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-[15px] leading-[1.5] text-white/55 mt-10 mb-0">{ml.tinymlBoards}</p>
        <p className="text-[17px] leading-[1.5] text-[#A1A1A6] mt-6 mb-0">
          {ml.tinymlContactText}{' '}
          <a
            href="https://wa.me/33766450771?text=Bonjour%20Davy%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20formation%20TinyML."
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-semibold underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {ml.tinymlContactCta}
          </a>
        </p>

        {/* Inscription */}
        <div className="mt-14 rounded-[18px] p-8 md:p-12" style={{ backgroundColor: '#1D1D1F' }}>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h3 className="text-[28px] md:text-[32px] font-semibold tracking-[-0.015em] leading-[1.15] m-0">{ml.tinymlFormTitle}</h3>
              <p className="text-[17px] leading-[1.5] text-[#A1A1A6] mt-3 mb-0">{ml.tinymlFormText}</p>
            </div>
            <form onSubmit={onSubmit} noValidate className="lg:col-span-7">
              <label htmlFor="tinyml-email" className="block text-[14px] text-white/70 mb-2">
                {ml.tinymlEmailLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  ref={inputRef}
                  id="tinyml-email"
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status === 'invalid' || status === 'error') setStatus('idle')
                  }}
                  placeholder={ml.tinymlEmailPlaceholder}
                  aria-invalid={status === 'invalid'}
                  aria-describedby="tinyml-status tinyml-consent"
                  className="flex-1 min-w-0 rounded-full px-5 py-3 text-[17px] bg-black text-white placeholder:text-white/35 border border-white/25 focus:border-white outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-[invalid=true]:border-[#FF6961]"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="rounded-full px-7 py-3 text-[17px] font-normal text-white bg-[#4b0082] hover:bg-[#5c1a99] disabled:opacity-60 border-0 cursor-pointer transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap"
                >
                  {status === 'sending' ? ml.tinymlSending : ml.tinymlSubmit}
                </button>
              </div>
              {/* Champ piège : caché aux humains et aux lecteurs d'écran */}
              <div aria-hidden="true" className="absolute -left-[10000px] w-px h-px overflow-hidden">
                <label htmlFor="tinyml-website">Website</label>
                <input
                  id="tinyml-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <p
                id="tinyml-status"
                role="status"
                aria-live="polite"
                className={`text-[15px] leading-[1.5] mt-4 mb-0 min-h-[1.5em] ${status === 'success' ? 'text-white' : 'text-[#FF6961]'}`}
              >
                {message}
              </p>
              <p id="tinyml-consent" className="text-[13px] leading-[1.5] text-white/50 mt-2 mb-0">
                {ml.tinymlConsent}{' '}
                <Link href="/politique-confidentialite" className="text-white/75 underline underline-offset-2 hover:text-white">
                  {ml.tinymlPrivacy}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
