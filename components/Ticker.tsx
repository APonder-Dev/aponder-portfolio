'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { marquee, stats } from '@/content/site'

function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{n}{suffix}</span>
}

export default function Ticker() {
  const row = [...marquee, ...marquee]
  return (
    <section aria-label="Highlights" className="relative border-y border-line bg-bg-2">
      {/* Marquee */}
      <div className="overflow-hidden border-b border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <span key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-8 font-display text-[30px] sm:text-[40px] font-bold tracking-tight">
              <span className={i % 3 === 1 ? 'outline-text' : 'text-ink'}>{t}</span>
              <span className="h-2.5 w-2.5 rotate-45 bg-lime/80" />
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`py-10 sm:py-12 ${i % 2 ? 'pl-6 sm:pl-10 border-l border-line' : ''} ${i === 2 ? 'lg:pl-10 lg:border-l lg:border-line' : ''} ${i >= 2 ? 'border-t lg:border-t-0 border-line' : ''}`}>
            <div className="h-display text-[54px] sm:text-[72px]">
              <Count to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-[14px] text-ink-3">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
