import { PORTFOLIO_URL } from '@/lib/constants'

const reports = [
  { project: 'Maia DAO', directory: '2023-05-maia', high: 14, medium: 6 },
  { project: 'Tapioca', directory: '2023-07-tapioca', high: 5, medium: 6 },
  { project: 'AI Arena', directory: '2024-02-ai-arena', high: 5, medium: 3 },
  { project: 'Salty.IO', directory: '2024-01-saltyio', high: 1, medium: 7 },
]

export function FindingTable() {
  return (
    <table className="finding-table">
      <caption className="sr-only">High and medium findings in selected Taichi contest reports</caption>
      <thead><tr><th scope="col">Report</th><th scope="col">High</th><th scope="col">Medium</th><th scope="col">Total</th></tr></thead>
      <tbody>
        {reports.map(({ project, directory, high, medium }) => (
          <tr key={directory}>
            <th scope="row"><a href={PORTFOLIO_URL + '/blob/main/Code4rena/' + directory + '/' + directory + '.md'}>{project} <span aria-hidden="true">↗</span></a></th>
            <td>{high}</td><td>{medium}</td><td>{high + medium}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
