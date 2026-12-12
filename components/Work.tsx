'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Lock } from 'lucide-react'
import { featured, others } from '@/content/projects'
import SectionHead from './ui/SectionHead'
import Reveal from './ui/Reveal'
import BlockArt from './BlockArt'

export default function Work() {
  const [active, setActive] = useState(0)
  const p = featured[active]

  return (
    <section id="work" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHead
          eyebrow="Selected work"
          title="Things I've"
          accent="shipped."
          aside={<>Plugins running on live servers, two of them open source. Hover a project to preview it, or open the full write-up.</>}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Index */}
          <ol className="lg:col-span-7 border-t border-line">
            {featured.map((proj, i) => {
              const on = i === active
              return (
                <li key={proj.slug} className="border-b border-line">
                  <Link
                    href={`/projects/${proj.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative grid grid-cols-[44px_1fr_auto] items-center gap-4 py-6 sm:py-7 outline-none"
                  >
                    {/* active bar */}
                    <motion.span
                      aria-hidden
                      className="absolute left-0 top-0 h-full w-[3px] origin-top"
                      style={{ background: proj.color }}
                      initial={false}
                      animate={{ scaleY: on ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <span className={`pl-4 font-mono text-[12px] transition-colors ${on ? 'text-ink' : 'text-ink-4'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display font-extrabold tracking-[-0.035em] leading-none transition-all duration-500 text-[34px] sm:text-[52px] ${on ? 'translate-x-2' : 'text-ink-3 group-hover:text-ink-2'}`}
                        style={on ? { color: proj.color } : undefined}
                      >
                        {proj.name}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-ink-3">
                        <span>{proj.kind}</span>
                        <span className="inline-flex items-center gap-1.5">
                          {proj.status === 'Open source' ? <Github size={11} className="text-lime" /> : <Lock size={10} />}
                          {proj.status}
                        </span>
                      </span>
                      {/* Mobile: inline detail for the active row */}
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            className="block overflow-hidden lg:hidden"
                            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          >
                            <span className="block pt-4 text-[15px] leading-relaxed text-ink-2">{proj.tagline}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <ArrowUpRight
                      size={26}
                      className={`transition-all duration-300 ${on ? 'text-ink rotate-0' : 'text-ink-4 rotate-45'}`}
                    />
                  </Link>
                </li>
              )
            })}
          </ol>

          {/* Preview (desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="card overflow-hidden"
                >
                  <div className="relative h-[230px] overflow-hidden border-b border-line bg-[#080c0d]">
                    <BlockArt seed={p.slug} color={p.color} className="absolute inset-0 h-full w-full" />
                    <div className="absolute left-5 top-5 rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 backdrop-blur-md">
                      <div className="h-display text-[34px]" style={{ color: p.color }}>{p.metric.value}</div>
                      <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">{p.metric.label}</div>
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-[19px] font-medium leading-snug text-ink">{p.tagline}</p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{p.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.stack.map(s => <span key={s} className="chip">{s}</span>)}
                    </div>
                    <div className="mt-6 flex items-center gap-3">
                      <Link href={`/projects/${p.slug}`} className="btn-primary !py-2.5 !text-[13px]">Read the write-up <ArrowUpRight size={15} /></Link>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-2 hover:text-ink link-u">
                          <Github size={14} /> Source
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* More builds */}
        <Reveal className="mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-[22px] font-bold tracking-tight">More builds</h3>
            <span className="font-mono text-[12px] text-ink-3">mostly private work for server owners</span>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map(o => (
              <li key={o.slug}>
                <Link href={`/projects/${o.slug}`} className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.02] py-2 pl-3 pr-4 text-[14px] text-ink-2 transition hover:border-white/20 hover:text-ink">
                  <span className="h-2 w-2 rounded-[2px]" style={{ background: o.color }} />
                  {o.name}
                  <span className="text-ink-4 group-hover:text-ink-3">· {o.kind}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
