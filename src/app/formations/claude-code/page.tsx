import type { Metadata } from 'next'
import ClaudeCodePage from '@/views/ClaudeCodePage'

export const metadata: Metadata = {
  title: 'Formation Claude Code : construire une application avec l\'IA',
  description:
    "Apprenez à coder avec Claude Code en construisant un vrai projet de A à Z : assistant sur vos documents, site de réservation ou site optimisé pour ChatGPT. Standards web 2026, GEO et mise en ligne.",
  alternates: { canonical: '/formations/claude-code' },
}

export default function ClaudeCode() {
  return <ClaudeCodePage />
}
