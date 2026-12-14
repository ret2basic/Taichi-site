import { ArrowUpRight } from 'lucide-react'
import { JESJUPYTER_URL, RET2BASIC_URL, STATS } from '@/lib/constants'

export default function StatsSection() {
  const metrics = [
    { value: STATS.engagements, label: 'Combined Audits & Contests' },
    { value: STATS.critMedFindings, label: 'Recorded Crit–Med Findings' },
    { value: `${STATS.firstPlaceWins}×`, label: `1st Places (${STATS.contestTop3} Top 3)` },
    { value: STATS.bountiesAndAdvisories, label: 'Live Bounties & GHSAs' },
  ]

  return (
    <section aria-label="Track record summary" className="border-b border-[var(--color-line)] bg-[var(--color-elevated)] py-7">
      <div className="taichi-sheet">
        <div className="architectural-grid-2 sm:!grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="grid-cell !p-4">
              <strong className="font-mono text-2xl font-bold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                {m.value}
              </strong>
              <span className="mt-1.5 text-xs font-semibold text-[var(--color-muted)]">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
          <span>Every record on this page is sourced from the co-founders’ individual archives:</span>
          <div className="flex flex-wrap gap-4">
            <a href={`${RET2BASIC_URL}audits.html`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              ret2basic.me/audits.html (77) <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href={`${JESJUPYTER_URL}portfolio/`} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
              jesjupyter.xyz/portfolio (99+) <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
