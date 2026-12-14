import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageShell from '@/components/PageShell'
import HeroSection from '@/components/HeroSection'
import TeamSection from '@/components/TeamSection'
import IntakeActions from '@/components/IntakeActions'
import { contestPodiums, ctfRecords, disclosures, notableProtocolWork } from '@/lib/reports'

export const metadata: Metadata = {
  title: { absolute: 'Taichi Audit — Protocol Security Audits & Research' },
  description:
    'Two-partner smart contract and protocol security practice founded by ret2basic.eth and JesJupyter across EVM, Solana, Move, CosmWasm, Cairo, Canton, Rust and ZK.',
  alternates: { canonical: '/' },
}

const seriesResearch = [
  {
    meta: '5 ARTICLES · SOLIDITY / LENDING',
    title: 'Morpho Blue & MetaMorpho Internals',
    summary: 'Share accounting, AdaptiveCurveIRM calculus, 10^36 oracle scaling, withdrawal queues and integration risks.',
    href: '/morpho',
  },
  {
    meta: '4 ARTICLES · SOLANA / ANCHOR',
    title: 'Solana & Token-2022 Security Series',
    summary: 'Pre-funding DoS, init vs init_if_needed, stale Account<T> caches across CPIs and transfer-fee extensions.',
    href: '/solana-security',
  },
]

const standaloneResearch = [
  {
    meta: 'Incident Analysis · ERC-3525',
    title: 'Solv’s BRO vault incident and the backing behind a receipt',
    href: '/blog/solv-protocol-hack-analysis',
  },
  {
    meta: 'AMM Mechanics · DeFi Math',
    title: 'What a Uniswap LP owns in V2 and V3',
    href: '/blog/understanding-liquidity-uniswap-v2-v3',
  },
  {
    meta: 'Cryptography · ECDH & TLS',
    title: 'Elliptic-curve key validation from P-256 to X25519',
    href: '/blog/elliptic-curve-attacks-small-subgroup',
  },
]

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />

      <TeamSection />

      <section id="selected-work" className="studio-section alt-surface" aria-labelledby="work-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Track Record</div>
            <h2 id="work-title">Selected protocol work</h2>
            <p>
              Production protocols audited by the two principals across direct and partner reviews.
            </p>
            <Link href="/work" className="inline-action">
              All public reports &amp; archive <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-3">
            {notableProtocolWork.map((item) => (
              <article key={item.protocol} className="grid-cell">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="cell-index">{item.stack}</span>
                    {item.reportHref ? (
                      <a
                        href={item.reportHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="badge-jade no-underline hover:opacity-85"
                      >
                        {item.reportLabel} ↗
                      </a>
                    ) : null}
                  </div>

                  <h3 className="mt-2.5">
                    {item.website ? (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                      >
                        {item.protocol} <ArrowUpRight size={13} className="text-[var(--color-faint)]" aria-hidden="true" />
                      </a>
                    ) : (
                      item.protocol
                    )}
                  </h3>
                  <p>{item.summary}</p>
                </div>

                <div className="mt-4 border-t border-[var(--color-line)] pt-3 font-mono text-xs">
                  <div className="font-semibold text-[var(--color-danger)]">{item.record}</div>
                  <div className="mt-0.5 text-[0.7rem] text-[var(--color-faint)]">{item.context}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="benchmarks" className="studio-section" aria-labelledby="benchmarks-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Adversarial Proof</div>
            <h2 id="benchmarks-title">Bounties, advisories &amp; placements</h2>
            <p>Live mainnet disclosures, audit competition podiums, and CTF finishes.</p>
            <Link href="/work#disclosures" className="inline-action">
              Inspect primary links <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-3">
            <div className="grid-cell !justify-start">
              <span className="cell-index">Live Bounties &amp; GHSAs (35)</span>
              <ul className="mt-3 list-none divide-y divide-[var(--color-line)] p-0 text-xs">
                {disclosures.map((d) => (
                  <li key={d.target} className="flex items-baseline justify-between gap-2 py-2.5">
                    <div>
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                      >
                        {d.target} ↗
                      </a>
                      <span className="block text-[0.72rem] text-[var(--color-muted)]">
                        {d.stack} · {d.researcher}
                      </span>
                    </div>
                    <span className="font-mono font-semibold text-[var(--color-danger)] whitespace-nowrap">
                      {d.countLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid-cell !justify-start">
              <span className="cell-index">Audit Contest Podiums (11× #1)</span>
              <ul className="mt-3 list-none divide-y divide-[var(--color-line)] p-0 text-xs">
                {contestPodiums.slice(0, 7).map((c) => (
                  <li key={c.project} className="flex items-baseline justify-between gap-2 py-2">
                    <div>
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                      >
                        {c.project} ↗
                      </a>
                      <span className="block text-[0.7rem] text-[var(--color-muted)]">
                        {c.platform} · {c.stack}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-[var(--color-accent)]">{c.placement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid-cell !justify-start">
              <span className="cell-index">CTFs &amp; Sprints</span>
              <ul className="mt-3 list-none divide-y divide-[var(--color-line)] p-0 text-xs">
                {ctfRecords.map((r) => (
                  <li key={r.event} className="flex items-baseline justify-between gap-2 py-2.5">
                    <span className="font-semibold text-[var(--color-ink)]">{r.event}</span>
                    <span className="font-mono font-bold text-[var(--color-ink)] whitespace-nowrap">{r.result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="research" className="studio-section alt-surface" aria-labelledby="research-title">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Publications</div>
            <h2 id="research-title">Source-level research</h2>
            <p>
              12 technical studies written and cross-reviewed by ret2basic.eth and JesJupyter.
            </p>
            <Link href="/blog" className="inline-action">
              All 12 articles <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            <div className="architectural-grid-2">
              {seriesResearch.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
                >
                  <div>
                    <span className="cell-index">{s.meta}</span>
                    <h3 className="group-hover:text-[var(--color-accent)]">{s.title}</h3>
                    <p>{s.summary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-accent)]">
                    Read series <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <ul className="m-0 list-none divide-y divide-[var(--color-line)] border border-[var(--color-line)] bg-[var(--color-surface)] p-0">
              {standaloneResearch.map((post) => (
                <li key={post.href}>
                  <Link
                    href={post.href}
                    className="group flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 no-underline transition-colors hover:bg-[var(--color-canvas)]"
                  >
                    <div>
                      <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[var(--color-accent)]">
                        {post.meta}
                      </span>
                      <div className="mt-0.5 text-sm font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                        {post.title}
                      </div>
                    </div>
                    <ArrowRight size={15} className="text-[var(--color-faint)] group-hover:text-[var(--color-accent)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <IntakeActions />
    </PageShell>
  )
}
