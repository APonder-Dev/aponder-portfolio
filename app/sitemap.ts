import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { getPosts } from '@/lib/posts'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const posts = getPosts()
  return [
    { url: site.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...projects.map(p => ({ url: `${site.url}/projects/${p.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...(posts.length ? [{ url: `${site.url}/blog`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.6 }] : []),
    ...posts.map(p => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date ? new Date(p.date) : now, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ]
}
