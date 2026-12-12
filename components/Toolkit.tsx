import { Boxes, Coffee, Database, Globe, ShieldCheck, Sprout } from 'lucide-react'
import { toolkit } from '@/content/site'
import SectionHead from './ui/SectionHead'
import Reveal from './ui/Reveal'
import SpotCard from './ui/SpotCard'

const ICONS = { java: Coffee, mc: Sprout, data: Database, web: Globe, ops: ShieldCheck } as const
const SPAN: Record<string, string> = {
  lg: 'md:col-span-4 md:row-span-2',
  md: 'md:col-span-2',
  sm: 'md:col-span-2',
}

export default function Toolkit() {
  return (
    <section id="toolkit" className="relative py-28 sm:py-36 border-t border-line">
      <div className="container-x">
        <SectionHead
          eyebrow="Toolkit"
          title="What I"
          accent="build with."
          aside="No self-rated skill bars. Here's what I actually reach for, and what I've shipped with it."
        />
        <div className="grid gap-3 md:grid-cols-8 md:auto-rows-[minmax(190px,auto)]">
          {toolkit.map((t, i) => {
            const Icon = ICONS[t.id as keyof typeof ICONS] ?? Boxes
            const big = t.size === 'lg'
            return (
              <Reveal key={t.id} delay={i * 0.05} className={SPAN[t.size]}>
                <SpotCard className={`card group h-full overflow-hidden p-7 ${big ? 'sm:p-10' : ''}`}>
                  {big && (
                    <div aria-hidden className="pointer-events-none absolute -right-6 -bottom-10 font-display text-[180px] font-extrabold leading-none tracking-tightest outline-text select-none">
                      JVM
                    </div>
                  )}
                  <div className="relative flex h-full flex-col">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-lime transition-colors group-hover:border-lime/40">
                      <Icon size={20} />
                    </span>
                    <h3 className={`mt-6 font-display font-bold tracking-tight ${big ? 'text-[34px] sm:text-[44px] leading-[1]' : 'text-[22px]'}`}>{t.title}</h3>
                    <p className={`mt-3 leading-relaxed text-ink-2 ${big ? 'text-[17px] max-w-[420px]' : 'text-[14.5px]'}`}>{t.blurb}</p>
                    <div className="mt-auto pt-6 flex flex-wrap gap-1.5">
                      {t.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
                    </div>
                  </div>
                </SpotCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
