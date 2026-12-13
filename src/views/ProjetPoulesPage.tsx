import Image from 'next/image'
import Link from 'next/link'
import { PHOTO_CREDITS, PROJET_POULES_PATHS, projetPoules } from '@/data/projetPoules'

type Lang = 'fr' | 'en'

const EMAIL = 'tardindavy@gmail.com'
const IMG = '/images/projets/poules'

// Couleurs d'état : les mêmes partout (cadres de détection, tableau des fientes, alerte).
const STATUS = {
  ok: '#1f9d55',
  watch: '#c27c0e',
  alert: '#d93a3a',
} as const

const TONE_COLOR = { normal: STATUS.ok, watch: STATUS.watch, alert: STATUS.alert } as const

const INDIGO = '#4b0082'
const INK = '#1b1530'
const STRAW = '#f3ecd6'

const wrap = 'mx-auto w-full max-w-[1120px] px-5 sm:px-8'
const h2 = 'text-[28px] sm:text-[36px] font-bold leading-[1.15] tracking-[-0.015em] m-0'
const lead = 'text-[17px] sm:text-[19px] leading-[1.6] text-[#4a4458] m-0 max-w-[62ch]'
const body = 'text-[16px] leading-[1.65] text-[#4a4458] m-0'

export default function ProjetPoulesPage({ lang }: { lang: Lang }) {
  const c = projetPoules[lang]
  const home = lang === 'fr' ? '/' : '/en'
  const otherLang = lang === 'fr' ? 'en' : 'fr'
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(c.cta.mailSubject)}`

  return (
    <div className="bg-white" style={{ color: INK }} lang={lang}>
      {/* Barre du haut */}
      <header className="border-b border-[#ece8f2]">
        <div className={`${wrap} flex items-center justify-between h-16`}>
          <Link href={home} className="flex items-center gap-2.5 font-bold text-[17px] no-underline" style={{ color: INDIGO }}>
            <Image src="/evoubap-logos/evoubap-icon.svg" alt="" width={28} height={28} />
            Evoubap
          </Link>
          <nav className="flex items-center gap-5 text-[15px]">
            <Link href={PROJET_POULES_PATHS[otherLang]} hrefLang={otherLang} className="text-[#4a4458] hover:underline">
              {lang === 'fr' ? 'English' : 'Français'}
            </Link>
            <a href={mailto} className="font-semibold px-4 py-2 rounded-full text-white" style={{ backgroundColor: INDIGO }}>
              {lang === 'fr' ? 'Me contacter' : 'Contact me'}
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Fil d'Ariane */}
        <nav aria-label={lang === 'fr' ? "Fil d'Ariane" : 'Breadcrumb'} className={`${wrap} pt-6 text-[14px] text-[#6b6580]`}>
          <Link href={home} className="hover:underline">{c.breadcrumb.home}</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{c.breadcrumb.current}</span>
        </nav>

        {/* En-tête */}
        <section className={`${wrap} pt-8 sm:pt-12 pb-10`}>
          <p className="inline-flex items-center gap-2 text-[14px] font-semibold m-0 mb-5" style={{ color: STATUS.ok }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS.ok }} aria-hidden="true" />
            {c.hero.status}
          </p>
          <h1 className="text-[36px] sm:text-[52px] lg:text-[60px] font-bold leading-[1.05] tracking-[-0.025em] m-0 max-w-[18ch]">
            {c.hero.title}
          </h1>
          <p className={`${lead} mt-6`}>{c.hero.lead}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href={mailto} className="px-6 py-3.5 rounded-full font-semibold text-white text-[16px]" style={{ backgroundColor: INDIGO }}>
              {c.hero.ctaPrimary}
            </a>
            <a href="#methode" className="px-6 py-3.5 rounded-full font-semibold text-[16px] border-2" style={{ borderColor: INDIGO, color: INDIGO }}>
              {c.hero.ctaSecondary}
            </a>
          </div>
        </section>

        {/* Image de détection : l'élément fort de la page */}
        <section className={`${wrap} pb-16 sm:pb-24`}>
          <figure className="m-0">
            <div className="relative overflow-hidden rounded-[6px] bg-[#2a2238]" style={{ aspectRatio: '1600 / 1067' }}>
              <Image
                src={`${IMG}/detection-poules.webp`}
                alt={c.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1120px) 100vw, 1120px"
                className="object-cover"
              />
              {c.detections.map((d, i) => {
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
                      border: `3px solid ${color}`,
                      animationDelay: `${0.4 + i * 0.35}s`,
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute left-[-3px] top-0 -translate-y-full px-2 py-0.5 text-[11px] sm:text-[13px] font-semibold text-white whitespace-nowrap"
                      style={{ backgroundColor: color }}
                    >
                      {d.label}
                    </span>
                  </div>
                )
              })}
            </div>
            <figcaption className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 mt-4 text-[14px] text-[#6b6580]">
              <span className="flex gap-5 shrink-0">
                <Legend color={STATUS.ok} label={c.hero.legendOk} />
                <Legend color={STATUS.watch} label={c.hero.legendWatch} />
              </span>
              <span className="max-w-[70ch]">{c.hero.caption}</span>
            </figcaption>
          </figure>
        </section>

        {/* Le problème */}
        <section className="py-16 sm:py-24" style={{ backgroundColor: STRAW }}>
          <div className={`${wrap} grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-16 items-start`}>
            <div>
              <h2 className={h2}>{c.problem.title}</h2>
              <div className="mt-6 space-y-5">
                {c.problem.paragraphs.map((p) => (
                  <p key={p} className={body}>{p}</p>
                ))}
              </div>
              <div className="mt-8 pl-5 border-l-4" style={{ borderColor: INDIGO }}>
                <p className="text-[15px] font-bold m-0 mb-1" style={{ color: INDIGO }}>{c.problem.goalTitle}</p>
                <p className="text-[17px] leading-[1.55] m-0">{c.problem.goal}</p>
              </div>
            </div>
            <div className="relative w-full overflow-hidden rounded-[6px]" style={{ aspectRatio: '3 / 4' }}>
              <Image src={`${IMG}/poulailler-cages.webp`} alt={c.problem.imageAlt} fill sizes="(max-width: 768px) 100vw, 460px" className="object-cover" />
            </div>
          </div>
        </section>

        {/* Ce que l'IA observe */}
        <section className="py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={h2}>{c.signals.title}</h2>
            <p className={`${lead} mt-4`}>{c.signals.intro}</p>
            <div className="grid md:grid-cols-3 gap-10 md:gap-8 mt-12">
              {c.signals.items.map((s) => (
                <article key={s.title}>
                  <div className="relative w-full overflow-hidden rounded-[6px] bg-[#f6f4fa]" style={{ aspectRatio: '4 / 3' }}>
                    {s.image ? (
                      <Image src={s.image} alt={s.imageAlt ?? ''} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
                    ) : (
                      <ActivityChart lang={lang} />
                    )}
                  </div>
                  <h3 className="text-[21px] font-bold mt-5 mb-2">{s.title}</h3>
                  <p className={body}>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lire les fientes */}
        <section className="py-16 sm:py-24 border-t border-[#ece8f2]">
          <div className={wrap}>
            <h2 className={h2}>{c.droppings.title}</h2>
            <p className={`${lead} mt-4`}>{c.droppings.intro}</p>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b-2" style={{ borderColor: INK }}>
                    <th scope="col" className="py-3 pr-6 font-bold w-[30%]">{c.droppings.colAspect}</th>
                    <th scope="col" className="py-3 pr-6 font-bold">{c.droppings.colMeaning}</th>
                    <th scope="col" className="py-3 font-bold w-[22%]">{c.droppings.colAction}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.droppings.rows.map((r) => (
                    <tr key={r.aspect} className="border-b border-[#ece8f2] align-top">
                      <td className="py-4 pr-6 font-semibold">{r.aspect}</td>
                      <td className="py-4 pr-6 text-[#4a4458] leading-[1.55]">{r.meaning}</td>
                      <td className="py-4">
                        <span className="inline-flex items-start gap-2 font-semibold" style={{ color: TONE_COLOR[r.tone as keyof typeof TONE_COLOR] }}>
                          <span className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: TONE_COLOR[r.tone as keyof typeof TONE_COLOR] }} aria-hidden="true" />
                          {r.action}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[14px] text-[#6b6580] mt-5 m-0 max-w-[70ch]">{c.droppings.note}</p>
          </div>
        </section>

        {/* La méthode */}
        <section id="methode" className="py-16 sm:py-24 scroll-mt-4" style={{ backgroundColor: '#f7f5fb' }}>
          <div className={wrap}>
            <h2 className={h2}>{c.process.title}</h2>
            <p className={`${lead} mt-4`}>{c.process.intro}</p>
            <ol className="list-none m-0 p-0 mt-12">
              {c.process.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[48px_1fr] sm:grid-cols-[72px_1fr] gap-4 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <span
                      className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full text-white font-bold text-[18px]"
                      style={{ backgroundColor: INDIGO }}
                    >
                      {i + 1}
                    </span>
                    {i < c.process.steps.length - 1 && <span className="w-[2px] flex-1 my-2" style={{ backgroundColor: '#d7cde6' }} aria-hidden="true" />}
                  </div>
                  <div className="pb-10 sm:pb-12 pt-1.5">
                    <h3 className="text-[20px] sm:text-[23px] font-bold m-0 leading-tight">{step.title}</h3>
                    <p className={`${body} mt-3 max-w-[68ch]`}>{step.text}</p>
                    <p className="mt-4 m-0 text-[15px]">
                      <span className="font-semibold" style={{ color: INDIGO }}>{lang === 'fr' ? 'Résultat : ' : 'Output: '}</span>
                      {step.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Architecture */}
        <section className="py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={h2}>{c.architecture.title}</h2>
            <div className="grid lg:grid-cols-[1fr_340px] gap-12 mt-12 items-start">
              <ol className="list-none m-0 p-0 grid sm:grid-cols-2 gap-x-6 gap-y-8">
                {c.architecture.nodes.map((n, i) => (
                  <li key={n.title} className="border-t-[3px] pt-4" style={{ borderColor: i === 3 ? STATUS.watch : INDIGO }}>
                    <p className="text-[14px] font-semibold m-0 mb-1 text-[#6b6580]">
                      {lang === 'fr' ? `Étape ${i + 1} sur 4` : `Step ${i + 1} of 4`}
                    </p>
                    <h3 className="text-[19px] font-bold m-0 mb-1.5">{n.title}</h3>
                    <p className={body}>{n.text}</p>
                  </li>
                ))}
                <li className="sm:col-span-2 pt-2">
                  <p className="text-[15px] font-bold m-0 mb-3">{c.architecture.stackTitle}</p>
                  <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                    {c.architecture.stack.map((t) => (
                      <li key={t} className="px-3 py-1.5 rounded-full text-[14px] border border-[#d7cde6]">{t}</li>
                    ))}
                  </ul>
                </li>
              </ol>

              {/* Maquette d'alerte sur téléphone */}
              <figure className="m-0">
                <div className="rounded-[28px] p-3 mx-auto max-w-[340px]" style={{ backgroundColor: INK }}>
                  <div className="rounded-[20px] bg-[#f2f0f6] p-4 pt-6 min-h-[300px]">
                    <div className="rounded-[14px] bg-white p-4 shadow-[0_1px_2px_rgba(27,21,48,0.12)]">
                      <div className="flex items-center justify-between text-[12px] text-[#6b6580]">
                        <span className="flex items-center gap-1.5 font-semibold">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS.watch }} aria-hidden="true" />
                          {c.architecture.alert.app}
                        </span>
                        <span>{c.architecture.alert.time}</span>
                      </div>
                      <div className="relative mt-3 overflow-hidden rounded-[8px]" style={{ aspectRatio: '16 / 9' }}>
                        <Image src={`${IMG}/detection-poules.webp`} alt="" fill sizes="300px" className="object-cover" style={{ objectPosition: '90% 20%' }} />
                        <div className="absolute" style={{ left: '38%', top: '6%', width: '58%', height: '80%', border: `2px solid ${STATUS.watch}` }} aria-hidden="true" />
                      </div>
                      <p className="text-[15px] font-bold m-0 mt-3 leading-snug">{c.architecture.alert.title}</p>
                      <p className="text-[14px] text-[#4a4458] m-0 mt-1 leading-snug">{c.architecture.alert.body}</p>
                      <p className="text-[14px] font-semibold m-0 mt-3" style={{ color: INDIGO }}>{c.architecture.alert.action}</p>
                    </div>
                  </div>
                </div>
                <figcaption className="text-[13px] text-[#6b6580] text-center mt-3">{c.architecture.alertCaption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Limites */}
        <section className="py-14 sm:py-20" style={{ backgroundColor: STRAW }}>
          <div className={`${wrap} grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16`}>
            <h2 className={h2}>{c.limits.title}</h2>
            <ul className="list-none m-0 p-0 space-y-4">
              {c.limits.items.map((item) => (
                <li key={item} className="text-[17px] leading-[1.55] pl-5 border-l-[3px]" style={{ borderColor: INK }}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Autres domaines */}
        <section className="py-16 sm:py-24">
          <div className={wrap}>
            <div className="relative w-full overflow-hidden rounded-[6px] mb-12" style={{ aspectRatio: '1600 / 720' }}>
              <Image src={`${IMG}/elevage-pondeuses.webp`} alt={lang === 'fr' ? 'Poules dans un élevage grillagé' : 'Hens in a wire-fenced farm pen'} fill sizes="(max-width: 1120px) 100vw, 1120px" className="object-cover" />
            </div>
            <h2 className={h2}>{c.domains.title}</h2>
            <p className={`${lead} mt-4`}>{c.domains.intro}</p>
            <ul className="list-none m-0 p-0 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 mt-12">
              {c.domains.items.map((d) => (
                <li key={d.title} className="border-t border-[#d7cde6] pt-4">
                  <h3 className="text-[19px] font-bold m-0 mb-2">{d.title}</h3>
                  <p className={body}>{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="pb-16 sm:pb-24">
          <div className={wrap}>
            <div className="rounded-[10px] px-6 py-12 sm:px-14 sm:py-16 text-white" style={{ backgroundColor: INDIGO }}>
              <h2 className="text-[28px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.015em] m-0 max-w-[22ch]">{c.cta.title}</h2>
              <p className="text-[17px] sm:text-[19px] leading-[1.6] text-white/85 m-0 mt-5 max-w-[60ch]">{c.cta.text}</p>
              <div className="flex flex-wrap gap-3 mt-9">
                <a href={mailto} className="px-6 py-3.5 rounded-full font-semibold text-[16px] bg-white" style={{ color: INDIGO }}>
                  {c.cta.primary}
                </a>
                <Link href={`${home}#contact`} className="px-6 py-3.5 rounded-full font-semibold text-[16px] border-2 border-white/70 text-white">
                  {c.cta.secondary}
                </Link>
              </div>
              <p className="text-[15px] text-white/75 m-0 mt-8">{EMAIL}</p>
              <p className="text-[15px] text-white/75 m-0 mt-1">{c.cta.reassurance}</p>
            </div>
            <p className="mt-8 m-0 text-[16px]">
              <Link href={c.blogLink.href} className="font-semibold underline underline-offset-4" style={{ color: INDIGO }}>
                {c.blogLink.text}
              </Link>
            </p>
          </div>
        </section>
      </main>

      {/* Crédits */}
      <footer className="border-t border-[#ece8f2] py-10">
        <div className={`${wrap} text-[13px] text-[#6b6580]`}>
          <p className="font-semibold m-0 mb-2" style={{ color: INK }}>{c.credits.title}</p>
          <p className="m-0 mb-3 max-w-[80ch]">{c.credits.text}</p>
          <ul className="list-none m-0 p-0 space-y-1">
            {PHOTO_CREDITS.map((p) => (
              <li key={p.file}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{p.title}</a>
                {` ${c.credits.by} ${p.author}, `}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">CC BY-SA 4.0</a>
              </li>
            ))}
          </ul>
          <p className="m-0 mt-6">
            © {new Date().getFullYear()} Davy Tardin · <Link href={home} className="underline underline-offset-2">evoubap.com</Link>
          </p>
        </div>
      </footer>
    </div>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-3 w-4" style={{ border: `2px solid ${color}` }} aria-hidden="true" />
      {label}
    </span>
  )
}

/** Illustration du suivi d'activité : deux poules observées pendant 2 heures. */
function ActivityChart({ lang }: { lang: Lang }) {
  // Segments [début, fin] en minutes où la poule reste immobile.
  const hens = [
    { label: lang === 'fr' ? 'Poule A, normale' : 'Hen A, normal', still: [[8, 14], [30, 34], [52, 61], [80, 86], [101, 108]] },
    { label: lang === 'fr' ? 'Poule B, à surveiller' : 'Hen B, to watch', still: [[12, 18], [34, 104]] },
  ]
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-6 px-5" role="img"
      aria-label={lang === 'fr'
        ? "Graphique : sur deux heures, la poule A s'arrête souvent mais brièvement, la poule B reste immobile 70 minutes d'affilée."
        : 'Chart: over two hours, hen A stops often but briefly, hen B stays still for 70 minutes in a row.'}>
      {hens.map((h) => (
        <div key={h.label}>
          <p className="text-[13px] font-semibold m-0 mb-1.5" style={{ color: INK }}>{h.label}</p>
          <div className="relative h-5 rounded-[3px] bg-[#dfe9df]">
            {h.still.map(([a, b]) => (
              <span key={a} className="absolute top-0 h-full rounded-[2px]" style={{ left: `${(a / 120) * 100}%`, width: `${((b - a) / 120) * 100}%`, backgroundColor: b - a > 30 ? STATUS.watch : '#9fb7a2' }} />
            ))}
          </div>
        </div>
      ))}
      <div className="flex justify-between text-[12px] text-[#6b6580] -mt-3">
        <span>0 h</span><span>1 h</span><span>2 h</span>
      </div>
      <p className="text-[12px] text-[#6b6580] m-0 -mt-3 flex items-center gap-4">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[2px] bg-[#dfe9df]" />{lang === 'fr' ? 'en mouvement' : 'moving'}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-4 rounded-[2px] bg-[#9fb7a2]" />{lang === 'fr' ? 'immobile' : 'still'}</span>
      </p>
    </div>
  )
}
