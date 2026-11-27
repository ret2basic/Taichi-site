import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpenText, FileSearch, Flag, ShieldCheck, Trophy } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { AUDIT_REQUEST_PATH, PORTFOLIO_URL, STATS, WRITEUPS_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Selected Security Work & Public Track Record',
  description:
    'Inspect Taichi Audit Group’s public contest results, security findings, CTF record, and source-level research.',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Selected Security Work — Taichi Audit Group',
    description: 'Public, inspectable evidence from competitive audits, security findings, CTFs, and technical research.',
    url: '/work',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Taichi Audit Group Logo' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selected Security Work — Taichi Audit Group',
    description: 'Public, inspectable evidence from competitive audits, security findings, CTFs, and technical research.',
    images: ['/og-image.jpg'],
  },
}

const selectedResults = [
  {
    name: 'ZKsync Era',
    platform: 'Code4rena',
    result: '1st place',
    focus: 'L2 protocol',
    href: 'https://code4rena.com/audits/2023-10-zksync-era',
  },
  {
    name: 'Maia DAO Ecosystem',
    platform: 'Code4rena',
    result: '1st place',
    focus: 'DeFi system',
    href: 'https://code4rena.com/audits/2023-05-maia-dao-ecosystem',
  },
  {
    name: 'Arbitrum BoLD',
    platform: 'Code4rena',
    result: '1st place',
    focus: 'Dispute protocol',
    href: 'https://code4rena.com/audits/2024-05-arbitrum-bold',
  },
  {
    name: 'Arcade.xyz',
    platform: 'Cantina',
    result: '1st place',
    focus: 'Protocol review',
    href: 'https://x.com/cantinaxyz/status/1780354738040541307',
  },
  {
    name: 'Coinbase SpendPermission',
    platform: 'Cantina',
    result: '1st place',
    focus: 'Account abstraction',
    href: 'https://cantina.xyz/competitions/6837e02a-0a87-4577-a047-4e1ea71cff01/leaderboard',
  },
  {
    name: 'OneWorld',
    platform: 'CodeHawks',
    result: '1st place',
    focus: 'Smart contracts',
    href: 'https://codehawks.cyfrin.io/c/2024-11-one-world/results?lt=contest&page=1&sc=reward&sj=reward&t=leaderboard',
  },
]

const findingRecords = [
  {
    name: 'Maia DAO',
    count: 'Portfolio: 14 High · 6 Medium',
    note: 'Portfolio-recorded findings across a broad DeFi ecosystem review.',
    href: 'https://github.com/TaiChiAuditGroup/Portfolio/blob/main/Code4rena/2023-05-maia/2023-05-maia.md',
  },
  {
    name: 'Tapioca',
    count: 'Portfolio: 5 High · 6 Medium',
    note: 'Taichi portfolio record covering multiple high-impact protocol paths.',
    href: 'https://github.com/TaiChiAuditGroup/Portfolio/blob/main/Code4rena/2023-07-tapioca/2023-07-tapioca.md',
  },
  {
    name: 'AI Arena',
    count: 'Portfolio: 5 High · 3 Medium',
    note: 'Taichi portfolio finding record from the Code4rena review.',
    href: 'https://github.com/TaiChiAuditGroup/Portfolio/blob/main/Code4rena/2024-02-ai-arena/2024-02-ai-arena.md',
  },
  {
    name: 'Salty.IO',
    count: 'Portfolio: 1 High · 7 Medium',
    note: 'Taichi portfolio record showing depth beyond a single headline issue.',
    href: 'https://github.com/TaiChiAuditGroup/Portfolio/blob/main/Code4rena/2024-01-saltyio/2024-01-saltyio.md',
  },
]

const proofTypes = [
  {
    icon: Trophy,
    title: 'Contest placements',
    text: 'Measure repeated performance under open competition, independent judging, and fixed review windows.',
  },
  {
    icon: FileSearch,
    title: 'Public findings',
    text: 'Let engineering teams inspect issue framing, impact reasoning, affected paths, and technical specificity.',
  },
  {
    icon: Flag,
    title: 'CTF performance',
    text: 'Keeps exploit construction, debugging, and adversarial execution active—not only vulnerability classification.',
  },
  {
    icon: BookOpenText,
    title: 'Source-level research',
    text: 'Shows how the team models unfamiliar systems before a commercial conversation begins.',
  },
]

const research = [
  {
    label: 'Protocol internals',
    title: 'Morpho: markets, rates, oracles, vaults, and integration risk',
    text: 'A five-part source walkthrough from Morpho Blue primitives to MetaMorpho integration assumptions.',
    href: '/morpho',
  },
  {
    label: 'Runtime security',
    title: 'Solana attack surfaces, traced through code',
    text: 'A four-part series on account creation, Anchor initialization, stale CPI state, and Token2022 behavior.',
    href: '/solana-security',
  },
  {
    label: 'Incident reconstruction',
    title: 'The backing behind Solv’s BRO vault receipts',
    text: 'How receipt supply diverged from backing, which vault was affected, and when participants were compensated.',
    href: '/blog/solv-protocol-hack-analysis',
  },
]

export default function WorkPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Selected Taichi Audit Group competitive audit results',
    itemListElement: selectedResults.map((result, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${result.name} — ${result.result}`,
      url: result.href,
    })),
  }

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c') }}
        />

        <section className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="eyebrow">Selected work</div>
            <h1 className="display-balance mt-7 max-w-6xl text-[clamp(3.25rem,8vw,7rem)] font-extrabold leading-[0.94]">
              Evidence you can <span className="text-[var(--color-accent)]">open and inspect.</span>
            </h1>
            <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-7 lg:grid-cols-[1fr_1.1fr]">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-[var(--color-faint)]">
                Contests / findings / CTFs / research
              </p>
              <div>
                <p className="copy-balance text-lg leading-8 text-[var(--color-muted)]">
                  Public records do not replace diligence on a proposed engagement. They do make one thing easier: evaluating how Taichi finds, explains, and reasons about security failures before you share code.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={AUDIT_REQUEST_PATH}
                    data-umami-event="work-request-audit"
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
                  >
                    Discuss a review <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="work-open-full-portfolio"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-extrabold transition-colors hover:border-[var(--color-ink)]"
                  >
                    Full GitHub portfolio <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div>
                <div className="eyebrow">Track record</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl">
                  Repeated signal, not a single logo wall.
                </h2>
                <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                  Figures below are maintained from the public Taichi portfolio. Follow the linked contest and report records to verify the underlying evidence.
                </p>
              </div>
              <div className="grid grid-cols-2 overflow-hidden rounded-[1.5rem] border border-[var(--color-line)] sm:grid-cols-4">
                {[
                  { value: STATS.competitions, label: 'Competitive audits' },
                  { value: STATS.firstPlaceWins, label: 'First places' },
                  { value: STATS.contestTop3, label: 'Top 3 finishes' },
                  { value: STATS.hmFindings, label: 'H/M findings' },
                ].map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`bg-[var(--color-canvas)] p-5 sm:p-6 ${index % 2 === 0 ? 'border-r sm:border-r-0' : ''} ${index < 2 ? 'border-b sm:border-b-0' : ''} ${index > 0 ? 'sm:border-l' : ''}`}
                  >
                    <p className="text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">{stat.value}</p>
                    <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div role="table" aria-label="Selected competitive audit results" className="mt-14 overflow-hidden rounded-2xl border border-[var(--color-line)]">
              <div role="row" className="hidden grid-cols-[1.25fr_.7fr_.7fr_.8fr_auto] gap-4 border-b border-[var(--color-line)] bg-[var(--color-canvas)] px-6 py-4 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[var(--color-faint)] md:grid">
                <span role="columnheader">Contest</span>
                <span role="columnheader">Result</span>
                <span role="columnheader">Platform</span>
                <span role="columnheader">Focus</span>
                <span role="columnheader">Source</span>
              </div>
              {selectedResults.map((result) => (
                <article
                  key={result.name}
                  role="row"
                  className="grid gap-4 border-b border-[var(--color-line)] bg-[var(--color-canvas)] p-5 last:border-b-0 md:grid-cols-[1.25fr_.7fr_.7fr_.8fr_auto] md:items-center md:px-6"
                >
                  <div role="cell"><h3 className="text-lg font-extrabold tracking-[-0.03em]">{result.name}</h3></div>
                  <p role="cell" className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-accent)]">{result.result}</p>
                  <p role="cell" className="text-sm text-[var(--color-muted)]">{result.platform}</p>
                  <p role="cell" className="text-sm text-[var(--color-muted)]">{result.focus}</p>
                  <div role="cell">
                    <a
                      href={result.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold hover:text-[var(--color-accent)]"
                      aria-label={`Open source for ${result.name}`}
                    >
                      Verify <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-4 text-right font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--color-faint)]">
              Public portfolio data · verified {STATS.verifiedAt}
            </p>
            <p className="mt-3 text-right text-xs leading-5 text-[var(--color-faint)]">
              Contest platforms may display the member handle used for a submission; the Taichi portfolio records the corresponding group result.
            </p>
          </div>
        </section>

        <section className="ink-card relative overflow-hidden py-24 sm:py-28">
          <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="eyebrow !text-white/60">How to read the evidence</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl lg:text-6xl">
                Different signals answer different questions.
              </h2>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {proofTypes.map((proof, index) => (
                <article key={proof.title} className="min-h-[19rem] bg-[var(--color-panel)] p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <proof.icon className="h-5 w-5 text-[var(--color-accent)]" />
                    <span className="font-mono text-[0.65rem] text-white/35">0{index + 1}</span>
                  </div>
                  <h3 className="mt-16 text-xl font-extrabold tracking-[-0.035em] text-white">{proof.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/50">{proof.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <div className="eyebrow">Selected finding records</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl">
                  Open the finding records, not just the totals.
                </h2>
              </div>
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="text-link inline-flex shrink-0">
                Browse all records <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {findingRecords.map((record) => (
                <a
                  key={record.name}
                  href={record.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group surface-card hairline-top p-7 transition-colors hover:bg-[var(--color-elevated)] sm:p-8"
                >
                  <div className="flex items-center justify-between gap-6">
                    <FileSearch className="h-5 w-5 text-[var(--color-accent)]" />
                    <ArrowUpRight className="h-4 w-4 text-[var(--color-faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <h3 className="mt-12 text-2xl font-extrabold tracking-[-0.04em]">{record.name}</h3>
                  <p className="mt-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-accent)]">{record.count}</p>
                  <p className="mt-4 text-sm leading-6 text-[var(--color-muted)]">{record.note}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--color-line)] bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div>
                <div className="eyebrow">Research as diligence</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl">
                  See the reasoning before the engagement.
                </h2>
                <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                  Long-form work exposes how the team learns a system, traces state, tests assumptions, and communicates technical risk.
                </p>
              </div>
              <div className="border-t border-[var(--color-line)]">
                {research.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group grid gap-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-start"
                  >
                    <span className="font-mono text-[0.68rem] text-[var(--color-accent)]">0{index + 1}</span>
                    <span>
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">{item.label}</span>
                      <span className="mt-2 block text-xl font-extrabold tracking-[-0.035em]">{item.title}</span>
                      <span className="mt-2 block max-w-2xl text-sm leading-6 text-[var(--color-muted)]">{item.text}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-faint)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-accent)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="ink-card panel-shadow relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-12 lg:p-16">
            <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <div>
                <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/55">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                  Your system is the next evidence
                </div>
                <h2 className="display-balance mt-6 max-w-3xl text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                  Ask how this experience maps to your attack surface.
                </h2>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Link
                  href={AUDIT_REQUEST_PATH}
                  data-umami-event="work-bottom-request-audit"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
                >
                  Scope an audit <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={WRITEUPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white/65 transition-colors hover:text-white"
                >
                  Read CTF writeups <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
