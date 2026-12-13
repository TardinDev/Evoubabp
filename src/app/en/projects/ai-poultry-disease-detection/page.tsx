import ProjetPoulesPage from '@/views/ProjetPoulesPage'
import { projetPoulesJsonLd, projetPoulesMetadata } from '@/utils/projetPoulesMeta'

export const metadata = projetPoulesMetadata('en')

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projetPoulesJsonLd('en')) }} />
      <ProjetPoulesPage lang="en" />
    </>
  )
}
