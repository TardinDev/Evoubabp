'use client'

import { HiPlus } from 'react-icons/hi'
import { useTranslation } from '../../hooks/useTranslation'

// Rendue côté serveur (pas de LazyMount) : Google et les moteurs IA lisent
// ces réponses dans le HTML initial.
export default function HomeFAQ() {
  const { t } = useTranslation()

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-[#F8F7F1] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[900px]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#4b0082]">
          {t.faq.badge}
        </p>
        <h2 id="faq-title" className="mb-4 text-2xl font-extrabold leading-tight text-[#1a1a1a] md:text-4xl">
          {t.faq.title}
        </h2>
        <p className="mb-10 max-w-[640px] text-base leading-relaxed text-black/65 md:text-lg">
          {t.faq.subtitle}
        </p>

        <div className="border-t border-black/15">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group border-b border-black/15">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-base font-semibold text-[#1a1a1a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b0082] md:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <HiPlus
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-[#4b0082] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[760px] pb-6 text-[0.98rem] leading-relaxed text-black/70">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
