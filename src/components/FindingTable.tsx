import { ArrowUpRight } from 'lucide-react'
import { publishedReports } from '@/lib/reports'

export function FindingTable({ limit }: { limit?: number }) {
  const list = limit ? publishedReports.slice(0, limit) : publishedReports

  return (
    <div className="overflow-x-auto">
      <table className="ledger-table">
        <caption className="sr-only">Selected published audit reports by Taichi principals</caption>
        <thead>
          <tr>
            <th scope="col">Protocol</th>
            <th scope="col">Stack</th>
            <th scope="col">Reviewed Subsystem</th>
            <th scope="col" className="num-col">
              Findings
            </th>
            <th scope="col" className="num-col">
              Report
            </th>
          </tr>
        </thead>
        <tbody>
          {list.map((report) => (
            <tr key={report.project}>
              <th scope="row">
                <span className="font-bold text-[var(--color-ink)]">{report.project}</span>
                <span className="ml-2 font-mono text-xs font-normal text-[var(--color-faint)]">{report.year}</span>
                <span className="mt-0.5 block text-xs font-normal text-[var(--color-muted)]">{report.attribution}</span>
              </th>
              <td>
                <span className="badge-neutral">{report.ecosystem}</span>
              </td>
              <td className="text-[var(--color-muted)]">{report.scope}</td>
              <td className="num-col font-semibold text-[var(--color-danger)]">{report.findings}</td>
              <td className="num-col">
                <a
                  href={report.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)] hover:underline"
                >
                  Report <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
