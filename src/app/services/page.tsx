import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  CircuitBoard,
  FileCheck2,
  Layers3,
  Network,
  ShieldCheck,
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { AUDIT_REQUEST_PATH, PORTFOLIO_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Smart Contract Audit Services',
  description:
    'Human-led security reviews for smart contracts, ZK integrations, wallets, exchanges, and high-risk protocol boundaries.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Smart Contract Audit Services — Taichi Audit Group',
    description: 'Competition-tested, source-level security reviews with at least two researchers and fix review included.',
    url: '/services',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Taichi Audit Group Logo' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Contract Audit Services — Taichi Audit Group',
    description: 'Competition-tested, source-level security reviews with at least two researchers and fix review included.',
    images: ['/og-image.jpg'],
  },
}

const serviceLines = [
  {
    icon: Braces,
    title: 'Protocol security audits',
    description:
      'Manual, invariant-led review of EVM, Solana, Move, CosmWasm, and Cairo systems where asset accounting and state transitions are the core risk.',
    coverage: ['Threat model and trust boundaries', 'Accounting and economic invariants', 'Privilege, upgrade, and recovery paths'],
  },
  {
    icon: CircuitBoard,
    title: 'ZK and proof integrations',
    description:
      'Review of verifier wiring, proof-dependent transitions, circuit assumptions, and the gap between what a proof establishes and what a contract enforces.',
    coverage: ['Public-input binding', 'Verifier and circuit assumptions', 'On-chain / off-chain consistency'],
  },
  {
    icon: Network,
    title: 'Wallets and hybrid systems',
    description:
      'End-to-end review of signing flows, APIs, exchange or wallet backends, and custody-adjacent boundaries that cannot be understood from contracts alone.',
    coverage: ['Authorization and signing flows', 'API and backend trust boundaries', 'Cross-system failure modes'],
  },
  {
    icon: Layers3,
    title: 'Integration and upgrade reviews',
    description:
      'Focused review for adapters, callbacks, wrappers, migrations, token edge cases, and changes that alter the assumptions between deployed components.',
    coverage: ['Callback and reentrancy surfaces', 'Oracle and token assumptions', 'Migration and compatibility risk'],
  },
]

const process = [
  {
    number: '01',
    title: 'Fit and availability',
    text: 'Send the target repository, chain, launch window, and the behavior that matters most. We normally respond within 24–48 hours.',
  },
  {
    number: '02',
    title: 'Scope and proposal',
    text: 'We review code size, complexity, dependencies, documentation, and schedule before proposing coverage, staffing, timing, and commercial terms.',
  },
  {
    number: '03',
    title: 'Model and attack',
    text: 'At least two researchers map assets, actors, trust boundaries, and invariants, then challenge dangerous paths independently and together.',
  },
  {
    number: '04',
    title: 'Report and discuss',
    text: 'Findings include impact, root cause, affected paths, and actionable remediation. Critical questions are discussed during the review, not saved for the end.',
  },
  {
    number: '05',
    title: 'Verify fixes',
    text: 'One focused review of fixes submitted within the agreed remediation window is included for in-scope findings.',
  },
]

const deliverables = [
  'Agreed scope and review commit',
  'Coverage and trust-boundary summary',
  'Severity-ranked findings with technical evidence',
  'Concrete remediation guidance',
  'Direct clarification channel during the engagement',
  'Focused fix review and final finding status',
]

const fitSignals = [
  'The system moves or controls meaningful value.',
  'Protocol-specific accounting, math, or permissions matter.',
  'The code integrates external protocols, tokens, or proofs.',
  'The team can provide a stable review commit and answer design questions.',
]

const preparation = [
  'Repository or code archive and target commit',
  'Architecture overview, specifications, and intended invariants',
  'Target chain, compiler, deployment, and test instructions',
  'External dependencies and privileged roles',
  'Known limitations, prior reviews, and unresolved concerns',
  'Code-freeze, remediation, and launch dates',
]

const faqs = [
  {
    question: 'How is an audit priced?',
    answer:
      'Pricing is scoped from complexity, review surface, dependencies, documentation quality, staffing, and schedule. Share a stable commit or representative repository so we can give a defensible proposal instead of a misleading flat rate.',
  },
  {
    question: 'How long does a review take?',
    answer:
      'The review window depends on the system and current availability. We usually confirm fit and next steps within 24–48 hours, then include the proposed review and remediation windows in the scope.',
  },
  {
    question: 'Do you work under NDA?',
    answer:
      'Confidentiality and report publication are agreed before kickoff. If the repository or design is sensitive, email us before sharing confidential material.',
  },
  {
    question: 'Does the code need to be frozen?',
    answer:
      'A stable target commit is essential for reliable coverage. Necessary changes can be discussed during the review, but material feature changes may need to be separately scoped.',
  },
  {
    question: 'Is remediation review included?',
    answer:
      'Yes. One focused review of fixes submitted within the agreed remediation window is included for in-scope findings. Larger redesigns, later rounds, or newly introduced scope may require a separate estimate.',
  },
  {
    question: 'Can an audit guarantee the system is secure?',
    answer:
      'No credible audit can make that guarantee. An audit reduces risk within a defined scope and time window; testing, monitoring, access controls, incident response, and responsible launch practices remain part of the security model.',
  },
]

export default function ServicesPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Smart Contract Security Audits',
    provider: {
      '@type': 'Organization',
      name: 'Taichi Audit Group',
      url: 'https://taichiaudit.com',
    },
    areaServed: 'Worldwide',
    serviceType: [
      'Smart contract security audit',
      'ZK integration security review',
      'Wallet and exchange security review',
      'Protocol integration security review',
    ],
    url: 'https://taichiaudit.com/services',
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
        />

        <section className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="eyebrow">Audit services</div>
            <h1 className="display-balance mt-7 max-w-6xl text-[clamp(3.2rem,7.5vw,6.8rem)] font-extrabold leading-[0.94] text-[var(--color-ink)]">
              Human-led review for systems where <span className="text-[var(--color-accent)]">the edges matter.</span>
            </h1>
            <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-7 lg:grid-cols-[1fr_1.1fr]">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-[var(--color-faint)]">
                Smart contracts / ZK / wallets / exchanges
              </p>
              <div>
                <p className="copy-balance text-lg leading-8 text-[var(--color-muted)]">
                  Taichi audits protocol logic, asset flows, and the integration boundaries where individually correct components can still produce a critical failure.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={AUDIT_REQUEST_PATH}
                    data-umami-event="services-request-audit"
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
                  >
                    Check fit and availability
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                  >
                    Review public evidence
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="eyebrow">Engagement types</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl lg:text-6xl">
                Scope the risk, not a generic checklist.
              </h2>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {serviceLines.map((service, index) => (
                <article key={service.title} className="surface-card hairline-top p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <service.icon className="h-5 w-5 text-[var(--color-accent)]" />
                    <span className="font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-faint)]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-12 text-2xl font-extrabold tracking-[-0.04em]">{service.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[var(--color-muted)]">{service.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-[var(--color-line)] pt-5">
                    {service.coverage.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ink-card relative overflow-hidden py-24 sm:py-28">
          <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div>
                <div className="eyebrow !text-white/60">Engagement flow</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                  Clear before, direct during, verified after.
                </h2>
                <p className="mt-6 max-w-md text-base leading-7 text-white/55">
                  The review starts with a defined commit and includes one focused review of agreed fixes submitted within the remediation window.
                </p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-white/70">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                  At least two researchers
                </div>
              </div>

              <ol className="border-t border-white/15">
                {process.map((step) => (
                  <li key={step.number} className="grid gap-4 border-b border-white/15 py-7 sm:grid-cols-[4rem_1fr_1.35fr]">
                    <span className="font-mono text-[0.7rem] tracking-[0.12em] text-[var(--color-accent)]">{step.number}</span>
                    <h3 className="text-lg font-bold tracking-[-0.025em] text-white">{step.title}</h3>
                    <p className="text-sm leading-6 text-white/55">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <div className="eyebrow">What you receive</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl">
                  Evidence your engineers can act on.
                </h2>
                <div className="mt-9 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)]">
                  {deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-3 border-b border-[var(--color-line)] px-5 py-4 last:border-b-0 sm:px-6">
                      <FileCheck2 className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                      <span className="text-sm font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="eyebrow">A strong fit</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl">
                  Ready enough to review, important enough to challenge.
                </h2>
                <ul className="mt-9 space-y-4">
                  {fitSignals.map((item) => (
                    <li key={item} className="flex gap-4 border-b border-[var(--color-line)] pb-4 text-sm leading-6 text-[var(--color-muted)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-6 text-[var(--color-muted)]">
                  Still changing architecture or unsure what to scope? Send the current design and launch constraints; we will tell you what needs to stabilize before a review is useful.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--color-line)] bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
              <div>
                <div className="eyebrow">Prepare the scope</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl">
                  A better brief produces a better review.
                </h2>
                <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                  These inputs let us estimate the work accurately and spend review time on system risk rather than reconstructing basic context.
                </p>
              </div>
              <ol className="grid gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
                {preparation.map((item, index) => (
                  <li key={item} className="min-h-36 bg-[var(--color-canvas)] p-5 sm:p-6">
                    <span className="font-mono text-[0.68rem] text-[var(--color-accent)]">0{index + 1}</span>
                    <p className="mt-8 text-sm font-bold leading-6">{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="eyebrow">Questions before scoping</div>
            <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl">Audit FAQ</h2>
            <div className="mt-12 border-t border-[var(--color-line)]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group border-b border-[var(--color-line)] py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-extrabold tracking-[-0.025em] marker:content-none">
                    {faq.question}
                    <span aria-hidden="true" className="font-mono text-xl font-normal text-[var(--color-accent)] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-7 pr-10 text-sm leading-7 text-[var(--color-muted)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] px-4 pb-24 sm:px-6 lg:px-8">
          <div className="ink-card panel-shadow relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-12 lg:p-16">
            <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/55">Next step</p>
                <h2 className="display-balance mt-6 max-w-3xl text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                  Give us the system, the stakes, and the date.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/55">
                  We will reply with fit, availability, missing scope information, and a clear path to a proposal.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Link
                  href={AUDIT_REQUEST_PATH}
                  data-umami-event="services-bottom-request-audit"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
                >
                  Start an audit request
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-white/65 transition-colors hover:text-white"
                >
                  Inspect the full public portfolio <ArrowUpRight className="h-4 w-4" />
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
