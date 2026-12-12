import Link from 'next/link'
import { ArrowUp, Coffee, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '@/content/site'
import { Logo } from './Nav'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[360px]">
            <Logo />
            <p className="mt-4 text-[14px] leading-relaxed text-ink-3">{site.name}: junior software developer building Minecraft plugins, tools and web apps.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 text-[14px]">
            <Link href="/#work" className="text-ink-2 hover:text-ink link-u w-fit">Work</Link>
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 hover:text-ink w-fit"><Github size={14} /> GitHub</a>
            <Link href="/#about" className="text-ink-2 hover:text-ink link-u w-fit">About</Link>
            <a href={site.socials.org} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 hover:text-ink w-fit"><Github size={14} /> FadedCloud LLC</a>
            <Link href="/#services" className="text-ink-2 hover:text-ink link-u w-fit">Services</Link>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-ink-2 hover:text-ink w-fit"><Mail size={14} /> Email</a>
            <Link href="/#contact" className="text-ink-2 hover:text-ink link-u w-fit">Contact</Link>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 hover:text-ink w-fit"><Linkedin size={14} /> LinkedIn</a>
            <span />
            <a href={site.socials.coffee} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 hover:text-ink w-fit"><Coffee size={14} /> Buy me a coffee</a>
          </nav>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden className="mt-16 select-none font-display font-extrabold leading-[0.8] tracking-tightest outline-text text-[22vw] lg:text-[250px] whitespace-nowrap">
          aponder
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-[12.5px] text-ink-4">
          <span>© {new Date().getFullYear()} {site.name}. Built from scratch with Next.js &amp; three.js.</span>
          <Link href="#top" className="inline-flex items-center gap-1.5 hover:text-ink">Back to top <ArrowUp size={13} /></Link>
        </div>
      </div>
    </footer>
  )
}
