import { Plus } from 'lucide-react'
import { faqs } from '@/content/site'
import Reveal from './ui/Reveal'

export default function FAQ() {
  return (
    <section id="faq" className="relative py-28 sm:py-32 border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="h-display mt-5 text-[44px] sm:text-[56px]">Good <span className="accent">questions.</span></h2>
        </Reveal>
        <div className="lg:col-span-8 divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04} y={14}>
              <details className="group py-2 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] sm:text-[20px] font-medium text-ink transition-colors hover:text-lime">
                  {f.q}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-lime/40 group-open:text-lime">
                    <Plus size={16} />
                  </span>
                </summary>
                <p className="pb-6 pr-14 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
