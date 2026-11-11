import type { Metadata } from 'next'
import JarvisPage from '@/views/JarvisPage'

export const metadata: Metadata = {
  title: 'Formation : avoir son propre Jarvis sur son PC ou son Mac',
  description:
    "Installez votre assistant IA personnel et apprenez-lui quatre missions : brief du matin, rangement automatique, lecture de documents, compte rendu de réunion. Le tout en local sur votre machine.",
  alternates: { canonical: '/formations/jarvis' },
}

export default function Jarvis() {
  return <JarvisPage />
}
