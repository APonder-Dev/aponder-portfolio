import { ArrowUpRight, Download, Github, GraduationCap, Linkedin } from 'lucide-react'
import { about, site } from '@/content/site'
import Reveal from './ui/Reveal'
import Journey from './Journey'

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36 overflow-hidden border-t border-line">
      <div className="absolute inset-0 pixel-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <div className="relative container-x grid gap-14 lg:grid-cols-12">
        {/* Left: identity card */}
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">About</span>
            <h2 className="h-display mt-5 text-[44px] sm:text-[60px]">
              {about.heading[0]}<br /><span className="accent">{about.heading[1]}</span>
            </h2>

            <div className="card mt-10 overflow-hidden">
              <div className="flex items-center gap-5 p-6">
                {/* Avatar: swap for a photo (e.g. /public/me.jpg) whenever you like */}
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-bg-3 border border-line">
                  <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-[2px] p-[5px]">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <span key={i} className="rounded-[2px]" style={{ background: [0, 3, 5, 6, 9, 10, 12, 15].includes(i) ? (i % 3 ? '#b5f26b' : '#3ee0a1') : 'rgba(255,255,255,0.05)' }} />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-display text-[22px] font-bold tracking-tight">{site.name}</div>
                  <div className="text-[14px] text-ink-3">{site.role}</div>
                  {site.available && (
                    <div className="mt-2 inline-flex items-center gap-2 text-[12px] text-lime">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulseDot" /> Open to work
                    </div>
                  )}
                </div>
              </div>

              {/* Degrees: the strongest recruiter signal, so they get their own block */}
              <div className="border-t border-line bg-lime/[0.04] px-6 py-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
                  <GraduationCap size={14} /> Southwestern Illinois College · 2026
                </div>
                <ul className="mt-3 space-y-1.5 text-[14.5px] text-ink">
                  <li>AAS · Computer Information Systems: Software Development</li>
                  <li>AAS · Cybersecurity &amp; Networking</li>
                </ul>
              </div>

              <dl className="border-t border-line divide-y divide-line">
                {about.facts.map(f => (
                  <div key={f.k} className="flex items-center justify-between gap-4 px-6 py-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">{f.k}</dt>
                    <dd className="text-right text-[14px] text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-2 border-t border-line p-4">
                {site.resumeUrl && (
                  <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !text-[13px]"><Download size={14} /> Résumé</a>
                )}
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2 !text-[13px]"><Linkedin size={14} /> LinkedIn</a>
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2 !text-[13px]"><Github size={14} /> GitHub</a>
                <a href={`mailto:${site.email}`} className="btn-ghost !py-2 !text-[13px]">Email <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: story + path */}
        <div className="lg:col-span-7 lg:pt-[110px]">
          <div className="space-y-6 text-[18px] sm:text-[20px] leading-[1.7] text-ink-2">
            {about.intro.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}><p className={i === 0 ? 'text-ink' : ''}>{p}</p></Reveal>
            ))}
          </div>

          <Reveal className="mt-16 mb-6"><span className="eyebrow">My path</span></Reveal>
          <Journey />
        </div>
      </div>
    </section>
  )
}
