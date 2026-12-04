import type { Metadata } from 'next'
import MobileFormationPage from '@/views/MobileFormationPage'

export const metadata: Metadata = {
  title: 'Formation développement mobile avec React Native',
  description:
    'Apprenez à créer des applications mobiles iOS et Android avec React Native et Expo, projet par projet.',
  alternates: { canonical: '/formations/mobile' },
}

export default function MobileFormation() {
  return <MobileFormationPage />
}
