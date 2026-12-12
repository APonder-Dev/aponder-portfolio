import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

export const alt = `${site.name}: ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  // A little voxel hill on the right
  const cols = [3, 4, 4, 5, 6, 6, 7, 6, 5, 5, 4, 3]
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: 'radial-gradient(circle at 75% 20%, #133229 0%, #06090a 65%)', color: '#eef4ef', padding: 72, position: 'relative', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, color: '#7d8a83' }}>
            <div style={{ width: 14, height: 14, background: '#b5f26b' }} />
            {site.domain}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95 }}>I build things</div>
            <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95, color: '#b5f26b' }}>people use.</div>
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#b7c2bb' }}>{`${site.name} · Junior Software Developer`}</div>
        </div>
        <div style={{ position: 'absolute', right: 60, bottom: 60, display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          {cols.map((h, x) => (
            <div key={x} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {Array.from({ length: h }).map((_, y) => (
                <div key={y} style={{ width: 34, height: 34, borderRadius: 4, background: y === 0 ? '#b5f26b' : y < 3 ? '#4b3a26' : (x + y) % 5 === 0 ? '#3ee0a1' : '#2a3134' }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
