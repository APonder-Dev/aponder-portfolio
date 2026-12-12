import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import Work from '@/components/Work'
import Voices from '@/components/Voices'
import About from '@/components/About'
import HowIWork from '@/components/HowIWork'
import Toolkit from '@/components/Toolkit'
import Services from '@/components/Services'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { site } from '@/content/site'
import { getPosts } from '@/lib/posts'

export default function Home() {
  const hasBlog = getPosts().length > 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    alumniOf: 'Southwestern Illinois College',
    email: `mailto:${site.email}`,
    sameAs: [site.socials.github, site.socials.org, site.socials.linkedin],
    knowsAbout: ['Java', 'Minecraft plugin development', 'TypeScript', 'Next.js', 'Networking', 'Cybersecurity'],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav showBlog={hasBlog} />
      <main id="main">
        <Hero />
        <Ticker />
        <Work />
        <Voices />
        <About />
        <HowIWork />
        <Toolkit />
        <Services />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
