import fs from 'node:fs'
import path from 'node:path'

/**
 * Blog posts are Markdown files in /content/posts, e.g. my-post.md:
 *
 *   ---
 *   title: My post
 *   date: 2026-12-01
 *   excerpt: One-line summary
 *   tags: java, folia
 *   draft: false
 *   ---
 *   Markdown body…
 *
 * draft: true posts show up (marked "Draft") in `npm run dev` only, never on the live site.
 */

export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  body: string
  readMins: number
  draft:    boolean
}

const DIR = path.join(process.cwd(), 'content', 'posts')

function parse(file: string): Post | null {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8').replace(/\r\n/g, '\n')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  let body = raw
  if (m) {
    body = m[2]
    for (const line of m[1].split('\n')) {
      const i = line.indexOf(':')
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    }
  }
  const draft = meta.draft === 'true'
  if (draft && process.env.NODE_ENV === 'production') return null
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug:     file.replace(/\.md$/, ''),
    title:    meta.title || file.replace(/\.md$/, ''),
    date:     meta.date || '',
    excerpt:  meta.excerpt || '',
    tags:     (meta.tags || '').split(',').map(t => t.trim()).filter(Boolean),
    body,
    readMins: Math.max(1, Math.round(words / 230)),
    draft,
  }
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return []
  return fs.readdirSync(DIR)
    .filter(f => f.endsWith('.md') && !f.startsWith('_'))
    .map(parse)
    .filter((p): p is Post => !!p)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string): Post | undefined {
  if (!/^[a-z0-9-]+$/i.test(slug)) return undefined
  return getPosts().find(p => p.slug === slug)
}
