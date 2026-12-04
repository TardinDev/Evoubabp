import type { Metadata } from 'next'
import BlogPage from '@/views/BlogPage'

export const metadata: Metadata = {
  title: 'Blog technique : React, React Native, Node.js et TypeScript',
  description:
    "Articles sur React, React Native, Node.js et TypeScript : retours d'expérience et bonnes pratiques.",
  alternates: { canonical: '/blog' },
}

export default function Blog() {
  return <BlogPage />
}
