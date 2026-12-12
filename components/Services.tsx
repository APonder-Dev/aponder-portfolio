import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { guarantees, process, services } from '@/content/site'
import SectionHead from './ui/SectionHead'
import Reveal from './ui/Reveal'
import SpotCard from './ui/SpotCard'

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36 border-t border-line bg-bg-2">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent" />
      <div className="container-x">
        <SectionHead
          eyebrow="Build with me"
          title="Need something"
          accent="built?"
          aside={<>I take on freelance builds for server owners, creators and small businesses, with a clear quote up front and setup notes at the end.</>}
        />

        <div className="grid gap-3 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <SpotCard className="card group flex h-full flex-col p-7 transition-colors hover:border-lime/30">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] text-ink-3">0{i + 1}</span>
                  <span className="font-mono text-[12px] text-ink-3">
                    {s.from === 'Quote' ? 'by quote' : <>from <span className="text-lime text-[15px] font-medium">{s.from}</span></>}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-[26px] font-bold leading-[1.05] tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{s.body}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {s.points.map(p => (
                    <li key={p} className="flex items-center gap-2.5 text-[13.5px] text-ink-2">
                      <Check size={14} className="shrink-0 text-lime" /> {p}
                    </li>
                  ))}
                </ul>
              </SpotCard>
            </Reveal>
          ))}
        </div>

        {/* Process */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <span className="eyebrow">How it works</span>
            <h3 className="h-display mt-5 text-[40px] sm:text-[52px]">Four steps.<br /><span className="text-ink-3">No surprises.</span></h3>
            <ul className="mt-8 space-y-3">
              {guarantees.map(g => (
                <li key={g} className="flex items-center gap-3 text-[15px] text-ink">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-lime text-bg"><Check size={14} strokeWidth={3} /></span>
                  {g}
                </li>
              ))}
            </ul>
            <Link href="/#contact" className="btn-primary mt-10">Get a free quote <ArrowUpRight size={16} /></Link>
          </Reveal>

          <ol className="lg:col-span-8 relative grid gap-3 sm:grid-cols-2">
            {process.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 0.07}>
                <div className="card h-full p-7">
                  <div className="flex items-center gap-3">
                    <span className="h-display text-[56px] text-lime/90">{p.n}</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-lime/40 to-transparent" />
                  </div>
                  <h4 className="mt-3 font-display text-[24px] font-bold tracking-tight">{p.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
