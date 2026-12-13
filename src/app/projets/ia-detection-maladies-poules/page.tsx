import ProjetPoulesPage from '@/views/ProjetPoulesPage'
import { projetPoulesJsonLd, projetPoulesMetadata } from '@/utils/projetPoulesMeta'

export const metadata = projetPoulesMetadata('fr')

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projetPoulesJsonLd('fr')) }} />
      <ProjetPoulesPage lang="fr" />
    </>
  )
}
