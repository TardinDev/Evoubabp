import type { ReactNode } from "react";
import { AP } from "./appleStyle";

// Aperçu du résultat de chaque projet : ce que l'on voit à l'écran une fois le projet terminé.
// Dessiné en HTML/SVG, sans image. Purement illustratif : masqué aux lecteurs d'écran,
// le texte de la carte décrit déjà le résultat.

type Ton = "clair" | "sombre";

const tons = {
  clair: { fond: AP.white, texte: AP.text, discret: AP.text2, trait: "rgba(0,0,0,0.10)", marque: "#E9DCF3", marqueTexte: AP.accent, fort: AP.accent },
  sombre: { fond: "#2C2C2E", texte: "#F5F5F7", discret: "#A1A1A6", trait: "rgba(255,255,255,0.14)", marque: "#D9C2EC", marqueTexte: "#2A0049", fort: "#D9C2EC" },
} as const;

type Couleurs = { [K in keyof (typeof tons)["clair"]]: string };

function Ligne({ c, gauche, droite, marque }: { c: Couleurs; gauche: string; droite: string; marque?: boolean }) {
  return (
    <div
      className="flex items-baseline justify-between gap-3 px-3 py-2 rounded-[8px] text-[13px]"
      style={marque ? { backgroundColor: c.marque, color: c.marqueTexte, fontWeight: 600 } : { color: c.texte }}
    >
      <span className="truncate" style={{ fontFamily: AP.mono }}>{gauche}</span>
      <span className="shrink-0 tabular-nums" style={marque ? undefined : { color: c.discret }}>{droite}</span>
    </div>
  );
}

function Jauge({ c, label, part }: { c: Couleurs; label: string; part: number }) {
  return (
    <div className="flex items-center gap-3 text-[13px]" style={{ color: part > 0.5 ? c.texte : c.discret }}>
      <span className="w-12 shrink-0">{label}</span>
      <span className="h-2 flex-1 rounded-full overflow-hidden" style={{ backgroundColor: c.trait }}>
        <span className="block h-full rounded-full" style={{ width: `${part * 100}%`, backgroundColor: part > 0.5 ? c.fort : c.discret }} />
      </span>
      <span className="w-10 shrink-0 text-right tabular-nums">{Math.round(part * 100)} %</span>
    </div>
  );
}

function Pastille({ c, children, marque }: { c: Couleurs; children: ReactNode; marque?: boolean }) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[12px]"
      style={marque ? { backgroundColor: c.marque, color: c.marqueTexte, fontWeight: 600 } : { border: `1px solid ${c.trait}`, color: c.discret }}
    >
      {children}
    </span>
  );
}

// Hauteurs d'une forme d'onde : trois coups frappés à une porte.
const onde = [2, 3, 2, 14, 22, 11, 5, 3, 2, 2, 3, 16, 24, 12, 6, 3, 2, 2, 3, 15, 21, 10, 5, 3, 2, 2];

const apercus: Record<string, (c: Couleurs) => ReactNode> = {
  "chat-ou-chien": (c) => (
    <div className="grid gap-3">
      <p className="m-0 text-[13px]" style={{ color: c.discret, fontFamily: AP.mono }}>photo_de_filou.jpg</p>
      <Jauge c={c} label="Chien" part={0.97} />
      <Jauge c={c} label="Chat" part={0.03} />
      <p className="m-0 text-[15px] font-semibold" style={{ color: c.texte }}>Chien, sûr à 97 %</p>
    </div>
  ),
  "ou-passe-mon-argent": (c) => (
    <div className="grid gap-1">
      <Ligne c={c} gauche="CB LIDL 2304 PARIS" droite="Courses" />
      <Ligne c={c} gauche="PRLV SEPA BOUYGUES" droite="Abonnements" />
      <Ligne c={c} gauche="CB SNCF CONNECT" droite="Transport" />
      <Ligne c={c} gauche="Total courses du mois" droite="153,25 €" marque />
    </div>
  ),
  "que-cuisiner-ce-soir": (c) => (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-1.5">
        {["œufs", "lait", "farine", "beurre"].map((i) => <Pastille key={i} c={c}>{i}</Pastille>)}
      </div>
      <p className="m-0 text-[15px] font-semibold" style={{ color: c.texte }}>Crêpes, 80 % de ressemblance</p>
      <p className="m-0 text-[13px]" style={{ color: c.discret }}>Il manque : sucre</p>
    </div>
  ),
  "reperer-la-depense-suspecte": (c) => (
    <div className="grid gap-1">
      <Ligne c={c} gauche="CB LIDL" droite="46,01 €" />
      <Ligne c={c} gauche="CB LIDL" droite="412,60 €" marque />
      <Ligne c={c} gauche="PRLV EDF" droite="78,00 €" />
      <p className="m-0 mt-2 px-3 text-[13px]" style={{ color: c.discret }}>8,7 fois le montant habituel</p>
    </div>
  ),
  "reconnaitre-un-son": (c) => (
    <div className="grid gap-3">
      <svg viewBox="0 0 208 52" className="w-full h-[52px]" preserveAspectRatio="none">
        {onde.map((h, i) => (
          <rect key={i} x={i * 8 + 1} y={26 - h} width={5} height={h * 2} rx={2.5} fill={h > 9 ? c.fort : c.discret} opacity={h > 9 ? 1 : 0.55} />
        ))}
      </svg>
      <div className="flex flex-wrap gap-1.5">
        <Pastille c={c} marque>On frappe à la porte</Pastille>
        <Pastille c={c}>aboiement</Pastille>
        <Pastille c={c}>réveil</Pastille>
      </div>
    </div>
  ),
  "interroger-ses-documents": (c) => (
    <div className="grid gap-3">
      <p className="m-0 text-[14px] font-semibold" style={{ color: c.texte }}>« Combien de temps pour me rétracter ? »</p>
      <p className="m-0 text-[13px] leading-[1.55]" style={{ color: c.discret }}>
        …le client peut renoncer à sa commande.{" "}
        <span className="rounded-[4px] px-1 py-0.5" style={{ backgroundColor: c.marque, color: c.marqueTexte, fontWeight: 600 }}>
          Il dispose de quatorze jours après la livraison
        </span>{" "}
        pour renvoyer l&apos;article…
      </p>
      <p className="m-0 text-[12px]" style={{ color: c.discret }}>contrat.pdf, page 4</p>
    </div>
  ),
};

/** `fond` remplace la couleur de fond du ton, pour poser l'aperçu sur une carte blanche. */
export default function ProjetApercu({ slug, ton = "clair", fond, className = "" }: { slug: string; ton?: Ton; fond?: string; className?: string }) {
  const c = fond ? { ...tons[ton], fond } : tons[ton];
  const rendu = apercus[slug];
  if (!rendu) return null;

  return (
    <div
      aria-hidden="true"
      className={`rounded-[14px] p-4 h-[176px] flex flex-col justify-center ${className}`}
      style={{ backgroundColor: c.fond }}
    >
      {rendu(c)}
    </div>
  );
}
