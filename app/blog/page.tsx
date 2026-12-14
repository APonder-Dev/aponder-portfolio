import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/ui/Reveal'
import { getPosts } from '@/lib/posts'

export const metadata: Metadata = { title: 'Blog', description: 'Notes on Java, backend systems and building game-server software.', alternates: { canonical: '/blog' } }

const fmt = (d: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : ''

export default function BlogIndex() {
  const posts = getPosts()
  return (
    <>
      <Nav showBlog />
      <main id="main" className="container-x pt-40 pb-28">
        <Reveal>
          <span className="eyebrow">Writing</span>
          <h1 className="h-display mt-5 text-[64px] sm:text-[110px]">Notes from <span className="accent">the build.</span></h1>
        </Reveal>
        {posts.length === 0 ? (
          <p className="mt-16 text-[18px] text-ink-2">No posts yet. Check back soon.</p>
        ) : (
          <ul className="mt-16 divide-y divide-line border-y border-line">
            {posts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.04} y={14}>
                <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-8 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono text-[12px] text-ink-3 sm:col-span-2">{fmt(p.date)}</span>
                  <span className="sm:col-span-8">
                    <span className="block font-display text-[26px] sm:text-[32px] font-bold tracking-tight transition-colors group-hover:text-lime">{p.title}</span>
                    {p.draft && <span className="mt-2 inline-block rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300">Draft · only visible in dev</span>}
                    {p.excerpt && <span className="mt-2 block text-[15.5px] text-ink-2">{p.excerpt}</span>}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[12px] text-ink-3 sm:col-span-2 sm:justify-end">
                    {p.readMins} min <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  )
}
