import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpenText, Flag, Trophy } from 'lucide-react'
import { PORTFOLIO_URL, STATS } from '@/lib/constants'

const evidence = [
  {
    icon: Trophy,
    label: 'Contest record',
    value: `${STATS.contestTop3Label} Top 3 finishes`,
    detail: `${STATS.firstPlaceWins} first-place results across high-complexity protocol reviews.`,
  },
  {
    icon: Flag,
    label: 'Adversarial practice',
    value: 'Remedy CTF 2025 · #7',
    detail: 'Ongoing CTF work keeps exploit construction—not just issue classification—in the review loop.',
  },
  {
    icon: BookOpenText,
    label: 'Published reasoning',
    value: 'Research you can inspect',
    detail: 'Source walkthroughs and incident analyses expose the depth and clarity of our reasoning.',
  },
]

export default function WhyChooseUsSection() {
  return (
    <section id="proof" className="border-y border-[var(--color-line)] bg-[var(--color-surface)] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="eyebrow">Verifiable signal</div>
            <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.03] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
              Trust the record, not the adjectives.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-[var(--color-muted)]">
              Security marketing is easy to write. Public placements, reproducible research,
              and findings that survive judging are harder to fake.
            </p>
            <div className="mt-8 flex flex-wrap gap-5">
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="text-link inline-flex">
                Open portfolio <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/about" className="text-link inline-flex">
                How we work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 overflow-hidden rounded-[1.5rem] border border-[var(--color-line)] sm:grid-cols-4">
              {[
                { value: STATS.competitions, label: 'Competitive audits' },
                { value: STATS.firstPlaceWins, label: 'First places' },
                { value: STATS.contestTop3, label: 'Top 3 finishes' },
                { value: STATS.hmFindings, label: 'H/M findings' },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`bg-[var(--color-canvas)] p-5 sm:p-6 ${
                    index % 2 === 0 ? 'border-r sm:border-r-0' : ''
                  } ${index < 2 ? 'border-b sm:border-b-0' : ''} ${index > 0 ? 'sm:border-l' : ''}`}
                >
                  <p className="text-3xl font-extrabold tracking-[-0.05em] text-[var(--color-ink)] sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-[var(--color-line)]">
              {evidence.map((item, index) => (
                <article key={item.label} className="grid gap-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-[3rem_1fr] sm:gap-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-canvas)]">
                    <item.icon className="h-4 w-4 text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[var(--color-faint)]">{item.label}</p>
                      <span className="font-mono text-[0.65rem] text-[var(--color-faint)]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold tracking-[-0.035em] text-[var(--color-ink)]">{item.value}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-[var(--color-accent-soft)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-xl text-sm font-semibold leading-6 text-[var(--color-ink)]">
                Every audit includes two or more researchers and a focused fix review by default.
              </p>
              <span className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--color-accent)]">No add-on fee</span>
            </div>
            <p className="mt-4 text-right font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--color-faint)]">
              Public portfolio data · verified {STATS.verifiedAt}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
