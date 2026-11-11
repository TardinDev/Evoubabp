'use client'

import { useEffect, useState } from "react";
import { AP, focusRing } from "./appleStyle";

// Sommaire collant des étapes d'un projet : l'étape visible à l'écran est mise en avant.
export default function SommaireEtapes({ etapes }: { etapes: { ancre: string; title: string }[] }) {
  const [active, setActive] = useState(etapes[0]?.ancre);

  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        const visible = entrees.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      // Une étape devient "en cours" quand elle traverse le tiers haut de l'écran.
      { rootMargin: "-20% 0px -65% 0px" },
    );
    etapes.forEach(({ ancre }) => {
      const element = document.getElementById(ancre);
      if (element) observateur.observe(element);
    });
    return () => observateur.disconnect();
  }, [etapes]);

  return (
    <nav aria-label="Étapes du projet" className="hidden lg:block sticky top-20 self-start">
      <ol className="list-none m-0 p-0 border-l border-black/10">
        {etapes.map(({ ancre, title }, i) => {
          const enCours = ancre === active;
          return (
            <li key={ancre}>
              <a
                href={`#${ancre}`}
                aria-current={enCours ? "step" : undefined}
                className={`block -ml-px pl-4 py-2 border-l-2 text-[14px] leading-[1.35] no-underline transition-colors ${focusRing}`}
                style={{
                  borderColor: enCours ? AP.accent : "transparent",
                  color: enCours ? AP.accent : AP.text2,
                  fontWeight: enCours ? 600 : 400,
                }}
              >
                {i + 1}. {title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
