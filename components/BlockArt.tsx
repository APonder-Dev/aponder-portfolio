/**
 * Deterministic voxel "terrain" art generated from a seed string,
 * tinted with a project's accent colour. Pure SVG, no client JS.
 */

function seeded(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.round(((n >> 16) & 255) * k))
  const g = Math.min(255, Math.round(((n >> 8) & 255) * k))
  const b = Math.min(255, Math.round((n & 255) * k))
  return `rgb(${r},${g},${b})`
}

export default function BlockArt({ seed, color, cols = 18, rows = 12, className = '' }: {
  seed: string; color: string; cols?: number; rows?: number; className?: string
}) {
  const rnd = seeded(seed)
  const S = 10, G = 1.2
  const cells: { x: number; y: number; fill: string; spark?: boolean; o?: number }[] = []

  // Terrain heights via smoothed random walk
  let h = rows * (0.35 + rnd() * 0.25)
  const heights: number[] = []
  for (let x = 0; x < cols; x++) {
    h += (rnd() - 0.5) * 2.6
    h = Math.max(rows * 0.2, Math.min(rows * 0.8, h))
    heights.push(Math.round(h))
  }
  for (let x = 0; x < cols; x++) {
    const top = rows - heights[x]
    for (let y = top; y < rows; y++) {
      const depth = y - top
      let fill: string
      if (depth === 0) fill = color
      else if (depth < 3) fill = shade(color, 0.42 - depth * 0.05)
      else fill = depth % 2 ? '#1a2123' : '#151b1d'
      const spark = depth > 3 && rnd() > 0.93
      cells.push({ x, y, fill: spark ? color : fill, spark })
    }
    // floating particles above terrain
    if (rnd() > 0.72) cells.push({ x, y: Math.max(0, top - 2 - Math.floor(rnd() * 3)), fill: color, o: 0.25 + rnd() * 0.35 })
  }

  return (
    <svg viewBox={`0 0 ${cols * S} ${rows * S}`} className={className} role="img" aria-hidden preserveAspectRatio="xMidYMax slice">
      <defs>
        <radialGradient id={`g-${seed}`} cx="50%" cy="10%" r="80%">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#g-${seed})`} />
      {cells.map((c, i) => (
        <rect
          key={i}
          x={c.x * S + G / 2} y={c.y * S + G / 2} width={S - G} height={S - G} rx={1.2}
          fill={c.fill}
          opacity={c.o ?? 1}
          className={c.spark || c.o ? 'animate-pulseDot' : undefined}
          style={c.spark || c.o ? { animationDelay: `${(i % 9) * 0.27}s` } : undefined}
        />
      ))}
    </svg>
  )
}
