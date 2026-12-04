import type { Metadata } from 'next'
import CGUPage from '@/views/CGUPage'

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",
  description:
    "Conditions générales d'utilisation du site Evoubap.",
  alternates: { canonical: '/cgu' },
}

export default function CGU() {
  return <CGUPage />
}
