'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '@/content/site'

const LINKS = [
  { href: '/#work',     label: 'Work',     id: 'work' },
  { href: '/#about',    label: 'About',    id: 'about' },
  { href: '/#services', label: 'Services', id: 'services' },
  { href: '/#contact',  label: 'Contact',  id: 'contact' },
]

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      {/* 2×2 block mark */}
      <span className="grid grid-cols-2 gap-[2px] p-[3px] rounded-[7px] bg-white/[0.06] border border-line">
        <span className="w-[7px] h-[7px] rounded-[1.5px] bg-lime" />
        <span className="w-[7px] h-[7px] rounded-[1.5px] bg-ore" />
        <span className="w-[7px] h-[7px] rounded-[1.5px] bg-ore/60" />
        <span className="w-[7px] h-[7px] rounded-[1.5px] bg-lime/60" />
      </span>
      <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-ink">
        aponder<span className="text-ink-4">.dev</span>
      </span>
    </span>
  )
}

export default function Nav({ showBlog = false }: { showBlog?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const path = usePathname()
  const links = showBlog ? [...LINKS.slice(0, 3), { href: '/blog', label: 'Blog', id: 'blog' }, LINKS[3]] : LINKS

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section in view (home page only)
  useEffect(() => {
    if (path !== '/') return
    const els = LINKS.map(l => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [path])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          aria-label="Main"
          className={`flex w-full max-w-[1240px] items-center justify-between rounded-2xl px-3 py-2.5 sm:px-4 transition-all duration-500 ${
            scrolled ? 'border border-line bg-bg/70 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]' : 'border border-transparent'
          }`}
        >
          <Link href="/" aria-label="Home" className="pl-1"><Logo /></Link>

          <ul className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.03] border border-line p-1">
            {links.map(l => {
              const on = active === l.id || (l.id === 'blog' && path.startsWith('/blog'))
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative isolate block rounded-lg px-4 py-1.5 text-[13.5px] transition-colors ${on ? 'text-bg' : 'text-ink-2 hover:text-ink'}`}
                  >
                    {on && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-lg bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                    {l.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            {site.available && (
              <span className="hidden lg:inline-flex items-center gap-2 pr-2 text-[12px] text-ink-3">
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulseDot shadow-[0_0_10px_#b5f26b]" />
                Available
              </span>
            )}
            <Link href="/#contact" className="btn-primary hidden sm:inline-flex !py-2 !px-4 !text-[13px]">
              Let&apos;s talk <ArrowUpRight size={15} />
            </Link>
            <button
              className="md:hidden rounded-xl border border-line bg-white/[0.04] p-2.5 text-ink"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(o => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex h-full flex-col justify-center gap-2 px-8">
              {links.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="h-display block py-2 text-[52px]">
                    {l.label}<span className="text-lime">.</span>
                  </Link>
                </motion.li>
              ))}
              <li className="mt-8 font-mono text-[13px] text-ink-3">{site.email}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
