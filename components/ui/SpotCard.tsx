'use client'

import { useRef } from 'react'

/** A card whose background glows under the cursor. */
export default function SpotCard({
  children, className = '', as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'article' | 'li'
}) {
  const ref = useRef<HTMLElement>(null)
  return (
    <Tag
      ref={ref as any}
      onMouseMove={e => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className={`spot ${className}`}
    >
      {children}
    </Tag>
  )
}
