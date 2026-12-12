/** Tiny in-memory fixed-window rate limiter (fine for a single Node process). */
const hits = new Map<string, { count: number; reset: number }>()

export function getIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return req.headers.get('x-real-ip') ?? 'unknown'
}

export function isRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k)
  const rec = hits.get(key)
  if (!rec || rec.reset <= now) { hits.set(key, { count: 1, reset: now + windowMs }); return false }
  rec.count++
  return rec.count > limit
}
