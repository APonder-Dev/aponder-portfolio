import { NextResponse } from 'next/server'
import { esc, mailConfigured, mailer } from '@/lib/mailer'
import { getIp, isRateLimited } from '@/lib/rate-limit'
import { site } from '@/content/site'

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }

  if (str(body.website, 200)) return NextResponse.json({ ok: true }) // honeypot

  const mode    = body.mode === 'hiring' ? 'hiring' : 'build'
  const name    = str(body.name, 100)
  const email   = str(body.email, 200)
  const message = str(body.message, 5000)
  const extra = mode === 'hiring'
    ? { Company: str(body.company, 120), Role: str(body.role, 160) }
    : { 'Project type': str(body.projectType, 80), Budget: str(body.budget, 40) }

  if (!name || !email || message.length < 10) return NextResponse.json({ error: 'Please fill in your name, email and a short message.' }, { status: 400 })
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'That email address doesn’t look right.' }, { status: 400 })
  if (isRateLimited(getIp(req), 3, 60 * 60 * 1000)) return NextResponse.json({ error: 'Too many messages. Please try again later or email me directly.' }, { status: 429 })

  if (!mailConfigured()) {
    console.error('[contact] mail is not configured (OUTLOOK_EMAIL / OUTLOOK_PASSWORD)')
    return NextResponse.json({ error: `The form is offline right now. Please email ${site.email}.` }, { status: 503 })
  }

  const label = mode === 'hiring' ? 'Hiring inquiry' : 'Project inquiry'
  const rows = Object.entries({ Name: name, Email: email, ...extra })
    .map(([k, v]) => `<tr><td style="padding:6px 0;color:#7d8a83;width:120px">${k}</td><td style="padding:6px 0;color:#eef4ef">${esc(v || '—')}</td></tr>`)
    .join('')

  try {
    await mailer.sendMail({
      from:    `"aponder.dev" <${process.env.OUTLOOK_EMAIL}>`,
      to:      site.email,
      replyTo: email,
      subject: `[${label}] ${name}${extra.Company ? ` · ${extra.Company}` : ''}`,
      html: `<div style="font-family:ui-monospace,monospace;max-width:600px;margin:auto;padding:24px;background:#0a0f10;color:#eef4ef;border-radius:14px">
        <h2 style="color:#b5f26b;font-size:18px;margin:0 0 18px">${label}</h2>
        <table style="width:100%;border-collapse:collapse">${rows}</table>
        <hr style="border:0;border-top:1px solid #1d2a25;margin:18px 0">
        <p style="white-space:pre-wrap;line-height:1.7;color:#dfe8e2">${esc(message)}</p></div>`,
    })
  } catch (err) {
    console.error('[contact] send failed', err)
    return NextResponse.json({ error: `Couldn’t send right now. Please email ${site.email}.` }, { status: 502 })
  }

  // Confirmation to the sender (best effort)
  mailer.sendMail({
    from:    `"${site.name}" <${process.env.OUTLOOK_EMAIL}>`,
    to:      email,
    subject: `Got your message, ${name.split(' ')[0]}`,
    html: `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:auto;padding:24px;background:#0a0f10;color:#eef4ef;border-radius:14px">
      <h2 style="color:#b5f26b;font-size:18px;margin:0 0 12px">Thanks for reaching out!</h2>
      <p style="color:#b7c2bb;line-height:1.7">Hi ${esc(name.split(' ')[0])}, I got your message and will reply within 24 hours.</p>
      <p style="color:#7d8a83;font-size:13px;margin-top:20px">${esc(site.name)} · <a href="${site.url}" style="color:#b5f26b">${site.domain}</a></p></div>`,
  }).catch(err => console.error('[contact] auto-reply failed', err))

  return NextResponse.json({ ok: true })
}
