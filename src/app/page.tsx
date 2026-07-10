import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import WhyChooseUsSection from '@/components/WhyChooseUsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: { absolute: 'Smart Contract Security Audits & Research — Taichi Audit Group' },
  description: 'Competition-tested security audits for smart contracts, ZK integrations, exchanges, wallets, and Web2-Web3 systems.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <StatsSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
