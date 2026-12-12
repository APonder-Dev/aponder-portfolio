import Reveal from './Reveal'

export default function SectionHead({
  eyebrow, title, accent, aside, className = '',
}: {
  eyebrow: string
  title: string
  accent?: string
  aside?: React.ReactNode
  className?: string
}) {
  return (
    <div className={`mb-14 grid gap-6 md:grid-cols-12 md:items-end ${className}`}>
      <Reveal className="md:col-span-8">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h-display mt-5 text-[44px] sm:text-[64px] lg:text-[84px]">
          {title}{accent && <> <span className="accent">{accent}</span></>}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={0.1} className="md:col-span-4 text-[16px] leading-relaxed text-ink-2">
          {aside}
        </Reveal>
      )}
    </div>
  )
}
