import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Braces, CircuitBoard, Layers3, Network, ShieldCheck } from 'lucide-react'
import { AUDIT_REQUEST_URL } from '@/lib/constants'

const auditScopes = [
  {
    icon: Braces,
    title: 'Smart contract systems',
    description: 'EVM, Move, Solana, CosmWasm, and Cairo systems with complex asset and state transitions.',
    detail: 'Protocols · vaults · bridges',
  },
  {
    icon: CircuitBoard,
    title: 'ZK integrations',
    description: 'Verifier wiring, proof-dependent state transitions, circuit assumptions, and trusted boundaries.',
    detail: 'Proofs · verifiers · circuits',
  },
  {
    icon: Network,
    title: 'Web2–Web3 products',
    description: 'Exchange backends, wallets, APIs, signing flows, and off-chain systems touching user assets.',
    detail: 'Wallets · exchanges · APIs',
  },
  {
    icon: Layers3,
    title: 'Integration risk',
    description: 'Adapters, callbacks, wrappers, share accounting, cross-protocol assumptions, and liquidity edges.',
    detail: 'Accounting · callbacks · oracles',
  },
]

const reviewSteps = [
  {
    number: '01',
    title: 'Model the system',
    description: 'Map assets, actors, trust boundaries, user flows, and the invariants the protocol must preserve.',
  },
  {
    number: '02',
    title: 'Trace dangerous paths',
    description: 'Follow accounting changes, callbacks, liquidation branches, oracle reads, CPI boundaries, and admin operations.',
  },
  {
    number: '03',
    title: 'Challenge the model',
    description: 'Two or more researchers attack the design from separate subsystems and vulnerability classes.',
  },
  {
    number: '04',
    title: 'Verify remediation',
    description: 'Re-review patched code against root causes and adjacent edge cases. Fix review is included by default.',
  },
]

const research = [
  {
    href: '/morpho',
    label: '05-part internals series',
    title: 'Morpho, from markets to integration risk.',
    description: 'A source-level journey through Morpho Blue, IRMs, oracles, MetaMorpho, and the assumptions integrators inherit.',
    image: '/images/blog/Morpho.jpg',
    className: 'lg:col-span-2',
  },
  {
    href: '/solana-security',
    label: '04-part security series',
    title: 'Solana attack surfaces, traced.',
    description: 'Account creation, Anchor initialization, stale CPI state, and Token2022 semantics.',
    image: '/images/blog/Solana.jpg',
    className: '',
  },
  {
    href: '/blog/solv-protocol-hack-analysis',
    label: 'Incident analysis',
    title: 'One deposit. Two mints. $2.7M lost.',
    description: 'The Solv callback path reconstructed from source to exploit.',
    image: '/images/blog/solv_protocol_hack_analysis.png',
    className: '',
  },
  {
    href: '/blog/elliptic-curve-attacks-small-subgroup',
    label: 'Cryptography',
    title: 'Invalid curves and small subgroups.',
    description: 'The group theory and implementation mistakes behind key-recovery attacks.',
    image: '/images/blog/elliptic-curve-attacks.jpg',
    className: 'lg:col-span-2',
  },
]

export default function StatsSection() {
  return (
    <>
      <section id="capabilities" className="bg-[var(--color-surface)] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
            <div>
              <div className="eyebrow">Where we go deep</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.02] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
                Review the system, not just the files.
              </h2>
            </div>
            <div className="lg:pt-8">
              <p className="copy-balance max-w-3xl text-lg leading-8 text-[var(--color-muted)]">
                The highest-impact failures often live between components: a callback that breaks accounting,
                a proof assumption that is not enforced on-chain, or an API boundary that changes who can sign.
                That is where our reviews begin.
              </p>
              <a href={AUDIT_REQUEST_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-7 inline-flex">
                Discuss your attack surface <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid overflow-hidden border border-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
            {auditScopes.map((scope, index) => (
              <article
                key={scope.title}
                className="group relative min-h-[17rem] border-b border-[var(--color-line)] bg-[var(--color-canvas)] p-6 transition-colors hover:bg-[var(--color-elevated)] sm:min-h-[20rem] sm:border-r lg:min-h-[22rem] lg:border-b-0 lg:p-7 [&:nth-child(2n)]:sm:border-r-0 [&:nth-child(2n)]:lg:border-r [&:last-child]:border-b-0 [&:last-child]:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <scope.icon className="h-5 w-5 text-[var(--color-accent)]" />
                  <span className="font-mono text-[0.6rem] tracking-[0.12em] text-[var(--color-faint)]">0{index + 1}</span>
                </div>
                <div className="absolute inset-x-6 bottom-6 lg:inset-x-7 lg:bottom-7">
                  <p className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">{scope.detail}</p>
                  <h3 className="text-xl font-extrabold tracking-[-0.035em] text-[var(--color-ink)]">{scope.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{scope.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ink-card relative overflow-hidden py-24 sm:py-28">
        <div className="micro-grid absolute inset-0 text-white opacity-[0.09]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
            <div>
              <div className="eyebrow !text-white/60">Review model</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                Human judgment, made systematic.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-white/55">
                Tools widen coverage. Researchers decide what matters. Every engagement turns a protocol model into explicit paths to challenge.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-white/70">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                Minimum two researchers
              </div>
            </div>

            <ol className="border-t border-white/15">
              {reviewSteps.map((step) => (
                <li key={step.number} className="group grid gap-4 border-b border-white/15 py-7 sm:grid-cols-[4rem_1fr_1.3fr] sm:items-start">
                  <span className="font-mono text-[0.7rem] tracking-[0.12em] text-[var(--color-accent)]">{step.number}</span>
                  <h3 className="text-lg font-bold tracking-[-0.025em] text-white">{step.title}</h3>
                  <p className="text-sm leading-6 text-white/50 transition-colors group-hover:text-white/70">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <div className="eyebrow">Open research</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
                See how we reason before you hire us.
              </h2>
            </div>
            <Link href="/blog" className="text-link inline-flex shrink-0">
              All research <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {research.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative min-h-[21rem] overflow-hidden rounded-[1.5rem] bg-[var(--color-panel)] sm:min-h-[24rem] lg:min-h-[25rem] ${item.className}`}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={item.className ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
                  className="object-cover opacity-35 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">{item.label}</p>
                  <h3 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight tracking-[-0.04em] text-white sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">
                    Read the work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
