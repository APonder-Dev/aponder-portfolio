'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { journey } from '@/content/site'

/** Vertical timeline whose spine fills in as you scroll. */
export default function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <ol ref={ref} className="relative mt-4">
      {/* spine */}
      <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
      <motion.span aria-hidden style={{ scaleY: fill }} className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-lime via-ore to-ink-4" />

      {journey.map((j, i) => (
        <motion.li
          key={j.title}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
          className="relative pl-10 pb-10 last:pb-0"
        >
          <span
            aria-hidden
            className={`absolute left-0 top-[6px] h-[15px] w-[15px] rounded-[4px] border ${
              j.tech ? 'border-lime bg-lime shadow-[0_0_14px_rgba(181,242,107,0.7)]' : 'border-white/20 bg-bg-3'
            }`}
          />
          <div className={`font-mono text-[12px] ${j.tech ? 'text-lime' : 'text-ink-3'}`}>{j.when}</div>
          <h3 className={`mt-1.5 font-display text-[21px] sm:text-[24px] font-bold tracking-tight leading-snug ${j.tech ? 'text-ink' : 'text-ink-2'}`}>{j.title}</h3>
          <p className="mt-1.5 max-w-[560px] text-[15px] leading-relaxed text-ink-3">{j.body}</p>
        </motion.li>
      ))}
    </ol>
  )
}
