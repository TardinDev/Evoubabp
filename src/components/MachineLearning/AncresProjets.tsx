'use client'

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { cheminProjet, projets } from "@/data/ml";

// Les projets vivaient avant sur cette page (#projet-1, #projet-2, #projet-3).
// Les anciens liens sont envoyés vers la page du projet.
export default function AncresProjets() {
  const router = useRouter();

  useEffect(() => {
    const projet = projets.find((p) => `#${p.id}` === window.location.hash);
    if (projet) router.replace(cheminProjet(projet));
  }, [router]);

  return null;
}
