import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
  const c = ['#b5f26b', '#3ee0a1', '#3ee0a1', '#b5f26b']
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, display: 'flex', flexWrap: 'wrap', gap: 4, padding: 8, background: '#06090a', borderRadius: 14 }}>
        {c.map((col, i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 4, background: col, opacity: i === 1 || i === 2 ? 0.7 : 1 }} />)}
      </div>
    ),
    size,
  )
}
