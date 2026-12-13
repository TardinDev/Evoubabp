import { FaGraduationCap, FaBookOpen, FaLaptopCode, FaMobile, FaBrain, FaRobot, FaMicrophone } from "react-icons/fa";

// Données des formations
export const formations = [
  {
    icon: FaMicrophone,
    title: "Avoir son propre Jarvis sur son PC ou son Mac",
    text: "Installez et configurez votre assistant IA personnel. Il vous répond à la voix, ouvre vos applications, range vos fichiers, cherche sur le web et résume vos documents. Il tourne en local : vos données restent sur votre machine.",
    navigateUrl: "/formations/jarvis",
    featured: true,
    price: "Sur devis"
  },
  {
    icon: FaRobot,
    title: "Coder avec l'IA - Claude Code",
    text: "Construisez une vraie application avec Claude Code, l'agent de code d'Anthropic. Vous apprenez les commandes et les skills essentiels, le fichier CLAUDE.md qui adapte l'agent à votre projet, et la relecture de ce qu'il écrit. Le projet suit les standards web 2026 : Next.js 16, React 19, Tailwind v4.",
    navigateUrl: "/formations/claude-code",
    featured: true,
    price: "Payante"
  },
  {
    icon: FaGraduationCap,
    title: "Développement Web Moderne",
    text: "Apprenez à créer des applications web complètes de A à Z. Au programme : React pour l'interface, TypeScript pour un code robuste, Tailwind CSS pour le design, Supabase pour la base de données et Node.js pour l'API. Vous construisez un vrai projet, une boutique en ligne ou un assistant IA, étape par étape.",
    navigateUrl: "/formations/web-dev",
    price: "Gratuit"
  },
  {
    icon: FaMobile,
    title: "Développement Mobile Cross-Platform",
    text: "Créez des applications iOS et Android avec un seul code grâce à React Native et Expo. 5 projets concrets inclus : clone TikTok, e-commerce, réseau social, réservation de vols et fintech. Plus de 10h de contenu avec le code source complet fourni.",
    navigateUrl: "/formations/mobile",
    price: "Gratuit"
  },
  {
    icon: FaBrain,
    title: "Machine Learning & IA",
    text: "Le machine learning expliqué à partir de zéro, sans maths compliquées et sans rien installer. Six projets guidés pas à pas : une IA qui range vos dépenses et repère le prélèvement en double, une qui reconnaît qu'on frappe à la porte, une qui retrouve la bonne page dans vos PDF. Puis vous les mettez en ligne gratuitement, avec une vraie adresse à partager.",
    navigateUrl: "/formations/machine-learning",
    price: "Gratuit"
  },
  {
    icon: FaBookOpen,
    title: "Tech Business & Entrepreneuriat",
    text: "Lancez votre projet tech avec les bonnes bases : étude de marché, business model, stratégie de lancement, levée de fonds et gestion d'équipe technique. Formation pensée pour les développeurs qui veulent entreprendre.",
    price: "Gratuit"
  },
  {
    icon: FaLaptopCode,
    title: "Live Coding & Mentoring",
    text: "Sessions de coding en direct chaque vendredi à 21h. Posez vos questions, résolvez des problèmes réels et progressez avec un accompagnement personnalisé. Idéal en complément de n'importe quelle formation.",
    hasCountdown: true,
    price: "Gratuit"
  }
];

// Données FAQ
export const faqData = [
  {
    question: "Les formations sont-elles certifiantes ?",
    answer: "Oui, un certificat de réussite est délivré à la fin de chaque formation. Il atteste des compétences acquises et peut être ajouté à votre profil LinkedIn ou votre CV pour valoriser votre parcours auprès des recruteurs."
  },
  {
    question: "Quel est le niveau requis ?",
    answer: "Chaque formation précise son niveau : les formations Web, Mobile et Machine Learning partent de zéro. Jarvis demande seulement de savoir installer un logiciel. Claude Code se suit mieux avec quelques bases en programmation. Chaque concept est expliqué pas à pas, avec des exemples concrets."
  },
  {
    question: "Y a-t-il un suivi après la formation ?",
    answer: "Oui ! Vous bénéficiez d'un accès à vie au contenu et aux mises à jour. Pour aller plus loin, vous pouvez demander un suivi personnalisé : code review, aide sur vos blocages et sessions de mentorat en visio. Contactez-nous via WhatsApp pour en discuter."
  },
  {
    question: "Les formations sont-elles en présentiel ?",
    answer: "Les formations sont principalement en ligne (vidéos, code source, exercices). Des sessions en visio peuvent être organisées sur demande pour le mentorat personnalisé. Le format en ligne vous permet d'apprendre à votre rythme, où que vous soyez."
  },
  {
    question: "Comment fonctionne le suivi personnalisé ?",
    answer: "Contactez Davy directement via WhatsApp au +33 7 66 45 07 71. Ensemble, vous définissez vos objectifs, votre planning et le format qui vous convient : code review hebdomadaire, sessions de mentorat en visio, ou aide ponctuelle sur vos projets."
  },
  {
    question: "Est-ce que le code source est fourni ?",
    answer: "Oui, le code source complet de chaque projet est fourni et commenté. Vous pouvez le télécharger, le modifier et l'utiliser comme base pour vos propres projets. Les mises à jour sont incluses à vie."
  },
  {
    question: "Y a-t-il des prérequis techniques ?",
    answer: "Un ordinateur (Windows, Mac ou Linux) avec un accès internet suffit. La formation Machine Learning se fait dans le navigateur avec Google Colab, sans rien installer. Pour les autres, les outils (VS Code, Node.js, Git) sont gratuits et leur installation est expliquée dans la formation."
  }
];

// Textes de la page
export const pageTexts = {
  intro: {
    title: "Formations IA et développement",
    subtitle: "Créez votre propre assistant vocal, entraînez une IA sur vos données, mettez en ligne une application web ou mobile. Chaque formation repose sur des projets concrets, avec un accompagnement individuel si vous le souhaitez."
  },
  faq: {
    title: "Questions fréquentes",
    subtitle: "Tout ce que vous devez savoir avant de commencer"
  }
};
