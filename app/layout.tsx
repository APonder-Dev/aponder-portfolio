import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import './globals.css'
import { site } from '@/content/site'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['500', '700', '800'] })
const sans    = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono    = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '500'] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title:       { default: site.seo.title, template: `%s · ${site.name}` },
  description: site.seo.description,
  authors:     [{ name: site.name, url: site.url }],
  creator:     site.name,
  keywords:    ['junior software developer', 'java developer', 'minecraft plugin developer', 'paper plugin developer', 'software development graduate', 'cybersecurity', 'next.js', site.name],
  openGraph: {
    type: 'website', url: site.url, siteName: site.domain,
    title: site.seo.title, description: site.seo.description, locale: 'en_US',
  },
  twitter:  { card: 'summary_large_image', title: site.seo.title, description: site.seo.description },
  robots:   { index: true, follow: true },
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
}

export const viewport: Viewport = { themeColor: '#06090a', width: 'device-width', initialScale: 1 }

// Optional Google Analytics: set NEXT_PUBLIC_GA_ID=G-XXXXXXX in the environment.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const gaOk  = !!GA_ID && /^G-[A-Z0-9]{4,20}$/.test(GA_ID)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <div id="top" aria-hidden />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-primary">Skip to content</a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
        <div className="grain" aria-hidden />
        {gaOk && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  )
}
