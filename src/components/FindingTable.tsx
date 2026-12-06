import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_URL } from '@/lib/constants'

const reports = [
  { project: 'Maia DAO', directory: '2023-05-maia', high: 14, medium: 6 },
  { project: 'Tapioca', directory: '2023-07-tapioca', high: 5, medium: 6 },
  { project: 'AI Arena', directory: '2024-02-ai-arena', high: 5, medium: 3 },
  { project: 'Salty.IO', directory: '2024-01-saltyio', high: 1, medium: 7 },
].map(report => ({
  ...report,
  href: PORTFOLIO_URL + '/blob/main/Code4rena/' + report.directory + '/' + report.directory + '.md',
  total: report.high + report.medium,
}))

export function FindingCards() {
  return (
    <ul className="report-cards">
      {reports.map(({ project, high, medium, total, href }) => (
        <li key={href}>
          <a className="report-card" href={href}>
            <h3>{project}<ArrowUpRight size={18} aria-hidden="true" /></h3>
            <p className="report-total"><strong>{total}</strong> findings</p>
            <div className="report-bar" aria-hidden="true"><i style={{ width: (high / total * 100) + '%' }} /></div>
            <p className="report-levels"><span>{high} high</span><span>{medium} medium</span></p>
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
