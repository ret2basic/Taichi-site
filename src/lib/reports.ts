import { PORTFOLIO_URL } from './constants'

type Report = { project: string; directory: string; scope: string; high: number; medium: number }

function publishedReport(report: Report) {
  return {
    ...report,
    year: report.directory.slice(0, 4),
    href: PORTFOLIO_URL + '/blob/main/Code4rena/' + report.directory + '/' + report.directory + '.md',
    total: report.high + report.medium,
  }
}

export const maiaReport = publishedReport({
  project: 'Maia DAO', directory: '2023-05-maia', scope: 'Cross-chain liquidity', high: 14, medium: 6,
})

export const relatedReports = [
  { project: 'Tapioca', directory: '2023-07-tapioca', scope: 'Cross-chain lending', high: 5, medium: 6 },
  { project: 'AI Arena', directory: '2024-02-ai-arena', scope: 'Onchain game assets', high: 5, medium: 3 },
  { project: 'Salty.IO', directory: '2024-01-saltyio', scope: 'Decentralized exchange', high: 1, medium: 7 },
].map(publishedReport)

export const reports = [maiaReport, ...relatedReports]
