import { ArrowUpRight } from 'lucide-react'
import { COFOUNDER_URL, FOUNDER_URL, STATS } from '@/lib/constants'

export default function StatsSection() {
  const metrics = [
    { value: STATS.engagements, label: 'Combined Audits & Contests' },
    { value: STATS.highImpactFindings, label: 'Recorded Crit–Med Findings' },
    { value: STATS.firstPlaceWins, label: 'First-Place Finishes (21+ Top 3)' },
    { value: STATS.bountiesAndAdvisories, label: 'Bounties & Security Advisories' },
  ]

  return (
    <section aria-label="Track record summary" className="border-b border-[var(--color-line)] bg-[var(--color-elevated)] py-8">
      <div className="taichi-sheet">
        <div className="architectural-grid-2 sm:!grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="grid-cell !p-5">
              <strong className="font-mono text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                {m.value}
              </strong>
              <span className="mt-2 text-xs font-semibold text-[var(--color-muted)]">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
          <span>
            All engagement counts, competition placements, and advisories derive directly from the two co-founders’
            verified ledgers.
          </span>
          <div className="flex flex-wrap gap-4">
            <a href={`${FOUNDER_URL}audits.html`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              ret2basic.eth Ledger (77 Audits) <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={`${COFOUNDER_URL}portfolio/`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              JesJupyter Ledger (99+ Audits) <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
