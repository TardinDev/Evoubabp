import { ApplicationsData } from "../types/applications";

export const applicationsData: ApplicationsData = {
  mobile: [
    {
      title: "Sport Challenge",
      description: "une application qui permet de trouver des challenges sportifs autour de chez soi",
      image: "/imagesAppsMobile/sportchallenge.webp",
      technologies: ["React Native", "TypeScript", "Firebase"],
      category: "Sport",
      year: "2024"
    },
    {
      title: "instanjob",
      description: "une Application qui permet de trouver rapidement des missions autour de chez soi",
      image: "/imagesAppsMobile/instanjobmobile.webp",
      technologies: ["React Native", "Node.js", "MongoDB"],
      category: "Emploi",
      year: "2023"
    },
    {
      title: "ZopGo",
      description: "Faciliter les transport et voyage avec une seule application",
      image: "/imagesAppsMobile/zopgomobile.webp",
      technologies: ["React Native", "Google Maps API"],
      category: "Transport",
      year: "2023"
    },
    {
      title: "Run Sport",
      description: "une application qui permet de trouver des chaussures de sport adaptés à vos besoins",
      image: "/imagesAppsMobile/RunSport.webp",
      technologies: ["React Native", "E-commerce"],
      category: "E-commerce",
      year: "2024"
    },
    {
      title: "Binome Pay",
      description: "Transférer de l'argent d'un pays à un autre sans passer par les moyens classiques comme les banques ou Western Union, en mettant en relation directe deux personnes avec des besoins croisés.",
      image: "/imagesAppsMobile/binomePay.webp",
      technologies: ["React Native", "Blockchain", "Web3"],
      category: "Fintech",
      year: "2024"
    },
  ],
  web: [
    {
      title: "Fly & Taxi Booking System IA",
      description: "Plateforme de réservation de vols et de taxis enrichie par l'IA, offrant des recommandations intelligentes et une expérience utilisateur fluide.",
      image: "/imagesAppsMobile/flytaxi.webp",
      url: "https://flyandtaxibookingsystemeia.vercel.app/",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Docker"],
      category: "Réservation & IA",
      year: "2025"
    },
    {
      title: "Déclaration de Naissance",
      description: "Application web de dématérialisation des déclarations de naissance, permettant aux citoyens de soumettre leurs démarches administratives en ligne de manière sécurisée.",
      image: "/imagesAppsMobile/declarationNaissance.webp",
      url: "https://declaration-naissance.vercel.app/",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "MySQL", "Docker"],
      category: "Administration",
      year: "2025"
    },
    {
      title: "Delaala",
      description: "Plateforme web complète offrant des solutions digitales innovantes et des services personnalisés.",
      image: "/imagesAppsMobile/delaala.webp",
      url: "https://delaala.com/",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Zod", "Express", "Supabase", "PostgreSQL"],
      category: "Services",
      year: "2025"
    },
    {
      title: "ProJuridique",
      description: "Plateforme professionnelle dédiée aux services juridiques, facilitant l'accès au droit et la mise en relation avec des experts juridiques.",
      image: "/imagesAppsMobile/juridiquePro.webp",
      url: "https://projuridique.com/",
      technologies: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Zustand", "Zod", "Express", "Prisma", "PostgreSQL"],
      category: "Juridique",
      year: "2025"
    },
    {
      title: "Shopping Perroquet",
      description: "Site e-commerce proposant une large sélection de produits avec une expérience d'achat fluide et moderne.",
      image: "/imagesAppsMobile/e-commerceShoppingPerroquet.webp",
      url: "https://maquette-ecommerce.vercel.app/",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Zod", "Express", "Supabase", "Prisma", "PostgreSQL"],
      category: "E-commerce",
      year: "2025"
    },
    {
      title: "Dive-Cvetements",
      description: "site web pour achéter ou louer des vêtements en Laine et rafia pour l'été",
      image: "/imagesAppsMobile/diveC.webp",
      url: "https://div-cvetements.vercel.app/",
      technologies: ["React", "TypeScript", "Styled Components"],
      category: "E-commerce",
      year: "2024"
    },
    {
      title: "DreamQuest",
      description: "Application innovante qui transforme vos rêves en réalité visuelle. Décrivez votre rêve à l'IA et elle le convertit en image, jeu interactif ou monde 3D immersif.",
      image: "/imagesAppsMobile/dreamQuest.webp",
      url: "",
      technologies: ["React", "TypeScript", "OpenAI", "Three.js"],
      category: "IA & Créativité",
      year: "2024"
    },
    {
      title: "Mintsa Services",
      description: "un site web pour particulier qui propose des services de consulting et administratif",
      image: "/imagesAppsMobile/mtzService.webp",
      url: "https://mintsaservices.vercel.app/",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      category: "Services",
      year: "2023"
    },
    {
      title: "Manioc Gabon",
      description: "Site web dédié à la vente de manioc sous toutes ses formes : tubercules frais, bâtons de manioc, farine, tapioca, et feuilles de manioc. Le site met en avant la qualité locale, la fraîcheur des produits, et une livraison rapide à domicile.",
      image: "/imagesAppsMobile/maniocgabon.webp",
      url: "https://maniocgabon.vercel.app/",
      technologies: ["React", "Vite", "Stripe"],
      category: "E-commerce",
      year: "2024"
    },
    {
      title: "Germe Invest",
      description: "Cabinet d'investissement offrant des services de conseil financier, de gestion de portefeuille et d'accompagnement des projets d'entrepreneuriat en Afrique.",
      image: "/imagesAppsMobile/germeinvest.webp",
      url: "https://germe-invest.com/",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      category: "Finance & Investissement",
      year: "2025"
    },
    {
      title: "KongossaDocs",
      description: "Plateforme de gestion et de partage de documents en ligne, permettant une collaboration efficace et sécurisée entre équipes.",
      image: "/imagesAppsMobile/kongossaDoc.webp",
      url: "",
      technologies: ["React", "TypeScript", "Firebase", "Material-UI"],
      category: "Productivité",
      year: "2024"
    },
  ],
};
