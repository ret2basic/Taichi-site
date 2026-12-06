import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import ContactSection from '@/components/ContactSection'
import { FindingTable } from '@/components/FindingTable'

export const metadata: Metadata = {
  title: { absolute: 'Smart Contract Security Audits & Research — Taichi Audit Group' },
  description: 'Smart contract and protocol security reviews for DeFi, ZK systems and wallets. Read Taichi’s public findings or scope an audit with the team.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <StatsSection />
      <section className="audit-width editorial-row" aria-labelledby="selected-findings">
        <div><h2 id="selected-findings">Selected findings</h2><p>Findings credited to Taichi in public Code4rena competitions.</p><Link className="audit-link" href="/work">All selected work →</Link></div>
        <FindingTable />
      </section>
      <section id="capabilities" className="audit-width editorial-row">
        <div><h2>What we review</h2><Link className="audit-link" href="/services">Audit services →</Link></div>
        <dl className="audit-list">
          <div><dt>Protocols and vaults</dt><dd>We trace a deposit through accounting, lending, liquidation and withdrawal.</dd></div>
          <div><dt>Bridges and proofs</dt><dd>We check which messages and proofs a destination contract will accept.</dd></div>
          <div><dt>Wallets and exchanges</dt><dd>We trace what a user signs and who can spend or recover the funds.</dd></div>
        </dl>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>Research</h2><Link className="audit-link" href="/blog">All articles →</Link></div>
        <div className="reading-list">
          <Link href="/morpho"><span>Protocol internals</span><strong>How a Morpho vault puts deposits to work</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/solana-security"><span>Solana</span><strong>What an instruction changes in an account</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/blog/solv-protocol-hack-analysis"><span>Incident analysis</span><strong>The backing behind a BRO vault receipt</strong><b aria-hidden="true">↗</b></Link>
        </div>
      </section>
      <ContactSection />
    </PageShell>
  )
}
