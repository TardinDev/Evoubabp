import type { Metadata } from 'next'
import NotFoundPage from '@/views/NotFoundPage'

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return <NotFoundPage />
}
