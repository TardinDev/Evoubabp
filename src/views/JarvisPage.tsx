import { FaMicrophone, FaCogs, FaSearch, FaLock } from "react-icons/fa";
import type { IconType } from "react-icons";
import {
  ACCENT, INK, PAPER, ContactFormation, Echange, EnTeteFormation, ProjetsFormation, Puces,
  tailleTitreSection, titreSection,
} from "../components/formation/vitrine";
import type { ProjetFormation } from "../components/formation/vitrine";

// Quatre missions que l'on apprend à l'assistant pendant la formation.
const missions: ProjetFormation[] = [
  {
    title: "Le brief du matin",
    demande: "Jarvis, qu'est-ce qui m'attend aujourd'hui ?",
    resume: "En une minute et sans ouvrir une seule application, vous savez ce qui vous attend.",
    points: [
      "Il lit votre agenda du jour",
      "Il repère les emails qui demandent une réponse",
      "Il vous fait le point à voix haute, du plus urgent au moins urgent",
    ],
    apprend: "donner à l'assistant un accès à votre agenda et à vos emails, et lui faire résumer plusieurs sources en une seule réponse.",
  },
  {
    title: "Le rangement automatique",
    demande: "Range mon dossier Téléchargements.",
    resume: "Le dossier où tout s'entasse depuis des mois est trié en quelques secondes, selon vos règles.",
    points: [
      "Il classe les fichiers par type : factures, photos, installateurs",
      "Il renomme les factures avec la date et le nom du fournisseur",
      "Il vous montre la liste et attend votre accord avant de supprimer",
    ],
    apprend: "lui faire manipuler vos fichiers, et fixer ce qu'il peut faire seul et ce qu'il doit vous demander.",
  },
  {
    title: "Le lecteur de documents",
    demande: "Résume-moi ce contrat et dis-moi ce qui doit m'inquiéter.",
    resume: "Quarante pages que vous n'aviez pas le temps de lire deviennent une réponse d'une minute, avec les numéros de page.",
    points: [
      "Il lit le PDF en entier, sur votre machine",
      "Il résume l'essentiel à l'oral",
      "Il cite la page de chaque point pour que vous puissiez vérifier",
    ],
    apprend: "lui faire lire vos documents sans les envoyer en ligne, et obtenir des réponses que l'on peut vérifier.",
  },
  {
    title: "Le compte rendu de réunion",
    demande: "Fais le compte rendu de la réunion et prépare l'email pour l'équipe.",
    resume: "Vous sortez de réunion avec le compte rendu déjà rédigé, sans avoir pris une note.",
    points: [
      "Il transcrit l'enregistrement de la réunion",
      "Il en tire les décisions et la liste de qui fait quoi",
      "Il prépare l'email, que vous relisez avant l'envoi",
    ],
    apprend: "enchaîner plusieurs actions dans une seule demande : écouter, résumer, rédiger.",
  },
];

interface Capacite {
  Icon: IconType;
  title: string;
  description: string;
  exemples: string[];
}

const capacites: Capacite[] = [
  {
    Icon: FaMicrophone,
    title: "Il vous écoute et vous répond",
    description: "Vous parlez, il comprend et répond à voix haute. Pas besoin de clavier pour lui confier une tâche.",
    exemples: [
      "Donner un ordre à la voix",
      "Recevoir la réponse à l'oral",
      "Enchaîner plusieurs demandes dans la même conversation",
    ],
  },
  {
    Icon: FaCogs,
    title: "Il agit sur votre ordinateur",
    description: "Les gestes répétitifs de la journée, il les fait à votre place, sur demande.",
    exemples: [
      "Ouvrir vos applications",
      "Ranger et renommer vos fichiers",
      "Envoyer un email, gérer votre agenda",
    ],
  },
  {
    Icon: FaSearch,
    title: "Il cherche et résume",
    description: "Il lit pour vous et vous rend l'essentiel, sous la forme qui vous arrange.",
    exemples: [
      "Recherche sur le web",
      "Lecture de documents et de PDF",
      "Résumés et comptes rendus",
    ],
  },
  {
    Icon: FaLock,
    title: "Il reste chez vous",
    description: "L'assistant tourne sur votre machine. Vos fichiers et vos conversations ne sont pas envoyés à des tiers.",
    exemples: [
      "Fonctionne en local",
      "Vos données restent sur votre disque",
      "Vous décidez de ce qu'il a le droit de faire",
    ],
  },
];

const etapes = [
  {
    title: "Installation sur votre machine",
    text: "On installe ensemble tout ce qu'il faut sur votre PC ou votre Mac, et on vérifie que l'assistant démarre.",
  },
  {
    title: "La voix",
    text: "On branche le micro et la synthèse vocale : vous lui parlez, il vous répond.",
  },
  {
    title: "Les premières automatisations",
    text: "On lui apprend vos tâches courantes : ouvrir vos applications, puis les missions « brief du matin » et « rangement automatique ».",
  },
  {
    title: "Recherche et résumés",
    text: "On lui donne accès au web et à vos documents : missions « lecteur de documents » et « compte rendu de réunion ».",
  },
  {
    title: "Votre Jarvis, à votre façon",
    text: "On l'ajuste à votre quotidien : vos commandes, vos habitudes, ce qu'il peut faire seul et ce qu'il doit vous demander.",
  },
];

const prerequis = [
  "Un PC ou un Mac",
  "Un micro (celui de l'ordinateur suffit)",
  "Une connexion internet pour l'installation",
];

const inclus = [
  "Formation dispensée personnellement par Davy Tardin",
  "En visio ou en présentiel à Paris",
  "Vous repartez avec l'assistant installé et fonctionnel",
  "Tarif sur devis selon vos besoins",
];

export default function JarvisPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: PAPER, color: INK }}>
      <EnTeteFormation
        surtitre="Formation sur devis, en visio ou à Paris"
        titre="Avoir son propre Jarvis sur son PC ou son Mac"
        texte="Un assistant qui vous répond à la voix, agit sur votre ordinateur, cherche et résume pour vous. Il tourne sur votre machine : vos données n'en sortent pas."
        faits={["4 missions construites ensemble", "Installé sur votre ordinateur", "Aucune expérience du code requise"]}
      >
        <Echange
          legende="Exemple d'échange, une fois la mission « rangement automatique » installée."
          repliques={[
            { qui: "Vous", texte: "« Jarvis, range mon dossier Téléchargements. »" },
            {
              qui: "Jarvis",
              actions: ["42 fichiers classés par type", "3 factures renommées et déplacées dans Comptabilité", "11 installateurs en attente de votre accord"],
              texte: "« C'est rangé. Il reste onze installateurs : je les supprime ? »",
            },
          ]}
        />
      </EnTeteFormation>

      <main>
        {/* Missions */}
        <section className="py-16 md:py-24 px-6 md:px-10">
          <div className="max-w-6xl mx-auto">
            <h2 className={titreSection} style={tailleTitreSection}>Quatre missions que vous lui apprenez</h2>
            <p className="text-base md:text-lg leading-relaxed text-black/65 max-w-2xl mb-12">
              On ne s&apos;arrête pas à l&apos;installation. Pendant la formation, vous lui apprenez quatre tâches
              que vous faites aujourd&apos;hui à la main, et vous repartez en sachant lui en apprendre d&apos;autres.
            </p>
            <ProjetsFormation projets={missions} libelleDemande="Vous dites" libellePoints="Il fait" />
          </div>
        </section>

        {/* Capacités */}
        <section className="py-16 md:py-24 px-6 md:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={titreSection} style={tailleTitreSection}>Ce que votre Jarvis sait faire</h2>
            <p className="text-base md:text-lg leading-relaxed text-black/65 max-w-2xl mb-12">
              Quatre capacités, mises en place une par une. Les missions les combinent.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/15">
              {capacites.map(({ Icon, title, description, exemples }) => (
                <article key={title} className="border-r border-b border-black/15 p-6 md:p-7">
                  <Icon aria-hidden="true" className="text-xl mb-5" style={{ color: ACCENT }} />
                  <h3 className="font-bold text-lg leading-tight m-0 mb-3">{title}</h3>
                  <p className="text-sm leading-relaxed text-black/70 m-0 mb-5">{description}</p>
                  <Puces items={exemples} className="text-sm" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Déroulé */}
        <section className="py-16 md:py-24 px-6 md:px-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
            <div>
              <h2 className={titreSection} style={tailleTitreSection}>Le déroulé</h2>
              <p className="text-base md:text-lg leading-relaxed text-black/65 m-0">
                On construit l&apos;assistant sur votre propre ordinateur, étape par étape.
                À la fin, il est installé et vous savez le faire évoluer.
              </p>
            </div>

            <ol className="list-none m-0 p-0 border-t border-black/15">
              {etapes.map((etape, i) => (
                <li key={etape.title} className="border-b border-black/15 py-6 grid sm:grid-cols-[7rem_1fr] gap-2 sm:gap-6">
                  <span className="text-[13px] pt-1" style={{ color: ACCENT }}>Étape {i + 1}</span>
                  <div>
                    <h3 className="font-bold text-lg leading-tight m-0 mb-1.5">{etape.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed text-black/70 m-0">{etape.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Prérequis + format */}
        <section className="pb-16 md:pb-24 px-6 md:px-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
            {[
              { label: "Ce qu'il vous faut", items: prerequis },
              { label: "Le format", items: inclus },
            ].map(({ label, items }) => (
              <div key={label} className="bg-white border border-black/10 p-7 md:p-9">
                <h2 className="text-lg font-bold m-0 mb-5">{label}</h2>
                <Puces items={items} />
              </div>
            ))}
          </div>
        </section>

        <ContactFormation
          formation="Jarvis"
          texte="Écrivez-moi : on fixe ensemble la date, le format et le tarif. Réponse sous 24h."
        />
      </main>
    </div>
  );
}
