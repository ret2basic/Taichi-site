import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3, FileCode2, LockKeyhole, MessageCircle, ShieldCheck } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { EMAIL, TELEGRAM_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Request a Smart Contract Security Audit',
  description:
    'Share your repository, architecture, target chain, and launch window with Taichi Audit Group. Fit and availability are normally answered within 24–48 hours.',
  alternates: { canonical: '/request-audit' },
  openGraph: {
    title: 'Request a Security Audit — Taichi Audit Group',
    description: 'Prepare an audit scope and check fit, availability, and next steps with Taichi Audit Group.',
    url: '/request-audit',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Taichi Audit Group Logo' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request a Security Audit — Taichi Audit Group',
    description: 'Prepare an audit scope and check fit, availability, and next steps with Taichi Audit Group.',
    images: ['/og-image.jpg'],
  },
}

const scopeChecklist = [
  'Repository or representative code and target commit',
  'Target chain, language, framework, and deployment status',
  'Architecture notes and the invariants the system must preserve',
  'External protocols, tokens, or proof systems in scope',
  'Approximate code-freeze, remediation, and launch dates',
  'Known concerns, prior reviews, and confidentiality needs',
]

const nextSteps = [
  {
    number: '01',
    title: 'We review the brief',
    text: 'We check technical fit, scope clarity, schedule, and which researchers should evaluate the system.',
  },
  {
    number: '02',
    title: 'We close scope gaps',
    text: 'If key inputs are missing, we ask focused questions before estimating cost or review time.',
  },
  {
    number: '03',
    title: 'You receive a proposal',
    text: 'The proposal defines target code, coverage, staffing, schedule, remediation window, and commercial terms.',
  },
]

export default function RequestAuditPage() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content">
        <section className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]">
              <ArrowLeft className="h-4 w-4" /> Review services first
            </Link>

            <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-20">
              <div>
                <div className="eyebrow">Audit intake</div>
                <h1 className="display-balance mt-7 max-w-5xl text-[clamp(3.25rem,8vw,6.8rem)] font-extrabold leading-[0.94]">
                  Tell us what needs to <span className="text-[var(--color-accent)]">survive production.</span>
                </h1>
                <p className="copy-balance mt-7 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                  Share enough context to understand the system, the risk, and the schedule. We normally reply with fit, availability, and next steps within 24–48 hours.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`mailto:${EMAIL}?subject=Audit%20scope%20request`}
                    data-umami-event="intake-email-scope"
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
                  >
                    Email the audit scope
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="intake-open-telegram"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-extrabold transition-colors hover:border-[var(--color-ink)]"
                  >
                    Talk on Telegram <MessageCircle className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <aside className="ink-card panel-shadow relative overflow-hidden rounded-[1.5rem] border border-white/10 p-7 sm:p-8">
                <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
                <div className="relative">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white/55">Before you submit</span>
                    <FileCode2 className="h-5 w-5 text-[var(--color-accent)]" />
                  </div>
                  <ul className="mt-5 space-y-4">
                    {scopeChecklist.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/65">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                    <Clock3 className="h-4 w-4 shrink-0 text-[#b9ee91]" />
                    <p className="text-xs leading-5 text-white/55">Response target: 24–48 hours for fit and next steps.</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
              <div>
                <div className="eyebrow">Scope checklist</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl">
                  The inputs behind an accurate proposal.
                </h2>
                <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                  You do not need a polished document. Links and concise notes are enough if they make the review surface and deadline clear.
                </p>
              </div>

              <ol className="grid gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
                {scopeChecklist.map((item, index) => (
                  <li key={item} className="min-h-40 bg-[var(--color-canvas)] p-5 sm:p-6">
                    <span className="font-mono text-[0.68rem] text-[var(--color-accent)]">0{index + 1}</span>
                    <p className="mt-9 text-sm font-bold leading-6">{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
              <div>
                <div className="eyebrow">After submission</div>
                <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] sm:text-5xl">
                  No black-box handoff.
                </h2>
                <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                  An audit request starts a scoping conversation. It does not commit either team until scope and terms are agreed.
                </p>
              </div>
              <ol className="border-t border-[var(--color-line)]">
                {nextSteps.map((step) => (
                  <li key={step.number} className="grid gap-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-[4rem_1fr_1.3fr]">
                    <span className="font-mono text-[0.7rem] tracking-[0.12em] text-[var(--color-accent)]">{step.number}</span>
                    <h3 className="text-lg font-extrabold tracking-[-0.025em]">{step.title}</h3>
                    <p className="text-sm leading-6 text-[var(--color-muted)]">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--color-line)] bg-[var(--color-surface)] py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            <article className="surface-card p-7">
              <LockKeyhole className="h-5 w-5 text-[var(--color-accent)]" />
              <h2 className="mt-10 text-xl font-extrabold tracking-[-0.035em]">Sensitive scope?</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                Email before sharing confidential code. NDA and publication expectations should be agreed before kickoff.
              </p>
              <a href={`mailto:${EMAIL}`} className="text-link mt-6 inline-flex">
                {EMAIL} <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
            <article className="surface-card p-7">
              <MessageCircle className="h-5 w-5 text-[var(--color-accent)]" />
              <h2 className="mt-10 text-xl font-extrabold tracking-[-0.035em]">Time-sensitive question?</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                Use the direct Telegram channel for a launch-critical timing question. Availability is still confirmed after scope review.
              </p>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-flex">
                Open Telegram <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
            <article className="surface-card p-7">
              <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" />
              <h2 className="mt-10 text-xl font-extrabold tracking-[-0.035em]">Still evaluating fit?</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                Review the engagement model, deliverables, preparation checklist, and FAQ before sending a repository.
              </p>
              <Link href="/services" className="text-link mt-6 inline-flex">
                Read audit services <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </section>

        <section className="bg-[var(--color-canvas)] px-4 py-24 sm:px-6 lg:px-8">
          <div className="ink-card panel-shadow relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 p-8 text-center sm:p-12">
            <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
            <div className="relative">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/55">Intake open</p>
              <h2 className="display-balance mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.03] text-white sm:text-5xl">
                Ready to make the scope concrete?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55">
                Send the checklist items by email. If the scope is sensitive, contact us first and agree the confidentiality process before sharing code.
              </p>
              <a
                href={`mailto:${EMAIL}?subject=Audit%20scope%20request`}
                data-umami-event="intake-bottom-email-scope"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
              >
                Email the audit scope <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
