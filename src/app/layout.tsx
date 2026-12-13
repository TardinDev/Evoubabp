import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import VisitNotifier from '@/components/VisitNotifier'
import CookieConsent from '@/components/Analytics/CookieConsent'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://evoubap.com'),
  title: {
    default: 'Davy Tardin — Développeur IA, web et mobile à Paris',
    template: '%s | Evoubap',
  },
  description:
    'Développeur freelance à Paris. Je crée des IA sur mesure (vision par ordinateur, assistants, machine learning) et des applications web et mobiles en React, React Native et Node.js. Formations IA et développement.',
  keywords: [
    'développeur IA Paris',
    'développement IA sur mesure',
    'vision par ordinateur',
    'développeur React Paris',
    'React Native freelance',
    'TypeScript',
    'Node.js',
    'freelance',
    'Paris',
    'développeur full-stack',
    'applications mobiles',
    'applications web',
  ],
  authors: [{ name: 'Davy Tardin' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://evoubap.com/',
    siteName: 'Evoubap',
    title: 'Davy Tardin — Développeur IA, web et mobile à Paris',
    description:
      'Développeur freelance à Paris. Je crée des IA sur mesure (vision par ordinateur, assistants, machine learning) et des applications web et mobiles en React, React Native et Node.js. Formations IA et développement.',
    images: [{ url: '/evoubapfavicon.jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Davy Tardin — Développeur IA, web et mobile à Paris',
    description:
      'Développeur freelance à Paris : IA sur mesure, applications web et mobiles, formations IA et développement.',
    images: ['/evoubapfavicon.jpeg'],
  },
  icons: {
    icon: [
      { url: '/evoubap-logos/evoubap-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/evoubap-logos/evoubap-icon.svg',
    apple: '/evoubap-logos/evoubap-icon.svg',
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
      jobTitle: 'Développeur IA, web et mobile',
      description:
        'Développeur freelance à Paris : IA sur mesure, applications web et mobiles en React, React Native et Node.js.',
      knowsAbout: [
        'React',
        'React Native',
        'Node.js',
        'TypeScript',
        'Machine Learning',
        'Vision par ordinateur',
        'Python',
        'PyTorch',
        'Docker',
        'Spring Boot',
        'Tailwind CSS',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Paris',
        addressRegion: 'Île-de-France',
        addressCountry: 'FR',
      },
      worksFor: { '@type': 'Organization', name: 'Freelance' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services de développement',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Développement d\'IA sur mesure',
              description:
                'Modèles de vision par ordinateur, de prédiction et assistants IA entraînés sur vos données',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Développement React & React Native',
              description:
                'Création d\'applications web et mobiles avec React et React Native',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Développement Backend Node.js',
              description:
                'APIs REST et microservices avec Node.js et TypeScript',
            },
          },
        ],
      },
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://evoubap.com/#website',
      url: 'https://evoubap.com',
      name: 'Evoubap',
      description:
        'Portfolio et formations de Davy Tardin, développeur IA, web et mobile',
      publisher: { '@id': 'https://evoubap.com/#organization' },
      inLanguage: 'fr-FR',
    },
    {
      '@type': 'Organization',
      '@id': 'https://evoubap.com/#organization',
      name: 'Evoubap',
      url: 'https://evoubap.com',
      founder: { '@id': 'https://evoubap.com/#person' },
      description:
        'Evoubap — IA sur mesure, applications web et mobiles, formations',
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
