import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BlockArt from '@/components/BlockArt'
import Reveal from '@/components/ui/Reveal'
import { getProject, projects } from '@/content/projects'
import { getPosts } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  return { title: p.name, description: `${p.tagline} ${p.summary}`, alternates: { canonical: `/projects/${p.slug}` } }
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const idx = projects.indexOf(p)
  const next = projects[(idx + 1) % projects.length]

  return (
    <>
      <Nav showBlog={getPosts().length > 0} />
      <main id="main">
        {/* Header */}
        <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
          <div className="absolute inset-0 opacity-60">
            <BlockArt seed={p.slug} color={p.color} cols={48} rows={18} className="absolute inset-x-0 bottom-0 h-full w-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/80 to-bg" />
          <div className="relative container-x">
            <Link href="/#work" className="inline-flex items-center gap-2 font-mono text-[12px] text-ink-3 hover:text-ink">
              <ArrowLeft size={14} /> All work
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[12px] text-ink-3">
              <span>{p.kind}</span>
              <span className="text-ink-4">·</span>
              <span className="inline-flex items-center gap-1.5">{p.status === 'Open source' ? <Github size={12} /> : <Lock size={11} />}{p.status}</span>
            </div>
            <h1 className="h-display mt-5 text-[64px] sm:text-[110px] lg:text-[140px]">{p.name}</h1>
            <p className="mt-5 max-w-[760px] text-[22px] sm:text-[28px] font-medium leading-snug" style={{ color: p.color }}>{p.tagline}</p>
          </div>
        </section>

        {/* Body */}
        <section className="container-x grid gap-14 pb-28 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="card lg:sticky lg:top-28 overflow-hidden">
              <div className="border-b border-line p-6">
                <div className="h-display text-[56px]" style={{ color: p.color }}>{p.metric.value}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{p.metric.label}</div>
              </div>
              <div className="p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Stack</div>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map(s => <span key={s} className="chip">{s}</span>)}</div>
              </div>
              <div className="flex flex-col gap-2 border-t border-line p-6">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-primary"><Github size={16} /> View source</a>
                )}
                <Link href="/#contact" className="btn-ghost">Want something like this? <ArrowUpRight size={15} /></Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-16">
            <Reveal>
              <h2 className="eyebrow">Overview</h2>
              <p className="mt-5 text-[20px] sm:text-[24px] leading-[1.55] text-ink">{p.summary}</p>
            </Reveal>

            {p.highlights && (
              <Reveal>
                <h2 className="eyebrow">What it does</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {p.highlights.map((h, i) => (
                    <li key={h} className="card p-5 text-[15px] leading-relaxed text-ink-2">
                      <span className="mb-3 block font-mono text-[11px]" style={{ color: p.color }}>{String(i + 1).padStart(2, '0')}</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {p.architecture && (
              <Reveal>
                <h2 className="eyebrow">Architecture</h2>
                <div className="card mt-6 p-7 sm:p-9">
                  <p className="text-[17px] leading-[1.8] text-ink-2">{p.architecture}</p>
                </div>
              </Reveal>
            )}

            {!p.highlights && !p.architecture && (
              <Reveal>
                <div className="card p-7 text-[16px] leading-relaxed text-ink-2">
                  This was private client work, so the detailed write-up stays off the public site. Happy to walk through the architecture in an interview or call.
                </div>
              </Reveal>
            )}

            {/* Next project */}
            <Link href={`/projects/${next.slug}`} className="card group flex items-center justify-between gap-6 p-7 transition-colors hover:border-white/20">
              <span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">Next project</span>
                <span className="mt-2 block font-display text-[32px] font-bold tracking-tight">{next.name}</span>
              </span>
              <ArrowRight size={28} className="text-ink-3 transition-transform group-hover:translate-x-1 group-hover:text-lime" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
