import { NextResponse } from 'next/server'
import { siteConfig } from '@/data/site'
import { validateContact } from '@/lib/contact-schema'

export const runtime = 'nodejs'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5

interface RateLimitStore {
  buckets?: Map<string, number[]>
}

const globalStore = globalThis as typeof globalThis & RateLimitStore
const buckets = globalStore.buckets ?? new Map<string, number[]>()
globalStore.buckets = buckets

function getClientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function checkRateLimit(key: string): boolean {
  const now = Date.now()
  const recent = (buckets.get(key) ?? []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)

  if (recent.length >= RATE_LIMIT_MAX) {
    buckets.set(key, recent)
    return false
  }

  recent.push(now)
  buckets.set(key, recent)

  // Nettoyage simple pour éviter que la Map grossisse sans limite.
  if (buckets.size > 500) {
    for (const [bucketKey, timestamps] of buckets) {
      const alive = timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)
      if (!alive) buckets.delete(bucketKey)
    }
  }

  return true
}

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Requête invalide. Vérifiez les champs et réessayez.' },
      { status: 400 },
    )
  }

  const validation = validateContact(body)

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Corrigez les champs indiqués avant d’envoyer.',
        fields: validation.errors,
      },
      { status: 422 },
    )
  }

  const { data } = validation

  // Pot de miel rempli : on répond comme si tout allait bien, sans envoyer d’e-mail.
  if (data.website) {
    return NextResponse.json({ ok: true })
  }

  if (!checkRateLimit(getClientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Trop de messages envoyés depuis cette connexion. Réessayez dans quelques minutes.',
      },
      { status: 429 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()

  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: 'EMAIL_NOT_CONFIGURED' },
      { status: 503 },
    )
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Khadija <onboarding@resend.dev>'
  const subject = `Portfolio — ${data.subject.replace(/[\r\n]+/g, ' ')}`
  const text = [
    'Nouveau message depuis le portfolio',
    '',
    `Nom : ${data.name}`,
    `E-mail : ${data.email}`,
    `Sujet : ${data.subject}`,
    '',
    data.message,
  ].join('\n')

  const html = `
    <div style="max-width:640px;margin:0 auto;padding:24px;border:1px solid #e5e5ea;border-radius:12px;font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111118;">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#C1121F;">Portfolio · nouveau message</p>
      <h1 style="margin:0 0 20px;font-size:24px;line-height:1.25;">${escapeHtml(data.subject)}</h1>
      <p style="margin:0 0 6px;"><strong>Nom :</strong> ${escapeHtml(data.name)}</p>
      <p style="margin:0 0 6px;"><strong>E-mail :</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:20px 0 8px;"><strong>Message :</strong></p>
      <div style="white-space:pre-wrap;background:#f6f6f8;padding:16px;border-radius:8px;">${escapeHtml(data.message)}</div>
    </div>
  `.trim()

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    })

    if (!response.ok) {
      // Ne jamais journaliser le contenu du message ni la clé API.
      console.error('Resend a refusé l’envoi du message de contact :', response.status)
      return NextResponse.json(
        {
          ok: false,
          error: 'L’envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.',
        },
        { status: 502 },
      )
    }
  } catch (error) {
    console.error('Erreur réseau pendant l’envoi du message de contact.', error)
    return NextResponse.json(
      {
        ok: false,
        error: 'L’envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.',
      },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
