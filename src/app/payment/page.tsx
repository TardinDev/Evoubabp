import type { Metadata } from 'next'
import PaymentPage from '@/views/PaymentPage'

export const metadata: Metadata = {
  title: 'Paiement de la formation',
  description:
    'Paiement sécurisé de la formation Evoubap.',
  alternates: { canonical: '/payment' },
  robots: { index: false, follow: false },
}

export default function Payment() {
  return <PaymentPage />
}
