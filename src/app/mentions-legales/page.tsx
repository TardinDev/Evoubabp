import type { Metadata } from 'next'
import MentionsLegalesPage from '@/views/MentionsLegalesPage'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales du site Evoubap.',
  alternates: { canonical: '/mentions-legales' },
}

export default function MentionsLegales() {
  return <MentionsLegalesPage />
}
