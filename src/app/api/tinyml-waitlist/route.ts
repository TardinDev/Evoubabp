import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Liste d'attente de la formation TinyML : chaque inscription est envoyée par email
// à NOTIFY_EMAIL (mêmes variables SMTP que le chatbot). Rien n'est stocké ailleurs.

const ALLOWED_ORIGINS = ['https://evoubap.com', 'https://www.evoubap.com']
const MAX_EMAIL_LENGTH = 254
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/
const MIN_FILL_MS = 1500 // un humain met plus d'une seconde et demie à remplir le champ
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5

// Limite par IP, en mémoire (suffisant pour une instance serverless ; remise à zéro au redémarrage)
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > RATE_MAX
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true
  if (ALLOWED_ORIGINS.includes(origin)) return true
  return process.env.NODE_ENV !== 'production' && origin.startsWith('http://localhost')
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request.headers.get('origin'))) {
    return NextResponse.json({ error: 'origin' }, { status: 403 })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'rate' }, { status: 429 })
  }

  let payload: { email?: unknown; website?: unknown; startedAt?: unknown; language?: unknown }
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  // Anti-spam : champ piège rempli ou formulaire envoyé trop vite → on répond « ok » sans rien faire
  const startedAt = typeof payload.startedAt === 'number' ? payload.startedAt : 0
  if (payload.website || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ success: true })
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, NOTIFY_EMAIL } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !NOTIFY_EMAIL) {
    console.error('tinyml-waitlist: configuration SMTP incomplète')
    return NextResponse.json({ error: 'server' }, { status: 500 })
  }

  const port = SMTP_PORT ? Number(SMTP_PORT) : 465
  const secure = SMTP_SECURE ? SMTP_SECURE !== 'false' : port === 465
  const language = payload.language === 'en' ? 'en' : 'fr'
  const date = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    await transporter.sendMail({
      to: NOTIFY_EMAIL,
      from: SMTP_FROM || SMTP_USER,
      replyTo: email,
      subject: `TinyML - nouvelle inscription : ${email}`,
      text: `Nouvelle inscription à la liste d'attente TinyML.\n\nEmail : ${email}\nLangue : ${language}\nDate : ${date}\n\nÀ prévenir à l'ouverture de la formation.`,
      html: `<p>Nouvelle inscription à la liste d'attente <strong>TinyML</strong>.</p>
<p>Email : <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br>Langue : ${language}<br>Date : ${escapeHtml(date)}</p>
<p>À prévenir à l'ouverture de la formation.</p>`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('tinyml-waitlist: échec de l’envoi', error)
    return NextResponse.json({ error: 'server' }, { status: 500 })
  }
}
