import { projetsAvances } from "./projetsAvances";
import { projetsBases } from "./projetsBases";
import type { Niveau, Projet } from "./types";

export { deploiement } from "./deploiement";
export { niveaux } from "./types";
export type { Etape, Niveau, Projet } from "./types";

export const FORMATION_ML = "/formations/machine-learning";

export const projets: Projet[] = [...projetsBases, ...projetsAvances];

export const cheminProjet = (projet: Projet) => `${FORMATION_ML}/${projet.slug}`;

export const trouverProjet = (slug: string) => projets.find((p) => p.slug === slug);

export const projetsDuNiveau = (niveau: Niveau) => projets.filter((p) => p.niveau === niveau);
