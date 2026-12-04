import type { Metadata } from 'next'
import PolitiqueConfidentialitePage from '@/views/PolitiqueConfidentialitePage'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Comment Evoubap collecte, utilise et protège vos données personnelles.',
  alternates: { canonical: '/politique-confidentialite' },
}

export default function PolitiqueConfidentialite() {
  return <PolitiqueConfidentialitePage />
}
