import {
  ACCENT, INK, PAPER, ContactFormation, Echange, EnTeteFormation, ProjetsFormation, Puces,
  tailleTitreSection, titreSection,
} from "../components/formation/vitrine";
import type { ProjetFormation } from "../components/formation/vitrine";

// Trois projets fil rouge au choix. L'apprenant en construit un de bout en bout.
const projets: ProjetFormation[] = [
  {
    title: "Un assistant qui répond à partir de vos documents",
    demande: "Ajoute une page où je dépose un PDF et où je pose mes questions dessus.",
    resume: "Une application où l'on dépose ses documents et où l'on obtient des réponses qui citent leur source. Le projet le plus actuel des trois : c'est ce que les entreprises demandent en ce moment.",
    points: [
      "Dépôt et lecture des documents",
      "Questions et réponses avec l'API Claude",
      "Comptes utilisateurs : chacun ne voit que ses documents",
      "Mise en ligne sur Vercel",
    ],
    apprend: "brancher une IA dans votre propre application, et pas seulement vous en servir pour coder.",
  },
  {
    title: "Un site de réservation pour un indépendant",
    demande: "Crée la page de réservation avec des créneaux de 30 minutes et un email de confirmation.",
    resume: "Le site d'un coach, d'un coiffeur ou d'un consultant : ses clients choisissent un créneau, il gère son planning depuis un espace privé.",
    points: [
      "Pages publiques et calendrier des créneaux",
      "Espace privé avec authentification",
      "Base de données des réservations",
      "Mise en ligne sur Vercel",
    ],
    apprend: "construire une application complète, de la base de données à l'interface, et la vendre à un vrai client.",
  },
  {
    title: "Un site que ChatGPT cite",
    demande: "Ajoute les données structurées et une FAQ qui répond directement aux questions des clients.",
    resume: "Le site vitrine d'une activité réelle, la vôtre si vous en avez une, construit pour ressortir dans les réponses de ChatGPT, Perplexity et Gemini autant que dans Google.",
    points: [
      "Pages rapides, mesurées avec les Core Web Vitals",
      "Données structurées Schema.org et JSON-LD",
      "Contenu rédigé pour être cité par les IA",
      "Audit d'accessibilité et mise en ligne",
    ],
    apprend: "le GEO en conditions réelles : vous vérifiez vous-même si les IA citent votre site.",
  },
  {
    title: "Votre propre idée",
    demande: "Voilà ce que je veux construire. Par quoi on commence ?",
    resume: "Vous avez déjà un projet en tête ou un site à refaire : on le prend comme fil rouge et on adapte les six étapes.",
    points: [
      "On cadre le projet ensemble avant la première séance",
      "On le découpe en six étapes",
      "Vous repartez avec votre projet en ligne",
    ],
    apprend: "la même méthode, appliquée à un projet qui vous sert vraiment.",
  },
];

const etapes = [
  {
    title: "Installation & prise en main de Claude Code",
    why: "Avant de courir, il faut savoir marcher. On installe l'outil, on comprend comment il fonctionne et on lance notre premier projet ensemble.",
    points: [
      "Installer Claude Code (npm, cl\u00e9 API Anthropic)",
      "Lancer Claude dans un projet existant",
      "Comprendre le fonctionnement : votre demande, les outils, l\u2019action",
      "Premiers \u00e9changes : poser une question, demander une modification",
    ],
    projet: "On initialise le projet que vous avez choisi et on \u00e9crit ensemble la premi\u00e8re page.",
  },
  {
    title: "Configurer CLAUDE.md, votre assistant sur mesure",
    why: "Sans instructions, l'IA improvise. Avec un bon CLAUDE.md, elle conna\u00eet votre stack, vos conventions et livre du code coh\u00e9rent d\u00e8s le d\u00e9part.",
    points: [
      "Cr\u00e9er le CLAUDE.md du projet avec /init",
      "D\u00e9finir la stack, la structure et les conventions",
      "R\u00e8gles de commit, fichiers \u00e0 ne pas toucher",
      "Tester la diff\u00e9rence avant/apr\u00e8s CLAUDE.md",
    ],
    projet: "On configure le CLAUDE.md de notre projet fil rouge pour que Claude g\u00e9n\u00e8re du code parfaitement adapt\u00e9 \u00e0 notre architecture.",
  },
  {
    title: "Ma\u00eetriser les skills & commandes avanc\u00e9es",
    why: "Coder avec l'IA ne se r\u00e9sume pas \u00e0 \"\u00e9cris-moi un composant\". Les vrais gains viennent des commandes de productivit\u00e9, des modes de travail et de l'automatisation.",
    points: [
      "Slash commands : /commit, /review, /compact...",
      "Plan Mode vs Auto Mode : quand utiliser lequel",
      "Les outils int\u00e9gr\u00e9s (Read, Edit, Bash, Grep, Glob...)",
      "Hooks syst\u00e8me et MCP Servers pour automatiser",
    ],
    projet: "On construit les premi\u00e8res pages et composants du projet en utilisant les commandes apprises. Claude g\u00e9n\u00e8re, vous validez et comprenez.",
  },
  {
    title: "Coder aux standards web 2026",
    why: "Les technologies \u00e9voluent chaque ann\u00e9e. Un d\u00e9veloppeur qui code comme en 2024 livre du code obsol\u00e8te. Cette \u00e9tape vous met \u00e0 jour.",
    points: [
      "Next.js 16 App Router & Server Components/Actions",
      "React 19 : use(), useActionState, Suspense",
      "TypeScript strict mode (z\u00e9ro any, null safety)",
      "Tailwind CSS v4 : config CSS-first avec @theme",
      "Performance : Core Web Vitals (LCP, INP, CLS)",
    ],
    projet: "On int\u00e8gre le backend, l'authentification et le styling du projet fil rouge en appliquant chaque standard appris.",
  },
  {
    title: "GEO : rendre votre site visible aux IA",
    why: "En 2026, les utilisateurs cherchent sur ChatGPT, Perplexity et Gemini autant que sur Google. Si votre site n'est pas optimis\u00e9 pour ces moteurs g\u00e9n\u00e9ratifs, vous perdez une part massive de trafic.",
    points: [
      "GEO vs SEO : ce qui change et pourquoi \u00e7a compte",
      "Donn\u00e9es structur\u00e9es : Schema.org, JSON-LD",
      "Contenu citable et format\u00e9 pour les LLMs",
      "Balises s\u00e9mantiques, FAQ, r\u00e9ponses directes",
      "Strat\u00e9gie de visibilit\u00e9 multi-moteurs (Google + IA)",
    ],
    projet: "On impl\u00e9mente le GEO sur notre projet : m\u00e9tadonn\u00e9es, donn\u00e9es structur\u00e9es, contenu optimis\u00e9 pour que le site soit cit\u00e9 par les IA.",
  },
  {
    title: "Finalisation, d\u00e9ploiement & bonnes pratiques",
    why: "Un projet non d\u00e9ploy\u00e9 n'existe pas. On finalise, on d\u00e9ploie et on met en place les bonnes pratiques pour continuer \u00e0 progresser apr\u00e8s la formation.",
    points: [
      "D\u00e9ploiement sur Vercel en production",
      "Tests et code review avec Claude (/review)",
      "Accessibilit\u00e9 WCAG 2.2 : audit et corrections",
      "Workflow quotidien id\u00e9al avec Claude Code",
    ],
    projet: "On d\u00e9ploie le projet final en production. Vous repartez avec une application compl\u00e8te, d\u00e9ploy\u00e9e et optimis\u00e9e.",
  },
];

const format = [
  "Formation dispensée personnellement par Davy Tardin",
  "Individuelle ou en petit groupe, places limitées",
  "En visio ou en présentiel à Paris",
  "Support par email après la formation",
  "Tarif sur devis selon vos besoins",
];

const prerequis = [
  "Un ordinateur (Windows, Mac ou Linux)",
  "Les bases du web : savoir ce qu'est une page HTML",
  "Un compte Anthropic pour utiliser Claude Code",
];

export default function ClaudeCodePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: PAPER, color: INK }}>
      <EnTeteFormation
        surtitre="Formation payante sur devis, en visio ou à Paris"
        titre="Coder avec l'IA : Claude Code"
        texte="Vous construisez une vraie application de A à Z en apprenant Claude Code, les standards web 2026 et le GEO. Vous ne regardez pas, vous codez."
        faits={["6 étapes progressives", "1 projet fil rouge au choix", "En ligne à la fin"]}
      >
        <Echange
          mono
          legende="Exemple de séance : vous décrivez ce que vous voulez, Claude Code écrit le code, vous relisez et validez."
          repliques={[
            { qui: "Vous", texte: "> Crée la page de réservation avec des créneaux de 30 minutes" },
            {
              qui: "Claude Code",
              actions: ["Lecture de app/reservation/page.tsx", "Modification de 3 fichiers", "Lancement des tests : 12 réussis"],
              texte: "La page est prête. Voulez-vous que je crée le commit ?",
            },
          ]}
        />
      </EnTeteFormation>

      <main>
        {/* Projets fil rouge */}
        <section className="py-16 md:py-24 px-6 md:px-10">
          <div className="max-w-6xl mx-auto">
            <h2 className={titreSection} style={tailleTitreSection}>Choisissez ce que vous construisez</h2>
            <p className="text-base md:text-lg leading-relaxed text-black/65 max-w-2xl mb-12">
              Pas d&apos;exercice jetable. Vous choisissez un projet au départ et chaque notion apprise
              le fait avancer, jusqu&apos;à la mise en ligne.
            </p>
            <ProjetsFormation projets={projets} libelleDemande="Ce que vous demanderez à Claude Code" libellePoints="Ce que vous construisez" />
          </div>
        </section>

        {/* Parcours */}
        <section className="py-16 md:py-24 px-6 md:px-10 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16">
            <div className="md:sticky md:top-10 md:self-start">
              <h2 className={titreSection} style={tailleTitreSection}>Le parcours</h2>
              <p className="text-base md:text-lg leading-relaxed text-black/65 m-0">
                Six étapes. Chacune s&apos;appuie sur la précédente et fait avancer votre projet.
              </p>
              <p className="text-sm leading-relaxed text-black/60 mt-6 mb-0">
                Le détail complet de chaque étape est accessible après inscription.
              </p>
            </div>

            <ol className="list-none m-0 p-0 border-t border-black/15">
              {etapes.map((etape, i) => (
                <li key={etape.title} className="border-b border-black/15 py-8 grid sm:grid-cols-[7rem_1fr] gap-2 sm:gap-6">
                  <span className="text-[13px] pt-1" style={{ color: ACCENT }}>Étape {i + 1}</span>
                  <div>
                    <h3 className="font-bold text-lg md:text-xl leading-tight m-0 mb-2">{etape.title}</h3>
                    <p className="text-[0.95rem] leading-relaxed text-black/70 m-0 mb-5">{etape.why}</p>
                    <Puces items={etape.points} className="text-sm" />
                    <p className="m-0 mt-5 pl-4 border-l-2 text-sm leading-relaxed text-black/70" style={{ borderColor: ACCENT }}>
                      <span className="font-semibold text-black">Sur votre projet : </span>
                      {etape.projet}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Prérequis + format */}
        <section className="py-16 md:py-24 px-6 md:px-10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
            {[
              { label: "Ce qu'il vous faut", items: prerequis },
              { label: "Le format", items: format },
            ].map(({ label, items }) => (
              <div key={label} className="bg-white border border-black/10 p-7 md:p-9">
                <h2 className="text-lg font-bold m-0 mb-5">{label}</h2>
                <Puces items={items} />
              </div>
            ))}
          </div>
        </section>

        <ContactFormation
          formation="Claude Code + GEO"
          texte="Écrivez-moi : on choisit votre projet, puis on fixe le planning, le format et le tarif adaptés à votre niveau. Réponse sous 24h."
        />
      </main>
    </div>
  );
}
