import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Blocks, Layers3, Wallet } from 'lucide-react'
import PageShell from '@/components/PageShell'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import ContactSection from '@/components/ContactSection'
import { FindingCards } from '@/components/FindingTable'
import VaultExample from '@/components/VaultExample'

export const metadata: Metadata = {
  title: { absolute: 'Smart Contract Security Audits & Research — Taichi Audit Group' },
  description: 'Smart contract and protocol security reviews for DeFi, ZK systems and wallets. Read Taichi’s public findings or scope an audit with the team.',
  alternates: { canonical: '/' },
}

const scopes = [
  { title: 'Protocols and vaults', description: 'We trace a deposit through accounting, lending, liquidation and withdrawal.', Icon: Layers3 },
  { title: 'Bridges and proofs', description: 'We check which messages and proofs a destination contract will accept.', Icon: Blocks },
  { title: 'Wallets and exchanges', description: 'We trace what a user signs and who can spend or recover the funds.', Icon: Wallet },
]

const research = [
  { href: '/morpho', topic: 'Protocol internals', title: 'How a Morpho vault puts deposits to work', image: '/images/blog/Morpho.jpg' },
  { href: '/solana-security', topic: 'Solana', title: 'What an instruction changes in an account', image: '/images/blog/Solana.jpg' },
  { href: '/blog/solv-protocol-hack-analysis', topic: 'Incident analysis', title: 'The backing behind a BRO vault receipt', image: '/images/blog/solv_protocol_hack_analysis.png' },
]

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <StatsSection />
      <section className="audit-width studio-section" aria-labelledby="selected-findings">
        <div className="section-heading">
          <div><h2 id="selected-findings">Selected findings</h2><p>Findings credited to Taichi in public Code4rena competitions.</p></div>
          <Link className="audit-link" href="/work">All selected work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <FindingCards />
      </section>
      <VaultExample />
      <section id="capabilities" className="audit-width studio-section" aria-labelledby="scope-title">
        <div className="section-heading">
          <h2 id="scope-title">What we review</h2>
          <Link className="audit-link" href="/services">Audit services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <dl className="scope-grid">
          {scopes.map(({ title, description, Icon }) => <div key={title}>
            <dt><Icon aria-hidden="true" size={25} strokeWidth={1.6} />{title}</dt><dd>{description}</dd>
          </div>)}
        </dl>
      </section>
      <section className="research-zone" aria-labelledby="research-title">
        <div className="audit-width studio-section">
          <div className="section-heading">
            <h2 id="research-title">Research</h2>
            <Link className="audit-link" href="/blog">All articles <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="research-cards">
            {research.map(item => (
              <Link href={item.href} key={item.href}>
                <div className="research-cover"><Image src={item.image} alt="" fill sizes="(max-width: 700px) 92vw, 32vw" /></div>
                <div className="research-card-copy"><span>{item.topic}</span><h3>{item.title}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </PageShell>
  )
}
