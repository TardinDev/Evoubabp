import type { Metadata } from 'next'
import MachineLearningPage from '@/views/MachineLearningPage'

export const metadata: Metadata = {
  title: 'Formation machine learning pour débutants : 6 projets guidés',
  description:
    "Apprenez le machine learning sans prérequis : le principe expliqué simplement, puis six projets guidés dans Google Colab : ranger ses dépenses bancaires, repérer un prélèvement en double, reconnaître un son, interroger ses PDF. Puis la mise en ligne gratuite avec Gradio et Hugging Face Spaces.",
  alternates: { canonical: '/formations/machine-learning' },
}

export default function MachineLearning() {
  return <MachineLearningPage />
}
