import { ArrowUpRight } from 'lucide-react'
import { COFOUNDER_URL, FOUNDER_URL, PORTFOLIO_URL, STATS } from '@/lib/constants'

export default function StatsSection() {
  const metrics = [
    { value: STATS.competitions, label: 'Client & Competitive Reviews' },
    { value: STATS.firstPlaceWins, label: 'First-Place Finishes' },
    { value: STATS.contestTop3, label: 'Top-3 Podium Finishes' },
    { value: STATS.reviewersPerScope, label: 'Senior Researchers / Scope' },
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
          <span>Public reports and contest proofs are archived on GitHub; individual multi-VM records are maintained on the founder’s ledger.</span>
          <div className="flex flex-wrap gap-4">
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              GitHub Portfolio <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={`${FOUNDER_URL}audits.html`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              ret2basic.eth Archive <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={`${COFOUNDER_URL}portfolio/`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              JesJupyter Portfolio <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
