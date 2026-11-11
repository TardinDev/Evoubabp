import Link from "next/link";
import type { Projet } from "@/data/ml/types";
import { cheminProjet } from "@/data/ml";
import { AP } from "./appleStyle";
import ProjetApercu from "./ProjetApercu";

// Carte du catalogue. Le niveau 2 s'affiche sur fond sombre : "sombre" inverse les couleurs.
// "surGris" : la carte est posée sur une section grise, elle passe en blanc et son aperçu en gris.
export default function ProjetCarte({ projet, sombre = false, surGris = false }: { projet: Projet; sombre?: boolean; surGris?: boolean }) {
  const fond = sombre ? "#1D1D1F" : surGris ? AP.white : AP.gray;
  const texte = sombre ? "#F5F5F7" : AP.text;
  const discret = sombre ? "#A1A1A6" : AP.text2;
  const accent = sombre ? "#D9C2EC" : AP.accent;

  return (
    <li className="flex">
      <Link
        href={cheminProjet(projet)}
        className={`group flex flex-col w-full rounded-[22px] p-4 no-underline transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${sombre ? 'focus-visible:outline-white' : 'focus-visible:outline-[#4b0082]'}`}
        style={{ backgroundColor: fond, color: texte, border: sombre ? '1px solid rgba(255,255,255,0.14)' : undefined }}
      >
        <ProjetApercu slug={projet.slug} ton={sombre ? "sombre" : "clair"} fond={surGris && !sombre ? AP.gray : undefined} />
        <div className="flex flex-col flex-1 px-3 pt-6 pb-3">
          <p className="m-0 text-[15px] font-semibold" style={{ color: accent }}>Projet {projet.numero}</p>
          <h3 className="m-0 mt-1 text-[24px] font-semibold tracking-[-0.01em] leading-[1.15]">{projet.title}</h3>
          <p className="m-0 mt-3 text-[17px] leading-[1.5]" style={{ color: discret }}>{projet.accroche}</p>
          <p className="m-0 mt-auto pt-6 flex items-center justify-between gap-4 text-[15px]">
            <span style={{ color: discret }}>{projet.duree}</span>
            <span className="font-semibold group-hover:underline underline-offset-4" style={{ color: accent }}>
              Voir le projet
            </span>
          </p>
        </div>
      </Link>
    </li>
  );
}
