import type { Metadata } from 'next'
import { PROJET_POULES_PATHS, projetPoules } from '@/data/projetPoules'

const BASE = 'https://evoubap.com'

export const projetPoulesAlternates = {
  fr: PROJET_POULES_PATHS.fr,
  en: PROJET_POULES_PATHS.en,
  'x-default': PROJET_POULES_PATHS.fr,
}

export function projetPoulesMetadata(lang: 'fr' | 'en'): Metadata {
  const c = projetPoules[lang]
  const url = `${BASE}${PROJET_POULES_PATHS[lang]}`
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: PROJET_POULES_PATHS[lang], languages: projetPoulesAlternates },
    openGraph: {
      type: 'article',
      url,
      title: c.meta.title,
      description: c.meta.description,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      images: [{ url: '/images/projets/poules/detection-poules.webp', width: 1600, height: 1067, alt: c.hero.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: c.meta.title, description: c.meta.description, images: ['/images/projets/poules/detection-poules.webp'] },
  }
}

export function projetPoulesJsonLd(lang: 'fr' | 'en') {
  const c = projetPoules[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.meta.title,
    description: c.meta.description,
    inLanguage: lang,
    url: `${BASE}${PROJET_POULES_PATHS[lang]}`,
    image: `${BASE}/images/projets/poules/detection-poules.webp`,
    author: { '@type': 'Person', name: 'Davy Tardin', url: BASE },
    about: ['Computer vision', 'Poultry disease detection', 'Laying hens'],
  }
}
