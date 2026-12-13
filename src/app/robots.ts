import type { MetadataRoute } from 'next'

// Les robots des moteurs de recherche IA (ChatGPT, Claude, Perplexity, Gemini…)
// sont autorisés explicitement : le site doit pouvoir être cité dans leurs réponses.
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/payment'] },
      { userAgent: AI_BOTS, allow: '/', disallow: ['/api/', '/payment'] },
    ],
    sitemap: 'https://evoubap.com/sitemap.xml',
    host: 'https://evoubap.com',
  }
}
