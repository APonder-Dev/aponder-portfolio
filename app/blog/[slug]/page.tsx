import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeHighlight from 'rehype-highlight'
import { ArrowLeft } from 'lucide-react'
import 'highlight.js/styles/github-dark.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { getPost, getPosts } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', title: p.title, description: p.excerpt } }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <>
      <Nav showBlog />
      <main id="main" className="container-x pt-40 pb-28">
        <article className="mx-auto max-w-[760px]">
          <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-[12px] text-ink-3 hover:text-ink"><ArrowLeft size={14} /> All posts</Link>
          <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[12px] text-ink-3">
            {post.date && <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>}
            <span className="text-ink-4">·</span>
            <span>{post.readMins} min read</span>
            {post.draft && <span className="rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 uppercase tracking-[0.14em] text-amber-300">Draft</span>}
            {post.tags.map(t => <span key={t} className="chip !py-0.5 !text-[10.5px]">{t}</span>)}
          </div>
          <h1 className="h-display mt-5 text-[44px] sm:text-[64px]">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-[20px] leading-relaxed text-ink-2">{post.excerpt}</p>}
          <div className="prose-x mt-12">
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeHighlight]}>{post.body}</ReactMarkdown>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
