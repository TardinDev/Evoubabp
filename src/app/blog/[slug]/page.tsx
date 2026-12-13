import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { blogArticles } from '@/data/blogArticles'
import BlogArticlePage from '@/views/BlogArticlePage'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = blogArticles.find((a) => a.slug === slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.metaDescription,
    keywords: article.keywords.split(',').map((k) => k.trim()),
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.metaDescription,
      url: `https://evoubap.com/blog/${article.slug}`,
      publishedTime: article.date,
      authors: ['Davy Tardin'],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.metaDescription },
  }
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params
  const article = blogArticles.find((a) => a.slug === slug)
  if (!article) notFound()
  return <BlogArticlePage slug={slug} />
}
