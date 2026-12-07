import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import HeroSection from '@/components/HeroSection'
import ContactSection from '@/components/ContactSection'
import { RelatedReports } from '@/components/FindingTable'
import VaultExample from '@/components/VaultExample'
import { STATS } from '@/lib/constants'

export const metadata: Metadata = {
  title: { absolute: 'Smart Contract Security Audits & Research — Taichi Audit Group' },
  description: 'Independent security reviews for smart contracts, bridges and wallets. Read Taichi’s public audit reports and scope a review with the team.',
  alternates: { canonical: '/' },
}

const scopes = [
  ['DeFi protocols', 'How deposits, debts and withdrawals balance across contracts.'],
  ['Bridges and proof systems', 'Which messages and proofs can authorize a change on the destination chain.'],
  ['Wallets and exchanges', 'Who can sign a transaction, move funds or recover an account.'],
]

const research = [
  { href: '/morpho', topic: 'Protocol internals', title: 'How a Morpho vault puts deposits to work' },
  { href: '/solana-security', topic: 'Solana', title: 'What an instruction changes in an account' },
  { href: '/blog/solv-protocol-hack-analysis', topic: 'Incident analysis', title: 'The backing behind a BRO vault receipt' },
]

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <section id="proof" className="audit-width evidence-section" aria-labelledby="selected-findings">
        <div className="section-caption">
          <h2 id="selected-findings">More public reports</h2>
          <p>Our team has competed in {STATS.competitions} audits, with {STATS.firstPlaceWins} first-place finishes.</p>
          <Link className="audit-link" href="/work">Full contest record <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <RelatedReports />
      </section>
      <section id="capabilities" className="scope-section" aria-labelledby="scope-title">
        <div className="audit-width">
          <div className="section-heading">
            <h2 id="scope-title">What we review</h2>
            <Link href="/services" className="audit-link">Audit services <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <dl className="scope-grid">
            {scopes.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}
          </dl>
        </div>
      </section>
      <VaultExample />
      <section className="audit-width evidence-section research-index" aria-labelledby="research-title">
        <div className="section-caption">
          <h2 id="research-title">Research</h2>
          <Link href="/blog" className="audit-link">All articles <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <ul className="research-links">
          {research.map(item => <li key={item.href}><Link href={item.href}>
            <span><small>{item.topic}</small>{item.title}</span><ArrowRight size={17} aria-hidden="true" />
          </Link></li>)}
        </ul>
      </section>
      <ContactSection />
    </PageShell>
  )
}
