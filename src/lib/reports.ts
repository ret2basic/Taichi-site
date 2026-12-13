import { PORTFOLIO_URL } from './constants'

export interface DirectEngagement {
  project: string
  year: string
  ecosystem: string
  scope: string
  high: number
  medium: number
  href?: string
  status: 'Public report' | 'Client engagement'
}

export interface ContestWin {
  project: string
  platform: string
  scope: string
  placement: string
  href: string
}

export const directEngagements: DirectEngagement[] = [
  {
    project: 'Isle V2',
    year: '2026',
    ecosystem: 'EVM',
    scope: 'Credit-facility lending & receivables pools',
    high: 3,
    medium: 11,
    status: 'Client engagement',
  },
  {
    project: 'Lazyotter',
    year: '2024',
    ecosystem: 'EVM',
    scope: 'ERC-4626 multi-strategy yield vault',
    high: 1,
    medium: 10,
    href: 'https://hackmd.io/Cnca7g23RdiUJCdZKh06lw',
    status: 'Public report',
  },
  {
    project: 'Lambo',
    year: '2024',
    ecosystem: 'EVM',
    scope: 'Virtual liquidity & AMM launch protocol',
    high: 1,
    medium: 4,
    status: 'Client engagement',
  },
]

export const firstPlaceWins: ContestWin[] = [
  {
    project: 'ZKsync Era',
    platform: 'Code4rena',
    scope: 'L2 zkEVM rollup execution & system contracts',
    placement: '#1',
    href: 'https://code4rena.com/audits/2023-10-zksync-era',
  },
  {
    project: 'Arbitrum BoLD',
    platform: 'Code4rena',
    scope: 'Permissionless fraud-proof dispute protocol',
    placement: '#1',
    href: 'https://code4rena.com/audits/2024-05-arbitrum-bold',
  },
  {
    project: 'Coinbase SpendPermission',
    platform: 'Cantina',
    scope: 'Smart wallet delegated spending & account abstraction',
    placement: '#1',
    href: 'https://cantina.xyz/competitions/6837e02a-0a87-4577-a047-4e1ea71cff01/leaderboard',
  },
  {
    project: 'OneWorld',
    platform: 'CodeHawks',
    scope: 'Smart contract protocol review',
    placement: '#1',
    href: 'https://codehawks.cyfrin.io/c/2024-11-one-world/results?lt=contest&page=1&sc=reward&sj=reward&t=leaderboard',
  },
  {
    project: 'Arcade.xyz',
    platform: 'Cantina',
    scope: 'NFT collateralized lending & escrow',
    placement: '#1',
    href: 'https://x.com/cantinaxyz/status/1780354738040541307',
  },
  {
    project: 'Maia DAO Ecosystem',
    platform: 'Code4rena',
    scope: 'Omnichain liquidity, bridge accounting & governance',
    placement: '#1',
    href: 'https://code4rena.com/audits/2023-05-maia-dao-ecosystem',
  },
]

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
  project: 'Maia DAO',
  directory: '2023-05-maia',
  scope: 'Omnichain liquidity & bridge accounting',
  high: 14,
  medium: 6,
})

export const relatedReports = [
  { project: 'Tapioca', directory: '2023-07-tapioca', scope: 'Omnichain money market', high: 5, medium: 6 },
  { project: 'AI Arena', directory: '2024-02-ai-arena', scope: 'Staking & game settlement contracts', high: 5, medium: 3 },
  { project: 'Salty.IO', directory: '2024-01-saltyio', scope: 'Automated market maker & arbitrage', high: 1, medium: 7 },
].map(publishedReport)

export const reports = [maiaReport, ...relatedReports]
