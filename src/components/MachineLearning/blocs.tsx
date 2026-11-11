import { FaWhatsapp } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import type { Etape } from "@/data/ml/types";
import { AP, body, containerWide, h2, lead } from "./appleStyle";
import BlocCode from "./BlocCode";

export function Liste({ items }: { items: string[] }) {
  return (
    <ul className="m-0 p-0 list-none space-y-3">
      {items.map((item) => (
        <li key={item} className="text-[17px] leading-[1.5] pl-4 border-l-2" style={{ borderColor: AP.accent }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function EnTete({ titre, texte }: { titre: string; texte?: string }) {
  return (
    <div className="text-center max-w-[720px] mx-auto mb-14">
      <h2 className={h2}>{titre}</h2>
      {texte && <p className={`${lead} mt-4`}>{texte}</p>}
    </div>
  );
}

/** Identifiant d'ancre d'une étape : #etape-1, #etape-2… */
export const ancreEtape = (i: number) => `etape-${i + 1}`;

export function Etapes({ etapes, fond }: { etapes: Etape[]; fond: string }) {
  return (
    <ol className="list-none m-0 p-0 space-y-4">
      {etapes.map((etape, i) => (
        <li
          key={etape.title}
          id={ancreEtape(i)}
          className="rounded-[18px] p-6 md:p-9 scroll-mt-20"
          style={{ backgroundColor: fond }}
        >
          <p className="text-[15px] font-semibold m-0 mb-2" style={{ color: AP.accent }}>
            Étape {i + 1} sur {etapes.length}
          </p>
          <h3 className="text-[21px] md:text-[24px] font-semibold leading-tight m-0 mb-3">{etape.title}</h3>
          <p className={`${body} max-w-[680px]`} style={{ color: '#424245' }}>{etape.explication}</p>
          {etape.code && <BlocCode code={etape.code} />}
        </li>
      ))}
    </ol>
  );
}

export function Contact({ sujet }: { sujet: string }) {
  const message = encodeURIComponent(`Bonjour Davy, j'ai une question sur ${sujet}.`);
  return (
    <section className="pb-20 md:pb-28 bg-white">
      <div className={containerWide}>
        <div className="rounded-[18px] p-10 md:p-16 text-center" style={{ backgroundColor: AP.dark, color: '#F5F5F7' }}>
          <h2 className="font-semibold tracking-[-0.02em] leading-[1.1] text-[32px] md:text-[44px] m-0">Bloqué sur un projet ?</h2>
          <p className="text-[19px] leading-[1.45] text-white/70 mt-4 mb-10 max-w-[560px] mx-auto">
            Envoyez-moi votre notebook ou le message d&apos;erreur : on trouve la solution ensemble. Réponse sous 24h.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`https://wa.me/33766450771?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[17px] no-underline text-white bg-[#128C4A] hover:bg-[#0e733c] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <FaWhatsapp aria-hidden="true" size={18} />
              Me contacter sur WhatsApp
            </a>
            <a
              href="mailto:tardindavy@gmail.com?subject=Formation%20Machine%20Learning%20-%20Question"
              className="inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[17px] no-underline text-white border border-white/40 hover:bg-white hover:text-[#1D1D1F] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
