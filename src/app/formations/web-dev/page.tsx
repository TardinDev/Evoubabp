import type { Metadata } from 'next'
import WebDevPage from '@/views/WebDevPage'

export const metadata: Metadata = {
  title: 'Formation développement web moderne : React et TypeScript',
  description:
    'Construisez une application e-commerce ou un assistant IA avec React et TypeScript, étape par étape.',
  alternates: { canonical: '/formations/web-dev' },
}

export default function WebDev() {
  return <WebDevPage />
}
