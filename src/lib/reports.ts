export interface DirectEngagement {
  project: string
  year: string
  ecosystem: string
  scope: string
  findingsSummary: string
  href?: string
}

export interface ContestPodium {
  project: string
  platform: string
  ecosystem: string
  scope: string
  placement: string
  researcher: string
  href?: string
}

export interface PublishedReportRecord {
  project: string
  year: string
  ecosystem: string
  attribution: string
  scope: string
  findings: string
  href: string
}

export interface DisclosureAndBountyRecord {
  target: string
  category: string
  researcher: string
  summary: string
  impact: string
  href: string
}

/**
 * Direct Taichi Audit engagements listed across https://ret2basic.me/ and https://jesjupyter.xyz/portfolio/
 */
export const directEngagements: DirectEngagement[] = [
  {
    project: 'Isle V2',
    year: '2026',
    ecosystem: 'EVM',
    scope: 'Credit-facility lending & receivables pools',
    findingsSummary: '3 High · 11 Medium',
  },
  {
    project: 'Psy',
    year: '2025',
    ecosystem: 'ZK',
    scope: 'Zero-knowledge proving & node architecture',
    findingsSummary: '9 High/Crit · 14 Medium',
  },
  {
    project: 'LazyOtter',
    year: '2024',
    ecosystem: 'EVM',
    scope: 'ERC-4626 multi-strategy yield vault',
    findingsSummary: '1 High · 10 Medium',
    href: 'https://hackmd.io/Cnca7g23RdiUJCdZKh06lw',
  },
  {
    project: 'Lambo Win',
    year: '2024',
    ecosystem: 'EVM',
    scope: 'Virtual liquidity & AMM launchpad',
    findingsSummary: '1 High · 4 Medium',
  },
]

/**
 * Public competition podiums (#1–#3) strictly from https://ret2basic.me/ and https://jesjupyter.xyz/archive/
 */
export const contestPodiums: ContestPodium[] = [
  {
    project: 'SuiDEX DualDefense',
    platform: 'HackenProof',
    ecosystem: 'Move',
    scope: 'Uniswap V2-style AMM & yield farm (4 Criticals)',
    placement: '#1',
    researcher: 'ret2basic.eth',
    href: 'https://ret2basic.me/audits.html#move-suidex-dualdefense',
  },
  {
    project: 'Coinbase SpendPermission',
    platform: 'Cantina',
    ecosystem: 'EVM',
    scope: 'Smart wallet delegated spending & account abstraction',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/6837e02a-0a87-4577-a047-4e1ea71cff01/overview/leaderboard',
  },
  {
    project: 'Arcade.xyz',
    platform: 'Cantina',
    ecosystem: 'EVM',
    scope: 'NFT collateralized lending & escrow',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/c2e31b04-fbb2-4355-80ef-141d58b6e0cc/overview/leaderboard',
  },
  {
    project: 'OneWorld',
    platform: 'CodeHawks',
    ecosystem: 'EVM',
    scope: 'Marketplace & DAO governance contracts',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://codehawks.cyfrin.io/contests/cm2mxcaoo000112pvkwt2nb8u',
  },
  {
    project: 'EBSI Licence Registry',
    platform: 'CODESPECT',
    ecosystem: 'EVM',
    scope: 'DAO licence registry & access control',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://jesjupyter.xyz/archive/',
  },
  {
    project: 'Coinbase EIP-7702',
    platform: 'Cantina',
    ecosystem: 'EVM',
    scope: 'EIP-7702 delegated smart wallet implementation',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/b0a948cd-c861-4807-b36e-d680d82598bf/overview/leaderboard',
  },
  {
    project: 'Usual Pegasus',
    platform: 'Cantina',
    ecosystem: 'EVM',
    scope: 'Stablecoin order book & DEX mechanics',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/31a752e3-8ece-49b3-a9ee-d7294c659340/overview/leaderboard',
  },
  {
    project: 'Badger eBTC Zap',
    platform: 'Code4rena',
    ecosystem: 'EVM',
    scope: 'CDP lending zap router & leverage flows',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://code4rena.com/audits/2024-06-ebtc-zap-router',
  },
  {
    project: 'Cabal Liquid Staking',
    platform: 'Code4rena',
    ecosystem: 'Move',
    scope: 'Liquid staking token modules',
    placement: '#3',
    researcher: 'ret2basic.eth',
    href: 'https://code4rena.com/audits/2025-04-cabal-liquid-staking-token',
  },
  {
    project: 'Royco',
    platform: 'Cantina',
    ecosystem: 'EVM',
    scope: 'Incentive order book & ERC-4626 vaults',
    placement: '#3',
    researcher: 'JesJupyter · ret2basic.eth',
    href: 'https://cantina.xyz/code/fadb5a8f-e39c-4a6b-89f6-a03858bb8602/overview/leaderboard',
  },
]

/**
 * Representative public audit reports strictly from https://ret2basic.me/audits.html and https://jesjupyter.xyz/portfolio/
 */
export const publishedReports: PublishedReportRecord[] = [
  {
    project: 'LazyOtter',
    year: '2024',
    ecosystem: 'EVM',
    attribution: 'Taichi Audit',
    scope: 'ERC-4626 multi-strategy yield vault',
    findings: '1H · 10M',
    href: 'https://hackmd.io/Cnca7g23RdiUJCdZKh06lw',
  },
  {
    project: 'Deriverse',
    year: '2025',
    ecosystem: 'Solana / Rust',
    attribution: 'JesJupyter (via Cyfrin)',
    scope: 'On-chain order-book DEX & perpetuals',
    findings: '9H/C · 14M',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2025-12-15-cyfrin-deriverse-dex-v2.0.pdf',
  },
  {
    project: 'Reth',
    year: '2024',
    ecosystem: 'Rust',
    attribution: 'ret2basic.eth (via Sigma Prime)',
    scope: 'Ethereum execution client, revm, consensus & ECIES',
    findings: '4C · 6H · 8M',
    href: 'https://github.com/sigp/public-audits/blob/master/reports/reth/review.pdf',
  },
  {
    project: 'Taiko',
    year: '2024',
    ecosystem: 'EVM / ZK',
    attribution: 'ret2basic.eth (via Sigma Prime)',
    scope: 'Ethereum-equivalent ZK rollup bridge & SGX proofs',
    findings: '3C · 5H · 7M',
    href: 'https://github.com/sigp/public-audits/blob/master/reports/taiko/review.pdf',
  },
  {
    project: 'Securitize RWA Suite',
    year: '2026',
    ecosystem: 'Solana / Rust',
    attribution: 'JesJupyter (via Cyfrin)',
    scope: 'SVM on/off-ramp, cross-chain bridge, SPL ACL & router (6 reports)',
    findings: '3H/C · 2M',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2026-04-30-cyfrin-securitize-solana-bridge-v2.1.pdf',
  },
  {
    project: 'Yield Basis DAO',
    year: '2025',
    ecosystem: 'EVM',
    attribution: 'ret2basic.eth (via yAudit)',
    scope: 'DeFi governance & fee distribution',
    findings: '1C · 1H · 4M',
    href: 'https://reports.electisec.com/2025-07-YieldBasis-Update',
  },
  {
    project: 'Turbos',
    year: '2024',
    ecosystem: 'Move',
    attribution: 'ret2basic.eth (via Movebit)',
    scope: 'Concentrated-liquidity AMM on Sui',
    findings: '7H',
    href: 'https://hackmd.io/rdpl3cx8R4OLym7eCYwuKg',
  },
  {
    project: 'Hyperhyper',
    year: '2025',
    ecosystem: 'EVM',
    attribution: 'JesJupyter (via Pashov)',
    scope: 'Lending market & liquidation mechanics',
    findings: '6H/C · 9M',
    href: 'https://github.com/pashov/audits/blob/master/team/pdf/Hyperhyper-security-review_2025-03-30.pdf',
  },
]

/**
 * Confirmed bug bounties and coordinated disclosures strictly from https://ret2basic.me/ and https://jesjupyter.xyz/bounty/
 */
export const disclosuresAndBounties: DisclosureAndBountyRecord[] = [
  {
    target: 'Immunefi Bug Bounties',
    category: 'Live Mainnet Bounties',
    researcher: 'ret2basic.eth',
    summary: '22 confirmed vulnerability reports across live DeFi and multi-chain deployments since July 2026.',
    impact: '1 Crit · 6 High · 7 Med · 8 Low',
    href: 'https://immunefi.com/profile/ret2basic/',
  },
  {
    target: 'Zcash lightwalletd',
    category: 'Coordinated Disclosure · Go / gRPC',
    researcher: 'JesJupyter',
    summary: 'Unbounded gRPC stream retention, Slowloris listener exhaustion, and repeated regexp CPU amplification fixed in v0.6.2.',
    impact: '3 GHSAs (1 High · 2 Med)',
    href: 'https://github.com/zcash/lightwalletd/security/advisories/GHSA-4wjx-vhhv-vc8c',
  },
  {
    target: 'Velocity (Drift v2 lineage)',
    category: 'Coordinated Disclosure · Solana',
    researcher: 'JesJupyter',
    summary: 'Tokenized vault share supply manipulation via external burns and partial reduce-only deposit handling (PRs #549, #550).',
    impact: '2 High Fixes Merged',
    href: 'https://jesjupyter.xyz/bounty/',
  },
  {
    target: 'Boing Network',
    category: 'Coordinated Disclosure · Rust Node / DEX',
    researcher: 'JesJupyter',
    summary: 'Consensus buffer exhaustion, XOR DEX market pair collision, and mempool byte-accounting bypasses fixed in v0.1.29–0.1.30.',
    impact: '8 GHSAs (1 High · 5 Med · 2 Low)',
    href: 'https://github.com/Boing-Network/boing.network/security/advisories/GHSA-rvrw-jpg8-jgx7',
  },
]
