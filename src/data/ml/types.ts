export interface Etape {
  title: string;
  explication: string;
  code?: string;
}

export type Niveau = 1 | 2;

export interface Projet {
  /** Ancienne ancre de la page unique (#projet-1…), conservée pour les redirections. */
  id: string;
  /** Segment d'URL : /formations/machine-learning/<slug> */
  slug: string;
  numero: number;
  niveau: Niveau;
  title: string;
  /** Une phrase pour la carte du catalogue. */
  accroche: string;
  /** Description pour les moteurs de recherche. */
  description: string;
  situation: string;
  famille: string;
  duree: string;
  donnees: string;
  apprend: string[];
  sansCode?: { title: string; intro: string; etapes: string[] };
  etapes: Etape[];
  resultat: string;
  pieges: string[];
  plusLoin: string[];
}

export const niveaux: Record<Niveau, { titre: string; texte: string }> = {
  1: {
    titre: "Les bases",
    texte: "Trois projets à faire dans l'ordre. Vous y apprenez les gestes qui servent dans tous les autres.",
  },
  2: {
    titre: "Comme les pros",
    texte:
      "Trois projets qui reprennent les techniques utilisées par les banques, les enceintes connectées et les assistants comme ChatGPT. À faire dans l'ordre qui vous plaît.",
  },
};
