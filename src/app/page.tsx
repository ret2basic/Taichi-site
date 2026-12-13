import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import HeroSection from '@/components/HeroSection'
import ContactSection from '@/components/ContactSection'
import TeamSection from '@/components/TeamSection'
import VaultExample from '@/components/VaultExample'
import { FindingTable } from '@/components/FindingTable'

export const metadata: Metadata = {
  title: { absolute: 'Taichi Audit Group — Multi-VM Smart Contract Audits & Protocol Research' },
  description:
    'Independent security reviews for smart contracts, multi-VM runtimes, bridges and ZK proof systems across EVM, Solana, Move, CosmWasm, Rust and Canton.',
  alternates: { canonical: '/' },
}

const subsystems = [
  {
    code: '01 / DEFI & MATH',
    title: 'Vaults, Lending & AMM Invariants',
    description:
      'Share rounding, utilization rate curves, liquidation thresholds, oracle decimal scaling, and custody-versus-receipt solvency.',
  },
  {
    code: '02 / MULTI-VM RUNTIMES',
    title: 'EVM, Solana, Move, CosmWasm & Canton',
    description:
      'Solana PDA/CPI reload semantics & Token-2022 hooks, Move resource capabilities on Aptos & Sui, Daml/Canton ledgers, and revm execution clients.',
  },
  {
    code: '03 / BRIDGES & PROOFS',
    title: 'Cross-Chain Messaging, ZK & FHE',
    description:
      'Comparing the mathematical statement a Circom/ZK proof, FHE wrapper, or SGX attestation establishes against the state transition the verifier authorizes.',
  },
  {
    code: '04 / HYBRID BOUNDARIES',
    title: 'Wallets, Signing & Off-Chain Settlement',
    description:
      'EIP-7702 & account abstraction permissions, delegated spenders, gRPC/node infrastructure, and custody boundaries across backend and chain.',
  },
]

const flagshipResearch = [
  {
    code: '5-PART MONOGRAPH',
    topic: 'Protocol Internals',
    title: 'Morpho Blue & MetaMorpho Source Walkthrough',
    summary:
      'Market share accounting, AdaptiveCurveIRM math, 10^36 oracle scaling, withdrawal queue timelocks, and integration pitfalls.',
    href: '/morpho',
  },
  {
    code: '4-PART PLAYBOOK',
    topic: 'Solana Runtime',
    title: 'Solana & Token-2022 Reviewer Playbook',
    summary:
      'System-account creation, Anchor init invariants, cached Account<T> state across CPIs, and Token-2022 transfer-fee extensions.',
    href: '/solana-security',
  },
  {
    code: 'INCIDENT POSTMORTEM',
    topic: 'Accounting Reconciliation',
    title: 'Solv BRO Vault & ERC-3525 Double-Crediting',
    summary:
      'How deposit handling and transfer notifications credited a single ERC-3525 arrival twice, creating an immediate backing shortfall.',
    href: '/blog/solv-protocol-hack-analysis',
  },
]

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />

      <section id="capabilities" className="studio-section" aria-labelledby="scope-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Review Scope</div>
            <h2 id="scope-title">Where protocol-specific logic matters most.</h2>
            <p>
              Generic checklists miss bugs that live in domain math, cross-VM execution quirks, and external dependency
              assumptions. Every engagement is led directly by our co-founders.
            </p>
            <Link href="/services" className="inline-action">
              Audit process &amp; deliverables <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-2">
            {subsystems.map((item) => (
              <article key={item.code} className="grid-cell">
                <div>
                  <span className="cell-index">{item.code}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VaultExample />

      <TeamSection />

      <section id="research" className="studio-section alt-surface" aria-labelledby="research-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Published Research</div>
            <h2 id="research-title">Inspect how we read code before you hire us.</h2>
            <p>
              We publish source-level walkthroughs, mathematical derivations, and exploit reconciliations so engineering
              teams can evaluate our depth firsthand.
            </p>
            <Link href="/blog" className="inline-action">
              All 12 research articles <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-3">
            {flagshipResearch.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
              >
                <div>
                  <span className="cell-index">{item.code}</span>
                  <h3 className="group-hover:text-[var(--color-accent)]">{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-accent)]">
                  Read {item.topic.toLowerCase()} <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="studio-section" aria-labelledby="reports-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Public Audit Reports</div>
            <h2 id="reports-title">Selected published security reviews.</h2>
            <p>
              Representative public reports authored by our co-founders across Taichi Audit and partner research
              engagements.
            </p>
            <Link href="/work" className="inline-action">
              Complete audit &amp; bounty record <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <FindingTable limit={6} />
        </div>
      </section>

      <ContactSection />
    </PageShell>
  )
}
