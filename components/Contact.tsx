'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Check, Copy, Github, Hammer, Linkedin, Loader2, Mail, MessageCircle } from 'lucide-react'
import { site } from '@/content/site'
import Reveal from './ui/Reveal'

type Mode = 'hiring' | 'build'

const field = 'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 text-[15px] text-ink placeholder:text-ink-4 outline-none transition focus:border-lime/50 focus:bg-white/[0.05] focus:ring-4 focus:ring-lime/10'
const label = 'mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3'

export default function Contact() {
  const [mode, setMode] = useState<Mode>('hiring')
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, mode }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Something went wrong.')
      setState('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setState('error')
    }
  }

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ }
  }

  return (
    <section id="contact" className="relative py-28 sm:py-36 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute -bottom-60 -left-40 h-[600px] w-[600px] rounded-full bg-lime/[0.07] blur-[140px]" />
      <div className="relative container-x grid gap-14 lg:grid-cols-12">
        {/* Left */}
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">Contact</span>
          <h2 className="h-display mt-5 text-[56px] sm:text-[88px]">
            Let&apos;s build<br /><span className="accent">something.</span>
          </h2>
          <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-ink-2">
            Whether you&apos;re hiring for a team or need a build shipped, I reply to every message within 24 hours.
          </p>

          <div className="mt-10 space-y-2">
            <button onClick={copyEmail} className="group flex w-full items-center justify-between rounded-2xl border border-line bg-white/[0.03] px-5 py-4 text-left transition hover:border-lime/30">
              <span className="flex items-center gap-3">
                <Mail size={18} className="text-lime" />
                <span className="text-[16px] text-ink">{site.email}</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-3 group-hover:text-lime">
                {copied ? <><Check size={13} /> copied</> : <><Copy size={13} /> copy</>}
              </span>
            </button>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-line bg-white/[0.03] px-5 py-4 transition hover:border-lime/30">
              <span className="flex items-center gap-3"><Github size={18} className="text-lime" /><span className="text-[16px] text-ink">github.com/APonder-Dev</span></span>
              <ArrowUpRight size={16} className="text-ink-3 group-hover:text-lime" />
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl border border-line bg-white/[0.03] px-5 py-4 transition hover:border-lime/30">
              <span className="flex items-center gap-3"><Linkedin size={18} className="text-lime" /><span className="text-[16px] text-ink">linkedin.com/in/aponderdev</span></span>
              <ArrowUpRight size={16} className="text-ink-3 group-hover:text-lime" />
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] px-5 py-4">
              <MessageCircle size={18} className="text-lime" />
              <span className="text-[16px] text-ink">Discord: <span className="font-mono text-ink-2">{site.socials.discord}</span></span>
            </div>
            {site.calUrl && (
              <a href={site.calUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">Book a call <ArrowUpRight size={16} /></a>
            )}
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="card p-6 sm:p-9 bg-bg-2/80 backdrop-blur-xl">
            <AnimatePresence mode="wait">
              {state === 'sent' ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[440px] flex-col items-center justify-center text-center">
                  <div className="grid grid-cols-3 gap-1">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <motion.span key={i} initial={{ scale: 0, y: -20 }} animate={{ scale: 1, y: 0 }} transition={{ delay: i * 0.05, type: 'spring', stiffness: 300, damping: 15 }}
                        className="h-6 w-6 rounded-[4px]" style={{ background: i % 2 ? '#3ee0a1' : '#b5f26b' }} />
                    ))}
                  </div>
                  <h3 className="h-display mt-8 text-[40px]">Message sent.</h3>
                  <p className="mt-3 max-w-[360px] text-[16px] text-ink-2">Thanks for reaching out. I&apos;ll get back to you within a day. A confirmation is on its way to your inbox.</p>
                  <button onClick={() => setState('idle')} className="btn-ghost mt-8">Send another</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {/* Mode toggle */}
                  <div role="tablist" aria-label="Reason for contact" className="relative grid grid-cols-2 rounded-2xl border border-line bg-white/[0.03] p-1">
                    {([['hiring', "I'm hiring", Briefcase], ['build', 'I need a build', Hammer]] as const).map(([m, text, Icon]) => (
                      <button
                        key={m} type="button" role="tab" aria-selected={mode === m}
                        onClick={() => setMode(m)}
                        className={`relative isolate flex items-center justify-center gap-2 rounded-xl py-3 text-[14px] font-semibold transition-colors ${mode === m ? 'text-bg' : 'text-ink-2 hover:text-ink'}`}
                      >
                        {mode === m && <motion.span layoutId="mode-pill" className="absolute inset-0 -z-10 rounded-xl bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                        <Icon size={16} /> {text}
                      </button>
                    ))}
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={label} htmlFor="name">Name</label>
                      <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
                    </div>
                    <div>
                      <label className={label} htmlFor="email">Email</label>
                      <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" className={field} />
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      {mode === 'hiring' ? (
                        <motion.div key="h" className="contents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <div>
                            <label className={label} htmlFor="company">Company</label>
                            <input id="company" name="company" maxLength={120} autoComplete="organization" placeholder="Where you're hiring" className={field} />
                          </div>
                          <div>
                            <label className={label} htmlFor="role">Role</label>
                            <input id="role" name="role" maxLength={160} placeholder="e.g. Backend Engineer" className={field} />
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div key="b" className="contents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <div>
                            <label className={label} htmlFor="projectType">Project type</label>
                            <select id="projectType" name="projectType" defaultValue="" className={field}>
                              <option value="" disabled>Choose one…</option>
                              <option>Custom plugin</option>
                              <option>Plugin fix / modernization</option>
                              <option>Website / web app</option>
                              <option>Backend / tooling</option>
                              <option>Something else</option>
                            </select>
                          </div>
                          <div>
                            <label className={label} htmlFor="budget">Budget</label>
                            <select id="budget" name="budget" defaultValue="" className={field}>
                              <option value="" disabled>Rough range…</option>
                              <option>Under $50</option>
                              <option>$50 – $150</option>
                              <option>$150 – $500</option>
                              <option>$500+</option>
                              <option>Not sure yet</option>
                            </select>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="sm:col-span-2">
                      <label className={label} htmlFor="message">{mode === 'hiring' ? 'About the role' : 'What are we building?'}</label>
                      <textarea
                        id="message" name="message" required minLength={10} maxLength={5000} rows={5}
                        placeholder={mode === 'hiring' ? 'Team, stack, what success looks like…' : 'Features, platform/version, deadline…'}
                        className={`${field} resize-y`}
                      />
                    </div>
                    {/* honeypot */}
                    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  </div>

                  {state === 'error' && <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[14px] text-red-300">{error}</p>}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-[13px] text-ink-3">Replies within 24 hours.</span>
                    <button type="submit" disabled={state === 'sending'} className="btn-primary disabled:opacity-60">
                      {state === 'sending' ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send message <ArrowUpRight size={16} /></>}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
