import { ArrowUpRight } from 'lucide-react'
import { relatedReports, reports } from '@/lib/reports'

export function RelatedReports() {
  return (
    <div className="architectural-grid-3">
      {relatedReports.map((report) => (
        <a
          key={report.href}
          href={report.href}
          target="_blank"
          rel="noopener noreferrer"
          className="grid-cell group no-underline hover:bg-[var(--color-canvas)]"
        >
          <div>
            <span className="cell-index">Code4rena · {report.year}</span>
            <h3 className="group-hover:text-[var(--color-accent)]">{report.project}</h3>
            <p>{report.scope}</p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3 font-mono text-xs">
            <span>
              <strong className="text-[var(--color-danger)]">{report.high}H</strong> · {report.medium}M
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--color-accent)]">
              Report <ArrowUpRight size={13} aria-hidden="true" />
            </span>
          </div>
        </a>
      ))}
    </div>
  )
}

export function FindingTable() {
  return (
    <div className="overflow-x-auto">
      <table className="ledger-table">
        <caption className="sr-only">High and medium findings in selected Taichi contest reports</caption>
        <thead>
          <tr>
            <th scope="col">Report</th>
            <th scope="col">Subsystem Scope</th>
            <th scope="col" className="num-col">
              High
            </th>
            <th scope="col" className="num-col">
              Medium
            </th>
            <th scope="col" className="num-col">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {reports.map(({ project, year, scope, high, medium, total, href }) => (
            <tr key={href}>
              <th scope="row">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                >
                  {project} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <span className="ml-2 font-mono text-xs font-normal text-[var(--color-faint)]">{year}</span>
              </th>
              <td className="text-[var(--color-muted)]">{scope}</td>
              <td className="num-col font-semibold text-[var(--color-danger)]">{high}</td>
              <td className="num-col">{medium}</td>
              <td className="num-col font-bold">{total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
