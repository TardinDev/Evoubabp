import Link from "next/link";
import {
  AP, body, body2, btnPrimary, btnSecondary, card, container, containerWide,
  h1, h2, h3, lead, link, section, small, focusRing,
} from "../components/MachineLearning/appleStyle";
import AncresProjets from "../components/MachineLearning/AncresProjets";
import { Contact, EnTete, Etapes, Liste } from "../components/MachineLearning/blocs";
import ProjetCarte from "../components/MachineLearning/ProjetCarte";
import { cheminProjet, deploiement, niveaux, projets, projetsDuNiveau } from "../data/ml";


/* ------------------------------------------------------------------ */
/* Contenu                                                             */
/* ------------------------------------------------------------------ */

const sommaire = [
  { href: "#projets", label: "Les projets" },
  { href: "#principe", label: "Le principe" },
  { href: "#familles", label: "Supervisé ou non" },
  { href: "#vocabulaire", label: "Le vocabulaire" },
  { href: "#atelier", label: "Votre atelier" },
  { href: "#deploiement", label: "Mettre en ligne" },
  { href: "#faq", label: "Questions" },
];

// L'analogie de l'enfant : chaque geste correspond à une brique du machine learning
const analogie = [
  {
    geste: "Vous montrez des photos à un enfant en lui disant : « ça, c'est un chat », « ça, c'est un chien ».",
    terme: "Le dataset",
    sens: "Les exemples, avec la bonne réponse pour chacun.",
  },
  {
    geste: "L'enfant regarde une nouvelle photo et tente sa chance : « chien ! ».",
    terme: "Le modèle",
    sens: "Ce qui fabrique une réponse à partir d'une entrée.",
  },
  {
    geste: "Vous lui dites s'il a eu juste, ou à quel point il s'est trompé.",
    terme: "La fonction coût",
    sens: "Un score qui mesure l'erreur. Plus il est bas, mieux c'est.",
  },
  {
    geste: "La fois suivante, il fait un peu plus attention aux oreilles et au museau.",
    terme: "L'algorithme d'optimisation",
    sens: "La méthode qui corrige le modèle un petit peu après chaque erreur.",
  },
  {
    geste: "Un jour, vous lui montrez un animal qu'il n'a jamais vu. Il répond juste : il a appris.",
    terme: "L'évaluation",
    sens: "On vérifie le modèle sur des exemples qu'il n'a jamais vus.",
  },
];

const familles = [
  {
    title: "Apprentissage supervisé",
    definition: "On donne à la machine des exemples accompagnés de la bonne réponse. Elle apprend à retrouver cette réponse seule, sur des exemples qu'elle n'a jamais vus.",
    analogie: "Comme un élève qui s'entraîne avec des exercices corrigés.",
    numeros: [1, 2, 5],
  },
  {
    title: "Apprentissage non supervisé",
    definition: "On donne des exemples sans aucune réponse. La machine cherche seule ce qui se ressemble et fait apparaître des groupes que personne ne lui a décrits.",
    analogie: "Comme trier une pile de photos de vacances sans consigne : on finit par faire des tas « plage », « montagne », « repas ».",
    numeros: [3, 4, 6],
  },
];

const vocabulaire = [
  { terme: "Donnée", definition: "Un exemple : une photo, une ligne de relevé bancaire, une recette." },
  { terme: "Caractéristique", definition: "Ce que le modèle regarde dans la donnée : les pixels d'une photo, les lettres d'un libellé, les ingrédients d'une recette." },
  { terme: "Étiquette", definition: "La bonne réponse attachée à un exemple : « chat », « courses ». En non supervisé, il n'y en a pas." },
  { terme: "Entraînement", definition: "Le moment où le modèle regarde les exemples et ajuste ses réglages pour se tromper de moins en moins." },
  { terme: "Jeu de test", definition: "Des exemples cachés pendant l'entraînement, pour vérifier que le modèle a compris et pas seulement mémorisé." },
  { terme: "Surapprentissage", definition: "Le modèle connaît ses exemples par cœur mais se trompe sur les nouveaux. Comme un élève qui apprend les corrigés sans comprendre." },
  { terme: "Précision", definition: "La part de bonnes réponses. 97 bonnes réponses sur 100 photos, c'est 97 % de précision." },
  { terme: "Groupe (cluster)", definition: "Un ensemble d'exemples que la machine juge semblables, sans qu'on lui ait dit pourquoi." },
];

const atelier = [
  { title: "Ouvrir Google Colab", text: "Allez sur colab.research.google.com et connectez-vous avec un compte Google. C'est gratuit et rien ne s'installe sur votre ordinateur." },
  { title: "Créer un notebook", text: "Cliquez sur « Nouveau notebook ». Un notebook est une page où l'on colle du code par petits blocs, appelés cellules." },
  { title: "Coller et lancer un bloc", text: "Copiez un bloc de cette page, collez-le dans une cellule, puis appuyez sur Maj + Entrée. Le résultat s'affiche juste en dessous." },
  { title: "Avancer dans l'ordre", text: "Lancez les blocs dans l'ordre, sans en sauter. Si une erreur apparaît, relancez le bloc précédent puis celui-ci." },
];

const faq = [
  {
    q: "Je suis mauvais en maths, je peux suivre ?",
    r: "Oui. Les six projets utilisent des bibliothèques qui font les calculs à votre place. Vous avez besoin de comprendre l'idée (le modèle se trompe, on mesure l'erreur, on corrige), pas de savoir dériver une fonction.",
  },
  {
    q: "Je n'ai jamais écrit de code.",
    r: "Chaque bloc est prêt à copier et chaque étape explique ce qu'il fait. Commencez par la version sans code du projet 1, puis passez à Colab.",
  },
  {
    q: "Faut-il un ordinateur puissant ?",
    r: "Non. Google Colab fait tourner le code sur ses serveurs, gratuitement. Un navigateur et une connexion internet suffisent.",
  },
  {
    q: "Dans quel ordre faire les projets ?",
    r: "Les trois premiers dans l'ordre : le projet 1 montre le principe avec des images, le 2 vous fait construire vos propres données, le 3 vous montre une machine qui trouve des groupes sans qu'on lui donne les réponses. Les trois suivants se font dans l'ordre qui vous plaît.",
  },
  {
    q: "Et si je bloque ?",
    r: "Venez au live coding du vendredi à 21h avec votre notebook, ou écrivez-moi : on regarde ensemble.",
  },
];

const ressources = [
  { title: "Les bibliothèques utilisées", items: ["pandas, pour lire et ranger des tableaux", "scikit-learn, pour les modèles classiques", "TensorFlow et Keras, pour les réseaux de neurones", "librosa, pour transformer un son en nombres", "sentence-transformers, pour transformer un texte en vecteur de sens", "Google Colab, pour exécuter le tout en ligne", "Gradio, pour donner une interface au modèle", "Hugging Face Spaces, pour le mettre en ligne gratuitement"] },
  { title: "Pour continuer seul", items: ["Machine Learning Specialization, Andrew Ng (Coursera)", "Google Machine Learning Crash Course", "Kaggle Learn, cours courts et gratuits", "fast.ai, Practical Deep Learning"] },
];

/* ------------------------------------------------------------------ */
function DeploiementBloc() {
  const carte = AP.gray;

  return (
    <section id="deploiement" className={`${section} bg-white scroll-mt-12`}>
      <div className={containerWide}>
        <div className="text-center max-w-[760px] mx-auto mb-14">
          <p className="text-[17px] font-semibold m-0 mb-3" style={{ color: AP.accent }}>
            Dernière étape
          </p>
          <h2 className={h1}>Mettez votre IA en ligne.</h2>
          <p className={`${lead} mt-6`}>
            Pour l&apos;instant, votre IA ne vit que dans votre notebook. La déployer, c&apos;est lui donner une
            adresse sur internet pour que n&apos;importe qui puisse s&apos;en servir. Toujours gratuit, toujours
            depuis le navigateur.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-[18px] p-8" style={{ backgroundColor: carte }}>
            <h3 className="text-[21px] font-semibold m-0 mb-3">L&apos;idée, avec un restaurant.</h3>
            <p className={body2}>
              Le notebook, c&apos;est votre cuisine : vous y préparez et goûtez la recette. Déployer, c&apos;est ouvrir
              la salle du restaurant. Les clients ne voient pas la cuisine, seulement le menu et l&apos;assiette :
              une page simple où ils posent leur question et reçoivent la réponse du modèle.
            </p>
          </div>
          <dl className="rounded-[18px] p-8 m-0 grid gap-6" style={{ backgroundColor: carte }}>
            {[
              { dt: "Exemple suivi", dd: "Le projet 2, « Où passe mon argent ? »" },
              { dt: "Outils", dd: "Gradio pour l'interface, Hugging Face Spaces pour l'hébergement" },
              { dt: "Durée", dd: "Environ 30 minutes" },
            ].map(({ dt, dd }) => (
              <div key={dt}>
                <dt className={small}>{dt}</dt>
                <dd className="m-0 mt-1 text-[19px] font-semibold leading-snug">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className={`${h3} mb-2`}>Étape par étape.</h3>
        <p className={`${body2} mb-8`}>Les trois premières étapes se font dans le notebook du projet 2, les trois suivantes sur le site de Hugging Face.</p>

        <Etapes etapes={deploiement.etapes} fond={carte} />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <div className="rounded-[18px] p-8 text-white" style={{ backgroundColor: AP.dark }}>
            <h3 className="text-[21px] font-semibold m-0 mb-3">Le résultat attendu</h3>
            <p className="text-[17px] leading-[1.5] m-0 text-white/80">{deploiement.resultat}</p>
          </div>
          <div className="rounded-[18px] p-8" style={{ backgroundColor: carte }}>
            <h3 className="text-[21px] font-semibold m-0 mb-5">Si ça coince</h3>
            <Liste items={deploiement.pieges} />
          </div>
          <div className="rounded-[18px] p-8" style={{ backgroundColor: carte }}>
            <h3 className="text-[21px] font-semibold m-0 mb-5">Pour les autres projets</h3>
            <Liste items={deploiement.autresProjets} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MachineLearningPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: AP.font, color: AP.text }}>
      {/* Barre du haut */}
      <div className="border-b border-black/10 bg-white/90 backdrop-blur sticky top-0 z-20">
        <div className={`${containerWide} flex items-center justify-between gap-6 h-12`}>
          <Link href="/formations" className={`text-[14px] ${link}`}>
            Toutes les formations
          </Link>
          <nav aria-label="Sommaire de la formation" className="hidden md:block">
            <ul className="flex gap-6 m-0 p-0 list-none text-[13px]">
              {sommaire.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className={`no-underline text-[#1D1D1F]/80 hover:text-[#1D1D1F] ${focusRing}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <header className={`${section} text-center`}>
        <div className={container}>
          <p className="text-[19px] font-semibold m-0 mb-4" style={{ color: AP.accent }}>Formation Machine Learning</p>
          <h1 className={h1}>Créez vos six premières IA. Même en partant de zéro.</h1>
          <p className={`${lead} mt-6 max-w-[680px] mx-auto`}>
            Pas de maths compliquées, rien à installer. Une IA qui range vos dépenses et repère le prélèvement
            en double, une qui reconnaît qu&apos;on frappe à la porte, une qui retrouve la bonne page dans vos PDF.
            Puis vous les mettez en ligne, avec une vraie adresse à partager.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#projets" className={btnPrimary}>Voir les six projets</a>
            <Link href="/machine-learning" className={btnSecondary}>Voir la démo interactive</Link>
          </div>
          <dl className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-[760px] mx-auto m-0">
            {[
              { dt: "Niveau", dd: "Débutant complet" },
              { dt: "Outil", dd: "Un navigateur" },
              { dt: "Projets", dd: "6 projets guidés" },
              { dt: "Prix", dd: "Gratuit" },
            ].map(({ dt, dd }) => (
              <div key={dt}>
                <dt className={small}>{dt}</dt>
                <dd className="m-0 mt-1 text-[19px] font-semibold">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Catalogue des projets */}
      <AncresProjets />
      <section id="projets" className="scroll-mt-12">
        <div className={`${section} !pb-16`} style={{ backgroundColor: AP.gray }}>
          <div className={containerWide}>
            <div className="max-w-[720px] mb-12">
              <p className="text-[17px] font-semibold m-0 mb-3" style={{ color: AP.accent }}>Niveau 1</p>
              <h2 className={h2}>{niveaux[1].titre}.</h2>
              <p className={`${lead} mt-4`}>{niveaux[1].texte}</p>
            </div>
            <ul className="list-none m-0 p-0 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projetsDuNiveau(1).map((p) => <ProjetCarte key={p.slug} projet={p} surGris />)}
            </ul>
          </div>
        </div>
        <div className={section} style={{ backgroundColor: '#000000', color: '#F5F5F7' }}>
          <div className={containerWide}>
            <div className="max-w-[720px] mb-12">
              <p className="text-[17px] font-semibold m-0 mb-3" style={{ color: '#D9C2EC' }}>Niveau 2</p>
              <h2 className={`${h2} !text-[#F5F5F7]`}>{niveaux[2].titre}.</h2>
              <p className="text-[19px] md:text-[21px] leading-[1.45] m-0 mt-4" style={{ color: '#A1A1A6' }}>{niveaux[2].texte}</p>
            </div>
            <ul className="list-none m-0 p-0 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projetsDuNiveau(2).map((p) => <ProjetCarte key={p.slug} projet={p} sombre />)}
            </ul>
          </div>
        </div>
      </section>

      {/* Le principe */}
      <section id="principe" className={`${section} scroll-mt-12`} style={{ backgroundColor: AP.gray }}>
        <div className={containerWide}>
          <EnTete
            titre="Le principe, avec un enfant et des photos."
            texte="En programmation classique, on écrit les règles. En machine learning, on donne des exemples et la machine trouve les règles toute seule. C'est ce que vous faites quand vous apprenez à un enfant à reconnaître un chat."
          />
          <ol className="list-none m-0 p-0 space-y-4">
            {analogie.map((a, i) => (
              <li key={a.terme} className={`${card} p-7 md:p-9 grid md:grid-cols-12 gap-x-8 gap-y-3 items-start`}>
                <span aria-hidden="true" className="md:col-span-1 font-semibold text-[34px] leading-none tabular-nums" style={{ color: AP.accent }}>
                  {i + 1}
                </span>
                <p className={`md:col-span-6 ${body}`}>{a.geste}</p>
                <div className="md:col-span-5">
                  <h3 className="text-[21px] font-semibold leading-tight m-0 mb-1">{a.terme}</h3>
                  <p className={body2}>{a.sens}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`${body2} mt-10 text-center`}>
            Envie de voir la machine corriger ses erreurs en direct ?{" "}
            <Link href="/machine-learning" className={link}>Essayez la démo de la descente de gradient</Link>.
          </p>
        </div>
      </section>

      {/* Supervisé / non supervisé */}
      <section id="familles" className={`${section} bg-white scroll-mt-12`}>
        <div className={containerWide}>
          <EnTete titre="Deux façons d'apprendre." texte="Les six projets couvrent les deux grandes familles du machine learning." />
          <div className="grid md:grid-cols-2 gap-6">
            {familles.map((f) => (
              <article key={f.title} className="rounded-[18px] p-8 md:p-10 flex flex-col" style={{ backgroundColor: AP.gray }}>
                <h3 className={h3}>{f.title}</h3>
                <p className={`${body} mt-4`}>{f.definition}</p>
                <p className={`${body2} mt-4 mb-8`}>{f.analogie}</p>
                <ul className="mt-auto m-0 p-0 list-none space-y-2">
                  {projets.filter((p) => f.numeros.includes(p.numero)).map((p) => (
                    <li key={p.slug}>
                      <Link href={cheminProjet(p)} className={`text-[17px] ${link}`}>
                        Projet {p.numero} : {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Vocabulaire */}
      <section id="vocabulaire" className={`${section} scroll-mt-12`} style={{ backgroundColor: AP.gray }}>
        <div className={container}>
          <EnTete titre="Huit mots suffisent." texte="Revenez ici si l'un d'eux vous échappe pendant les projets." />
          <dl className={`${card} m-0 px-7 md:px-10`}>
            {vocabulaire.map(({ terme, definition }, i) => (
              <div key={terme} className={`py-6 grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-8 ${i > 0 ? 'border-t border-black/10' : ''}`}>
                <dt className="text-[17px] font-semibold">{terme}</dt>
                <dd className={`m-0 ${body2}`}>{definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Atelier */}
      <section id="atelier" className={`${section} bg-white scroll-mt-12`}>
        <div className={containerWide}>
          <EnTete
            titre="Votre atelier : Google Colab."
            texte="Les six projets se font dans Google Colab, un outil gratuit qui exécute du Python dans votre navigateur. Préparez-le une fois, en quatre gestes."
          />
          <ol className="list-none m-0 p-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {atelier.map((a, i) => (
              <li key={a.title} className="rounded-[18px] p-7" style={{ backgroundColor: AP.gray }}>
                <span className="block font-semibold text-[28px] mb-4 tabular-nums" style={{ color: AP.accent }}>{i + 1}</span>
                <h3 className="text-[19px] font-semibold leading-tight m-0 mb-2">{a.title}</h3>
                <p className={`${body2} text-[15px]`}>{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Déploiement */}
      <DeploiementBloc />

      {/* FAQ */}
      <section id="faq" className={`${section} scroll-mt-12`} style={{ backgroundColor: AP.gray }}>
        <div className={container}>
          <EnTete titre="Les questions qu'on se pose au début." />
          <div className={`${card} px-7 md:px-10`}>
            {faq.map(({ q, r }, i) => (
              <details key={q} className={`group ${i > 0 ? 'border-t border-black/10' : ''}`}>
                <summary className={`flex justify-between items-center gap-6 py-6 cursor-pointer list-none text-[19px] font-semibold [&::-webkit-details-marker]:hidden ${focusRing}`}>
                  <span>{q}</span>
                  <span aria-hidden="true" className="text-[24px] font-light leading-none transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" style={{ color: AP.text2 }}>
                    +
                  </span>
                </summary>
                <p className={`${body2} pb-6 max-w-[640px]`}>{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ressources */}
      <section className={`${section} bg-white`}>
        <div className={`${containerWide} grid md:grid-cols-2 gap-6`}>
          {ressources.map(({ title, items }) => (
            <div key={title} className="rounded-[18px] p-8 md:p-10" style={{ backgroundColor: AP.gray }}>
              <h2 className={`${h3} mb-6`}>{title}</h2>
              <Liste items={items} />
            </div>
          ))}
        </div>
      </section>

      <Contact sujet="la formation Machine Learning" />
    </div>
  );
}
