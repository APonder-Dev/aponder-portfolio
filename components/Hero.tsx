'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, GraduationCap, MousePointerClick, Pickaxe } from 'lucide-react'
import { hero, site } from '@/content/site'

const VoxelWorld = dynamic(() => import('./three/VoxelWorld'), { ssr: false })

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const [ready, setReady] = useState(false)
  const [mined, setMined] = useState(0)

  useEffect(() => {
    const onReady = () => setReady(true)
    const onMine  = () => setMined(n => n + 1)
    window.addEventListener('voxel:ready', onReady)
    window.addEventListener('voxel:mine', onMine)
    return () => { window.removeEventListener('voxel:ready', onReady); window.removeEventListener('voxel:mine', onMine) }
  }, [])

  return (
    <section className="relative min-h-[125svh] md:min-h-[100svh] overflow-hidden">
      {/* Sky */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,#123029_0%,#0a1614_38%,#06090a_75%)]" />
      <div className="absolute inset-0 pixel-grid opacity-40 [mask-image:radial-gradient(70%_60%_at_60%_40%,#000,transparent)]" />

      {/* 3D world */}
      <VoxelWorld className="absolute inset-0" />

      {/* Readability scrims (don't block pointer events on the canvas) */}
      <div className="pointer-events-none absolute inset-0 md:hidden bg-gradient-to-t from-bg from-40% via-bg/70 via-55% to-transparent to-75%" />
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden md:block w-[62%] bg-gradient-to-r from-bg via-bg/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg to-transparent" />

      <div className="pointer-events-none relative z-10 container-x flex min-h-[125svh] md:min-h-[100svh] flex-col justify-end pb-14 pt-32 md:justify-center md:pb-24">
        <div className="max-w-[720px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="eyebrow">{hero.kicker}</span>
          </motion.div>

          <h1 className="h-display mt-6 text-[64px] sm:text-[96px] lg:text-[128px] xl:text-[140px]">
            {hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className={`block ${i === hero.lines.length - 1 ? 'accent' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-7 max-w-[560px] text-[17px] sm:text-[19px] leading-[1.65] text-ink-2"
          >
            {hero.sub}
          </motion.p>

          {/* Two doors */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6, ease }}
            className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/#work" className="btn-primary">
              Hiring? See my work <ArrowDown size={16} />
            </Link>
            <Link href="/#contact" className="btn-ghost">
              Need something built? <ArrowUpRight size={16} />
            </Link>
            {site.resumeUrl && (
              <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Download size={15} /> Résumé
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-2.5 text-[13px] text-ink-3"
          >
            {site.available && (
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-3 py-1 text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulseDot" />
                {site.availableLabel}
              </span>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1 text-ink-2 backdrop-blur">
              <GraduationCap size={14} className="text-lime" /> AAS × 2 · Software Dev &amp; Cybersecurity
            </span>
          </motion.div>
        </div>
      </div>

      {/* Interaction hint + mined counter */}
      <AnimatePresence>
        {ready && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-8 right-6 z-10 hidden md:flex items-center gap-3 font-mono text-[11.5px] text-ink-3"
          >
            {mined > 0 ? (
              <motion.span
                key={mined}
                initial={{ scale: 1.25 }} animate={{ scale: 1 }}
                className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-bg/70 px-3 py-1.5 text-lime backdrop-blur"
              >
                <Pickaxe size={13} /> {mined} block{mined === 1 ? '' : 's'} mined
              </motion.span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 backdrop-blur">
                <MousePointerClick size={13} /> drag to spin · click a block to mine it
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
