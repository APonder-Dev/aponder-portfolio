import nodemailer from 'nodemailer'

/** SMTP transport. Configure with OUTLOOK_EMAIL / OUTLOOK_PASSWORD (same as before). */
export const mailer = nodemailer.createTransport({
  host:   process.env.SMTP_HOST || 'smtp-mail.outlook.com',
  port:   Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.OUTLOOK_EMAIL,
    pass: process.env.OUTLOOK_PASSWORD,
  },
  tls: { ciphers: 'SSLv3' }, // kept from the previous, working Outlook setup
})

export const mailConfigured = () => !!(process.env.OUTLOOK_EMAIL && process.env.OUTLOOK_PASSWORD)

/** Escape user input before it goes into an HTML email. */
export function esc(s: string) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
}
