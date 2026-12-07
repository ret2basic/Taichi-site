import { ArrowUpRight } from 'lucide-react'
import { relatedReports, reports } from '@/lib/reports'

export function RelatedReports() {
  return (
    <ul className="report-index">
      {relatedReports.map(report => (
        <li key={report.href}>
          <a href={report.href}>
            <span className="report-project">{report.project}<small>{report.scope}</small></span>
            <span className="index-total">{report.total} findings<small>{report.high} high · {report.medium} medium</small></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function FindingTable() {
  return (
    <table className="finding-table">
      <caption className="sr-only">High and medium findings in selected Taichi contest reports</caption>
      <thead><tr><th scope="col">Report</th><th scope="col">High</th><th scope="col">Medium</th><th scope="col">Total</th></tr></thead>
      <tbody>
        {reports.map(({ project, high, medium, total, href }) => (
          <tr key={href}>
            <th scope="row"><a href={href}>{project} <span aria-hidden="true">↗</span></a></th>
            <td>{high}</td><td>{medium}</td><td>{total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
