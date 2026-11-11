import Link from "next/link";
import {
  AP, body2, btnPrimary, btnSecondary, containerWide, h3, lead, link, section, small, focusRing,
} from "../components/MachineLearning/appleStyle";
import { Contact, Etapes, Liste, ancreEtape } from "../components/MachineLearning/blocs";
import ProjetApercu from "../components/MachineLearning/ProjetApercu";
import ProjetCarte from "../components/MachineLearning/ProjetCarte";
import SommaireEtapes from "../components/MachineLearning/SommaireEtapes";
import { FORMATION_ML, cheminProjet, niveaux, projets } from "../data/ml";
import type { Projet } from "../data/ml";

export default function MachineLearningProjetPage({ projet }: { projet: Projet }) {
  const index = projets.findIndex((p) => p.slug === projet.slug);
  const precedent = projets[index - 1];
  const suivant = projets[index + 1];
  const sommaire = projet.etapes.map((e, i) => ({ ancre: ancreEtape(i), title: e.title }));

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: AP.font, color: AP.text }}>
      {/* Barre du haut */}
      <div className="border-b border-black/10 bg-white/90 backdrop-blur sticky top-0 z-20">
        <nav aria-label="Navigation entre les projets" className={`${containerWide} flex items-center justify-between gap-6 h-12 text-[14px]`}>
          <Link href={`${FORMATION_ML}#projets`} className={link}>
            Les six projets
          </Link>
          <div className="flex items-center gap-5">
            {precedent && (
              <Link href={cheminProjet(precedent)} className={`hidden sm:inline no-underline text-[#1D1D1F]/80 hover:text-[#1D1D1F] ${focusRing}`}>
                Précédent
              </Link>
            )}
            <span className="tabular-nums" style={{ color: AP.text2 }}>
              Projet {projet.numero} sur {projets.length}
            </span>
            {suivant && (
              <Link href={cheminProjet(suivant)} className={`no-underline text-[#1D1D1F]/80 hover:text-[#1D1D1F] ${focusRing}`}>
                Suivant
              </Link>
            )}
          </div>
        </nav>
      </div>

      <main>
        {/* En-tête : la promesse à gauche, le résultat à droite */}
        <header className="py-16 md:py-24" style={{ backgroundColor: AP.gray }}>
          <div className={`${containerWide} grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center`}>
            <div>
              <p className="text-[17px] font-semibold m-0 mb-4" style={{ color: AP.accent }}>
                Projet {projet.numero}, niveau {projet.niveau} : {niveaux[projet.niveau].titre.toLowerCase()}
              </p>
              <h1 className="font-semibold tracking-[-0.025em] leading-[1.05] text-[40px] sm:text-[52px] md:text-[60px] m-0">
                {projet.title}
              </h1>
              <p className={`${lead} mt-6 max-w-[600px]`}>{projet.situation}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href={projet.sansCode ? "#sans-code" : `#${ancreEtape(0)}`} className={btnPrimary}>
                  Commencer le projet
                </a>
                <Link href={`${FORMATION_ML}#atelier`} className={btnSecondary}>
                  Préparer Google Colab
                </Link>
              </div>
            </div>
            <div>
              <p className={`${small} mb-3`}>Ce que vous obtenez à la fin</p>
              <ProjetApercu slug={projet.slug} className="!p-7 !h-auto min-h-[220px] shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]" />
              <p className={`${body2} mt-5 text-[15px]`}>{projet.resultat}</p>
            </div>
          </div>
        </header>

        {/* Fiche */}
        <section className="py-16 md:py-20 bg-white">
          <div className={`${containerWide} grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16`}>
            <dl className="m-0 grid gap-7 content-start">
              {[
                { dt: "Famille", dd: projet.famille },
                { dt: "Durée", dd: projet.duree },
                { dt: "Les données", dd: projet.donnees },
              ].map(({ dt, dd }) => (
                <div key={dt} className="border-t border-black/10 pt-5">
                  <dt className={small}>{dt}</dt>
                  <dd className="m-0 mt-1 text-[19px] font-semibold leading-snug">{dd}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h2 className={`${h3} mb-6`}>Ce que vous saurez faire</h2>
              <Liste items={projet.apprend} />
            </div>
          </div>
        </section>

        {/* Sans code */}
        {projet.sansCode && (
          <section id="sans-code" className="pb-16 md:pb-20 bg-white scroll-mt-16">
            <div className={containerWide}>
              <div className="rounded-[18px] p-8 md:p-12" style={{ backgroundColor: AP.gray }}>
                <h2 className={h3}>{projet.sansCode.title}</h2>
                <p className={`${body2} mt-3 mb-7 max-w-[640px]`}>{projet.sansCode.intro}</p>
                <ol className="m-0 p-0 list-none space-y-4">
                  {projet.sansCode.etapes.map((e, i) => (
                    <li key={e} className="flex gap-4 text-[17px] leading-[1.5]">
                      <span className="shrink-0 font-semibold tabular-nums w-5" style={{ color: AP.accent }}>{i + 1}</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* Étapes */}
        <section className={section} style={{ backgroundColor: AP.gray }}>
          <div className={containerWide}>
            <h2 className={`${h3} mb-2`}>
              {projet.sansCode ? "La version avec Python, étape par étape." : "Étape par étape."}
            </h2>
            <p className={`${body2} mb-10`}>Un bloc de code par étape, à lancer dans l&apos;ordre dans Google Colab.</p>
            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)] gap-10">
              <SommaireEtapes etapes={sommaire} />
              <Etapes etapes={projet.etapes} fond={AP.white} />
            </div>
          </div>
        </section>

        {/* Résultat, pièges, suite */}
        <section className={`${section} bg-white`}>
          <div className={`${containerWide} grid lg:grid-cols-3 gap-6`}>
            <div className="rounded-[18px] p-8 text-white" style={{ backgroundColor: AP.dark }}>
              <h2 className="text-[21px] font-semibold m-0 mb-3">Le résultat attendu</h2>
              <p className="text-[17px] leading-[1.5] m-0 text-white/80">{projet.resultat}</p>
            </div>
            <div className="rounded-[18px] p-8" style={{ backgroundColor: AP.gray }}>
              <h2 className="text-[21px] font-semibold m-0 mb-5">Si ça coince</h2>
              <Liste items={projet.pieges} />
            </div>
            <div className="rounded-[18px] p-8" style={{ backgroundColor: AP.gray }}>
              <h2 className="text-[21px] font-semibold m-0 mb-5">Pour aller plus loin</h2>
              <Liste items={projet.plusLoin} />
            </div>
          </div>
        </section>

        {/* Suite */}
        <section className="pb-20 md:pb-28 bg-white">
          <div className={`${containerWide} grid md:grid-cols-2 gap-6 items-stretch`}>
            <div>
              <h2 className={`${h3} mb-6`}>{suivant ? "Le projet suivant" : "Vous avez fait les six projets"}</h2>
              {suivant ? (
                <ul className="list-none m-0 p-0"><ProjetCarte projet={suivant} /></ul>
              ) : (
                <p className={body2}>
                  Il vous reste à leur donner une adresse sur internet, pour que d&apos;autres s&apos;en servent.
                </p>
              )}
            </div>
            <div className="flex flex-col">
              <h2 className={`${h3} mb-6`}>Montrez-le</h2>
              <div className="rounded-[22px] p-8 md:p-10 flex-1 flex flex-col" style={{ backgroundColor: AP.gray }}>
                <p className="m-0 text-[24px] font-semibold tracking-[-0.01em] leading-[1.15]">Mettez votre IA en ligne.</p>
                <p className={`${body2} mt-3`}>
                  Une page web gratuite où n&apos;importe qui essaie votre projet depuis son téléphone,
                  avec Gradio et Hugging Face Spaces. Environ 30 minutes.
                </p>
                <p className="m-0 mt-auto pt-8">
                  <Link href={`${FORMATION_ML}#deploiement`} className={btnSecondary}>Suivre le guide de mise en ligne</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <Contact sujet={`le projet « ${projet.title} » de la formation Machine Learning`} />
      </main>
    </div>
  );
}
