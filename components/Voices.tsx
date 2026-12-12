import { testimonials } from '@/content/site'
import Reveal from './ui/Reveal'

export default function Voices() {
  return (
    <section aria-labelledby="voices-h" className="relative py-28 sm:py-36 border-t border-line overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-ore/[0.06] blur-[120px]" />
      <div className="relative container-x">
        <Reveal><span className="eyebrow" id="voices-h">Kind words</span></Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {testimonials.map((t, i) => (
            <Reveal key={t.org} delay={i * 0.1}>
              <figure>
                <div aria-hidden className="h-display text-[120px] leading-[0.6] text-lime">&ldquo;</div>
                <blockquote className="mt-2 font-display text-[24px] sm:text-[30px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white/[0.04] font-mono text-[13px] text-lime">
                    {t.org.split(/\s|(?=[A-Z])/).filter(Boolean).map(w => w[0]).join('').slice(0, 2)}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{t.org}</span>
                    <span className="block text-[13px] text-ink-3">{t.who}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
