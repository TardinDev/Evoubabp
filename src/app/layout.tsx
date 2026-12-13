import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import VisitNotifier from '@/components/VisitNotifier'
import CookieConsent from '@/components/Analytics/CookieConsent'
import './globals.css'

const SITE_TITLE = 'Davy Tardin · Développeur IA, web et mobile freelance'
const SITE_DESCRIPTION =
  "Développeur IA freelance pour le Gabon, la Côte d'Ivoire, le Canada et les États-Unis : IA sur mesure (vision par ordinateur, prédiction, assistants), applications web et mobiles, formations IA."

const COUNTRIES = [
  { '@type': 'Country', name: 'Gabon' },
  { '@type': 'Country', name: "Côte d'Ivoire" },
  { '@type': 'Country', name: 'Canada' },
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'France' },
]

const SAME_AS = [
  'https://www.linkedin.com/in/davy-tardin-11a7a1159/',
  'https://github.com/TardinDev',
  'https://www.youtube.com/@tardindavy',
]

export const metadata: Metadata = {
  metadataBase: new URL('https://evoubap.com'),
  title: {
    default: SITE_TITLE,
    template: '%s | Evoubap',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'développeur IA freelance',
    'développeur IA Gabon',
    "développeur IA Côte d'Ivoire",
    'développement IA sur mesure',
    'vision par ordinateur',
    'IA agriculture Afrique',
    'développeur application mobile Gabon',
    'AI developer freelance',
    'computer vision developer',
    'React Native',
    'Next.js',
  ],
  authors: [{ name: 'Davy Tardin', url: 'https://evoubap.com' }],
  creator: 'Davy Tardin',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['fr_CA', 'en_US', 'en_CA'],
    url: 'https://evoubap.com/',
    siteName: 'Evoubap',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: '/evoubap-logos/evoubap-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/evoubap-logos/evoubap-icon.svg',
    apple: '/evoubap-logos/evoubap-icon.svg',
  },
  // Codes de vérification Google Search Console et Bing Webmaster Tools,
  // à renseigner dans les variables d'environnement Vercel.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    'ai-content-declaration':
      'Ce site est le portfolio professionnel de Davy Tardin, développeur IA, web et mobile. Il propose des formations en IA et en développement web et mobile.',
    'theme-color': '#4b0082',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://evoubap.com/#person',
      name: 'Davy Tardin',
      url: 'https://evoubap.com',
      image: 'https://evoubap.com/images/tardin.png',
      jobTitle: 'Développeur IA, web et mobile',
      description:
        "Développeur freelance : IA sur mesure (vision par ordinateur, prédiction, assistants), applications web et mobiles en React, React Native et Node.js. Travaille à distance pour des clients au Gabon, en Côte d'Ivoire, au Canada, aux États-Unis et en France.",
      knowsAbout: [
        'Intelligence artificielle',
        'Machine Learning',
        'Vision par ordinateur',
        'Deep Learning',
        'Python',
        'PyTorch',
        'OpenCV',
        'IA embarquée',
        'React',
        'React Native',
        'Next.js',
        'Node.js',
        'TypeScript',
        'Mobile Money',
      ],
      knowsLanguage: ['fr', 'en'],
      worksFor: { '@id': 'https://evoubap.com/#organization' },
      sameAs: SAME_AS,
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://evoubap.com/#service',
      name: 'Evoubap · Développement IA, web et mobile',
      url: 'https://evoubap.com',
      image: 'https://evoubap.com/opengraph-image',
      description: SITE_DESCRIPTION,
      provider: { '@id': 'https://evoubap.com/#person' },
      areaServed: COUNTRIES,
      availableLanguage: ['French', 'English'],
      email: 'tardindavy@gmail.com',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: "Développement d'IA sur mesure",
              description:
                'Vision par ordinateur, prédiction, détection d\'anomalies et assistants IA entraînés sur vos données',
              areaServed: COUNTRIES,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Applications web et SaaS',
              description: 'Applications web de bout en bout avec Next.js, React et Node.js',
              areaServed: COUNTRIES,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Applications mobiles iOS et Android',
              description: 'Applications React Native et Expo, avec IA embarquée et paiement Mobile Money',
              areaServed: COUNTRIES,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Formations IA et développement',
              description: 'Jarvis, Claude Code, machine learning, développement web et mobile',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://evoubap.com/#website',
      url: 'https://evoubap.com',
      name: 'Evoubap',
      description: 'Portfolio et formations de Davy Tardin, développeur IA, web et mobile',
      publisher: { '@id': 'https://evoubap.com/#organization' },
      inLanguage: 'fr-FR',
    },
    {
      '@type': 'Organization',
      '@id': 'https://evoubap.com/#organization',
      name: 'Evoubap',
      url: 'https://evoubap.com',
      logo: 'https://evoubap.com/evoubap-logos/evoubap-icon.svg',
      founder: { '@id': 'https://evoubap.com/#person' },
      description: 'Evoubap : IA sur mesure, applications web et mobiles, formations',
      sameAs: SAME_AS,
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
          <VisitNotifier />
          {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  )
}
