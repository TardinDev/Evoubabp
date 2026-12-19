import type { MetadataRoute } from 'next'
import { projets, cheminProjet } from '@/data/ml'
import { blogArticles } from '@/data/blogArticles'
import { HOME_ALTERNATES } from '@/utils/seo'
import { projetPoulesAlternates } from '@/utils/projetPoulesMeta'

const BASE = 'https://evoubap.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly',
  ) => ({ url: `${BASE}${path}`, lastModified: now, changeFrequency, priority })

  const homeLanguages = Object.fromEntries(
    Object.entries(HOME_ALTERNATES).map(([lang, path]) => [lang, `${BASE}${path === '/' ? '' : path}`]),
  )

  const poulesLanguages = Object.fromEntries(
    Object.entries(projetPoulesAlternates).map(([lang, path]) => [lang, `${BASE}${path}`]),
  )

  return [
    { ...page('/', 1, 'weekly'), alternates: { languages: homeLanguages } },
    { ...page('/en', 1, 'weekly'), alternates: { languages: homeLanguages } },
    { ...page(projetPoulesAlternates.fr, 0.9), alternates: { languages: poulesLanguages } },
    { ...page(projetPoulesAlternates.en, 0.9), alternates: { languages: poulesLanguages } },
    { ...page('/ia-sur-mesure', 0.9), alternates: { languages: { fr: `${BASE}/ia-sur-mesure`, en: `${BASE}/en/custom-ai` } } },
    { ...page('/en/custom-ai', 0.9), alternates: { languages: { fr: `${BASE}/ia-sur-mesure`, en: `${BASE}/en/custom-ai` } } },
    page('/formations', 0.9, 'weekly'),
    page('/formations/jarvis', 0.8),
    page('/formations/claude-code', 0.8),
    page('/formations/machine-learning', 0.8),
    ...projets.map((p) => page(cheminProjet(p), 0.7)),
    page('/formations/web-dev', 0.7),
    page('/formations/mobile', 0.7),
    page('/machine-learning', 0.8),
    page('/blog', 0.7, 'weekly'),
    ...blogArticles.map((a) => page(`/blog/${a.slug}`, 0.6)),
    page('/mentions-legales', 0.2, 'yearly'),
    page('/politique-confidentialite', 0.2, 'yearly'),
    page('/cgu', 0.2, 'yearly'),
  ]
}
