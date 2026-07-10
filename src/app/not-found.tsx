import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react'
import BrandMark from '@/components/BrandMark'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content" className="hero-glow relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 sm:pb-28 sm:pt-44">
        <div className="site-grid absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto max-w-4xl">
          <div className="flex items-center gap-4">
            <BrandMark className="h-12 w-12 text-[var(--color-ink)]" />
            <span className="font-mono text-sm font-semibold tracking-[0.16em] text-[var(--color-accent)]">404</span>
          </div>
          <h1 className="display-balance mt-9 text-[clamp(3.5rem,10vw,8rem)] font-extrabold leading-[0.9] text-[var(--color-ink)]">This path has no state.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
            The page may have moved, or the URL may be incomplete. The research archive and core site paths are still available below.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-ink)] px-5 py-3.5 text-sm font-extrabold text-[var(--color-canvas)]">
              <ArrowLeft className="h-4 w-4" /> Return home
            </Link>
            <Link href="/blog" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-5 py-3.5 text-sm font-extrabold text-[var(--color-ink)]">
              Browse research <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid border-t border-[var(--color-line)] sm:grid-cols-3">
            {[
              { href: '/#capabilities', icon: Search, title: 'Expertise', text: 'What we review and where we go deep.' },
              { href: '/morpho', icon: BookOpen, title: 'Morpho series', text: 'Five source-level protocol walkthroughs.' },
              { href: '/solana-security', icon: BookOpen, title: 'Solana series', text: 'A four-part security playbook.' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group border-b border-[var(--color-line)] py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
                <item.icon className="h-4 w-4 text-[var(--color-accent)]" />
                <h2 className="mt-5 font-extrabold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
