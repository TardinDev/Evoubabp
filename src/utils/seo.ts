// Versions linguistiques de l'accueil, pour les balises hreflang et le sitemap.
export const HOME_ALTERNATES = {
  fr: '/',
  'fr-GA': '/',
  'fr-CI': '/',
  'fr-CA': '/',
  en: '/en',
  'en-US': '/en',
  'en-CA': '/en',
  'x-default': '/',
}

// Données structurées FAQ : reprennent mot pour mot la FAQ visible sur la page.
export const faqJsonLd = (items: { q: string; a: string }[], inLanguage: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage,
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
})
