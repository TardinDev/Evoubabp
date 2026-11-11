import Link from "next/link";
import type { ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";

// Blocs communs aux pages de vente des formations sur devis (Jarvis, Claude Code),
// dans le langage visuel du site : papier, encre, violet, angles droits, filets fins.

export const ACCENT = '#4b0082';
export const INK = '#0a0a0a';
export const PAPER = '#F8F7F1';

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";

export const titreSection = "font-extrabold leading-[1.1] tracking-tight mb-4";
export const tailleTitreSection = { fontSize: 'clamp(1.8rem, 3.6vw, 2.75rem)' };

/* ------------------------------------------------------------------ */
/* Échange : ce que l'on dit, ce qui est répondu, ce qui est fait       */
/* ------------------------------------------------------------------ */

export interface Replique {
  qui: string;
  texte: string;
  /** Actions effectuées avant la réponse, affichées une par ligne. */
  actions?: string[];
}

export function Echange({ repliques, legende, mono = false }: { repliques: Replique[]; legende: string; mono?: boolean }) {
  return (
    <figure className="m-0 bg-[#0a0a0a] text-[#F8F7F1] p-6 md:p-8">
      <div className="space-y-6" style={mono ? { fontFamily: MONO } : undefined}>
        {repliques.map(({ qui, texte, actions }) => (
          <div key={texte}>
            <p className="m-0 mb-1.5 text-[13px] text-white/60" style={{ fontFamily: 'inherit' }}>{qui}</p>
            {actions && (
              <ul className="list-none m-0 mb-3 p-0 space-y-1 text-[13px] text-white/60 border-l border-white/25 pl-4">
                {actions.map((a) => <li key={a}>{a}</li>)}
              </ul>
            )}
            <p className={`m-0 leading-snug ${mono ? 'text-[14px]' : 'text-lg md:text-xl font-semibold'}`}>{texte}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-7 pt-4 border-t border-white/20 text-[13px] text-white/60">{legende}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête                                                             */
/* ------------------------------------------------------------------ */

export function EnTeteFormation({
  surtitre, titre, texte, faits, children,
}: { surtitre: string; titre: string; texte: string; faits: string[]; children: ReactNode }) {
  return (
    <header className="bg-[#4b0082] text-white py-12 md:py-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/formations"
          className={`inline-block mb-10 py-2 px-4 border border-white/40 text-sm text-white no-underline transition-colors duration-300 hover:bg-white hover:text-[#4b0082] ${focusRing} focus-visible:outline-white`}
        >
          Toutes les formations
        </Link>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-sm m-0 mb-5 text-white/75">{surtitre}</p>
            <h1 className="font-extrabold leading-[1.05] tracking-tight m-0 mb-6" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.75rem)' }}>
              {titre}
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-white/85 max-w-xl m-0">{texte}</p>
            <ul className="list-none m-0 mt-8 p-0 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/85">
              {faits.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a
              href="#contact"
              className={`inline-block mt-9 px-7 py-4 bg-white text-[#4b0082] text-sm font-semibold no-underline transition-colors duration-300 hover:bg-[#0a0a0a] hover:text-white ${focusRing} focus-visible:outline-white`}
            >
              Réserver ma place
            </a>
          </div>
          {children}
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Projets                                                             */
/* ------------------------------------------------------------------ */

export interface ProjetFormation {
  title: string;
  /** La phrase dite ou tapée par l'apprenant. */
  demande: string;
  resume: string;
  points: string[];
  apprend: string;
}

export function ProjetsFormation({
  projets, libelleDemande, libellePoints,
}: { projets: ProjetFormation[]; libelleDemande: string; libellePoints: string }) {
  return (
    <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 border-t border-l border-black/15">
      {projets.map((p) => (
        <li key={p.title} className="border-r border-b border-black/15 p-7 md:p-9 flex flex-col bg-white">
          <h3 className="font-bold text-xl md:text-2xl leading-tight m-0 mb-5">{p.title}</h3>

          <p className="m-0 text-[13px] text-black/60">{libelleDemande}</p>
          <p className="m-0 mt-1 mb-6 text-lg md:text-xl font-semibold leading-snug" style={{ color: ACCENT }}>
            « {p.demande} »
          </p>

          <p className="m-0 mb-5 text-[0.95rem] leading-relaxed text-black/70">{p.resume}</p>

          <p className="m-0 mb-2 text-[13px] text-black/60">{libellePoints}</p>
          <ol className="list-none m-0 mb-6 p-0 space-y-2">
            {p.points.map((point, i) => (
              <li key={point} className="flex gap-3 text-sm text-black/80">
                <span className="shrink-0 w-4 tabular-nums font-semibold" style={{ color: ACCENT }}>{i + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>

          <p className="m-0 mt-auto pt-5 border-t border-black/15 text-sm text-black/70">
            <span className="font-semibold text-black">Ce que vous apprenez : </span>
            {p.apprend}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Listes à puces et contact                                           */
/* ------------------------------------------------------------------ */

export function Puces({ items, className = "text-base" }: { items: string[]; className?: string }) {
  return (
    <ul className="list-none m-0 p-0 space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-black/80 ${className}`}>
          <span aria-hidden="true" className="shrink-0 mt-[0.6em] inline-block w-1 h-1 rounded-full" style={{ backgroundColor: ACCENT }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContactFormation({ formation, texte }: { formation: string; texte: string }) {
  const message = encodeURIComponent(`Bonjour Davy, je suis intéressé(e) par la formation ${formation}.`);
  const sujet = encodeURIComponent(`Formation ${formation} - Demande d'information`);

  return (
    <section id="contact" className="px-6 md:px-10 pb-20 md:pb-28 scroll-mt-8">
      <div className="max-w-6xl mx-auto bg-[#0a0a0a] text-[#F8F7F1] p-8 md:p-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-extrabold leading-tight tracking-tight m-0 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
              Réserver votre place
            </h2>
            <p className="text-base leading-relaxed text-white/70 m-0">{texte}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/33766450771?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#128C4A] hover:bg-[#0e733c] text-white text-sm font-semibold no-underline whitespace-nowrap transition-colors duration-300 ${focusRing} focus-visible:outline-white`}
            >
              <FaWhatsapp aria-hidden="true" size={20} />
              Me contacter sur WhatsApp
            </a>
            <a
              href={`mailto:tardindavy@gmail.com?subject=${sujet}`}
              className={`inline-flex items-center justify-center gap-3 px-7 py-4 border border-white/40 hover:bg-white hover:text-[#0a0a0a] text-white text-sm font-semibold no-underline whitespace-nowrap transition-colors duration-300 ${focusRing} focus-visible:outline-white`}
            >
              <IoIosMail aria-hidden="true" size={20} />
              Envoyer un email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
