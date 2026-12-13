import type { Metadata } from 'next'
import HomePage from '@/views/HomePage'
import en from '@/locales/en.json'
import { faqJsonLd, HOME_ALTERNATES } from '@/utils/seo'

const TITLE = 'Davy Tardin · Freelance AI, Web and Mobile Developer'
const DESCRIPTION =
  'Freelance AI developer working remotely with clients in the US, Canada and French-speaking Africa: custom AI (computer vision, forecasting, assistants), web and mobile apps, AI training.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'freelance AI developer',
    'custom AI development',
    'computer vision developer',
    'AI developer Canada',
    'AI developer USA',
    'machine learning freelancer',
    'React Native developer',
    'Next.js developer',
  ],
  alternates: { canonical: '/en', languages: HOME_ALTERNATES },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['en_CA', 'fr_FR'],
    url: 'https://evoubap.com/en',
    siteName: 'Evoubap',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function HomeEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(en.faq.items, 'en-US')) }}
      />
      <HomePage lang="en" />
    </>
  )
}
