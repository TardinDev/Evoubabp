import type { Metadata } from 'next'
import HomePage from '@/views/HomePage'
import fr from '@/locales/fr.json'
import { faqJsonLd, HOME_ALTERNATES } from '@/utils/seo'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: HOME_ALTERNATES },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(fr.faq.items, 'fr-FR')) }}
      />
      <HomePage lang="fr" />
    </>
  )
}
