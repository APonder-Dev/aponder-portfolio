import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Nav from '@/components/Nav'

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0 pixel-grid opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]" />
        <div className="relative container-x text-center">
          <div className="mx-auto grid w-fit grid-cols-3 gap-1.5" aria-hidden>
            {[1, 0, 1, 0, 0, 0, 1, 1, 1].map((on, i) => (
              <span key={i} className={`h-7 w-7 rounded-[5px] ${on ? 'bg-lime' : 'bg-white/[0.05] border border-line'}`} />
            ))}
          </div>
          <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.22em] text-ink-3">Error 404 · chunk not loaded</p>
          <h1 className="h-display mt-4 text-[64px] sm:text-[110px]">Nothing <span className="accent">here.</span></h1>
          <p className="mx-auto mt-5 max-w-[460px] text-[17px] text-ink-2">This page fell into the void. The rest of the world is still standing, though.</p>
          <Link href="/" className="btn-primary mt-10"><ArrowLeft size={16} /> Back to spawn</Link>
        </div>
      </main>
    </>
  )
}
