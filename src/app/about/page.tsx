import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import AboutSection from '@/components/AboutSection'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet the research principles, review model, and technical coverage behind Taichi Audit Group.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Taichi Audit Group',
    description: 'A security research group shaped by audit contests, CTFs, and real exploit analysis.',
    url: '/about',
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />

      <main id="main-content">
        <section className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="eyebrow">About Taichi</div>
            <h1 className="display-balance mt-7 max-w-5xl text-[clamp(3.25rem,8vw,7rem)] font-extrabold leading-[0.94] text-[var(--color-ink)]">
              Research first. <span className="text-[var(--color-accent)]">Audit delivery</span> built around it.
            </h1>
            <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-7 lg:grid-cols-[1fr_1.1fr]">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-[var(--color-faint)]">Independent / adversarial / source-level</p>
              <p className="copy-balance text-lg leading-8 text-[var(--color-muted)]">
                Incubated by DeFiHackLabs and formed by core white-hat members, Taichi brings the
                habits of public contests, CTFs, exploit reconstruction, and long-form code research
                into focused security engagements for production systems.
              </p>
            </div>
          </div>
        </section>

        <AboutSection />
      </main>

      <Footer />
    </div>
  )
}
