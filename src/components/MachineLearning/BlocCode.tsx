'use client'

import { useState } from "react";
import { AP } from "./appleStyle";

export default function BlocCode({ code }: { code: string }) {
  const [copie, setCopie] = useState(false);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      setCopie(false);
    }
  };

  return (
    <div className="relative mt-5 rounded-[14px] overflow-hidden" style={{ backgroundColor: AP.dark }}>
      <button
        type="button"
        onClick={copier}
        className="absolute top-3 right-3 rounded-full px-3.5 py-1.5 text-[13px] text-white/85 bg-white/10 hover:bg-white/20 border-0 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        aria-label={copie ? "Code copié" : "Copier le code"}
      >
        {copie ? "Copié" : "Copier"}
      </button>
      <pre
        className="overflow-x-auto p-5 pr-24 md:p-6 md:pr-24 text-[13px] leading-[1.7] m-0"
        style={{ color: '#F5F5F7', fontFamily: AP.mono }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
