import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import MachineLearningProjetPage from '@/views/MachineLearningProjetPage'
import { cheminProjet, projets, trouverProjet } from '@/data/ml'

type Props = { params: Promise<{ projet: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projets.map((p) => ({ projet: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projet = trouverProjet((await params).projet)
  if (!projet) return {}
  return {
    title: `Projet machine learning ${projet.numero} : ${projet.title.replace(/ \?$/, "")}`,
    description: projet.description,
    alternates: { canonical: cheminProjet(projet) },
  }
}

export default async function Page({ params }: Props) {
  const projet = trouverProjet((await params).projet)
  if (!projet) notFound()
  return <MachineLearningProjetPage projet={projet} />
}
