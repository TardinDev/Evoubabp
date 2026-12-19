import type { Metadata } from 'next'
import AiProjectsPage from '@/views/AiProjectsPage'

const TITLE = "IA sur mesure : 10 projets d'IA au service des gens"
const DESCRIPTION =
  "Élevage, agriculture, santé, transport, commerce, finance : dix systèmes d'IA conçus par Davy Tardin, chacun autour d'un problème concret et des personnes qu'il aide."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ia-sur-mesure', languages: { fr: '/ia-sur-mesure', en: '/en/custom-ai', 'x-default': '/ia-sur-mesure' } },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: 'https://evoubap.com/ia-sur-mesure', locale: 'fr_FR', siteName: 'Evoubap' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return <AiProjectsPage lang="fr" />
}
