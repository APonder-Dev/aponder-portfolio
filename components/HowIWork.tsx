'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { howIWork } from '@/content/site'
import Reveal from './ui/Reveal'

const ease = [0.22, 1, 0.36, 1] as const

/* A small, illustrative review: the kind of thing I catch before shipping. */
const CODE: { t: string; kind?: 'del' | 'add' | 'note' }[] = [
  { t: 'void placeBounty(Player p, Player target, double amount) {' },
  { t: '    repo.save(target.getUniqueId(), amount); // on main thread!', kind: 'del' },
  { t: '    p.sendMessage(msg("bounty.placed", amount));', kind: 'del' },
  { t: '    scheduler.runAsync(() -> {', kind: 'add' },
  { t: '        repo.save(target.getUniqueId(), amount);', kind: 'add' },
  { t: '        scheduler.runOnPlayer(p, () ->', kind: 'add' },
  { t: '            p.sendMessage(msg("bounty.placed", amount)));', kind: 'add' },
  { t: '    });', kind: 'add' },
  { t: '}' },
]

export default function HowIWork() {
  return (
    <section id="how" className="relative py-28 sm:py-36 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-ore/[0.06] blur-[130px]" />
      <div className="relative container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">How I work</span>
            <h2 className="h-display mt-5 text-[44px] sm:text-[64px] lg:text-[76px]">
              {howIWork.heading[0]}<br /><span className="accent">{howIWork.heading[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 text-[17px] leading-relaxed text-ink-2">
            {howIWork.body}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Pipeline */}
          <ol className="lg:col-span-6 relative grid gap-3">
            {howIWork.steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, delay: i * 0.12, ease }}
                className="card group flex gap-5 p-6 transition-colors hover:border-lime/30"
              >
                <motion.span
                  initial={{ backgroundColor: 'rgba(255,255,255,0.04)', color: '#7d8a83' }}
                  whileInView={{ backgroundColor: '#b5f26b', color: '#06090a' }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.25 }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-[13px] font-medium"
                >
                  {s.n}
                </motion.span>
                <span>
                  <span className="block font-display text-[21px] font-bold tracking-tight">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">{s.body}</span>
                </span>
              </motion.li>
            ))}
          </ol>

          {/* Review panel */}
          <Reveal delay={0.15} className="lg:col-span-6">
            <div className="card h-full overflow-hidden bg-[#080c0d]">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="font-mono text-[12px] text-ink-3">BountyService.java · self-review</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-2.5 py-0.5 font-mono text-[10.5px] text-lime">
                  <Check size={11} strokeWidth={3} /> caught before ship
                </span>
              </div>
              <pre className="overflow-x-auto px-0 py-4 font-mono text-[12.5px] leading-[1.75]">
                {CODE.map((l, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.07 }}
                    className={`flex px-5 ${l.kind === 'del' ? 'bg-red-500/[0.08] text-red-300/80 line-through decoration-red-400/40' : l.kind === 'add' ? 'bg-lime/[0.07] text-lime-300' : 'text-ink-2'}`}
                  >
                    <span className="w-6 shrink-0 select-none text-ink-4">{l.kind === 'del' ? '−' : l.kind === 'add' ? '+' : ' '}</span>
                    <span className="whitespace-pre">{l.t}</span>
                  </motion.div>
                ))}
              </pre>
              <div className="border-t border-line px-5 py-4 text-[14px] leading-relaxed text-ink-2">
                <span className="text-ink">Why it matters:</span> a database write on the main thread freezes the whole server for every player. The fix moves it off-thread, then hops back to message the player safely.
                <span className="mt-2 block font-mono text-[11px] text-ink-4">Illustrative example of a review I do, simplified.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
