import type { Metadata } from 'next'
import AiProjectsPage from '@/views/AiProjectsPage'

const TITLE = 'Custom AI: 10 AI projects that help people'
const DESCRIPTION =
  'Farming, agriculture, health, transport, retail, finance: ten AI systems designed by Davy Tardin, each built around a concrete problem and the people it helps.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/en/custom-ai', languages: { fr: '/ia-sur-mesure', en: '/en/custom-ai', 'x-default': '/ia-sur-mesure' } },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: 'https://evoubap.com/en/custom-ai', locale: 'en_US', siteName: 'Evoubap' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return <AiProjectsPage lang="en" />
}
