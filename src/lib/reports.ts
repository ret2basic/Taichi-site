export interface HeroFlagshipAudit {
  project: string
  stack: string
  scope: string
  badge: string
  href: string
}

export interface TaichiDirectAudit {
  project: string
  year: string
  stack: string
  scope: string
  findings: string
  href?: string
}

export interface NotableProtocolWork {
  protocol: string
  website?: string
  stack: string
  summary: string
  record: string
  context: string
  reportHref?: string
  reportLabel?: string
}

export interface PublishedReportRecord {
  project: string
  year: string
  stack: string
  context: string
  scope: string
  findings: string
  href: string
}

export interface ContestPodium {
  project: string
  platform: string
  stack: string
  placement: string
  researcher: string
  href: string
}

export interface DisclosureRecord {
  target: string
  stack: string
  researcher: string
  summary: string
  countLabel: string
  href: string
}

export interface CtfRecord {
  event: string
  detail: string
  result: string
}

/**
 * Above-the-fold flagship protocol reviews by the two principals
 * (cross-verified from ret2basic.me/audits.html and jesjupyter.xyz/portfolio/)
 */
export const heroFlagshipAudits: HeroFlagshipAudit[] = [
  {
    project: 'Bridge',
    stack: 'EVM · Move · Solana',
    scope: 'Multi-chain stablecoin & spender infrastructure (5 audits)',
    badge: '6 High · 27 Med',
    href: 'https://www.bridge.xyz',
  },
  {
    project: 'Securitize',
    stack: 'Solana / Rust',
    scope: 'Institutional RWA bridge, on/off-ramp & SPL ACL',
    badge: '10 Reviews · 6 Reports',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2026-04-30-cyfrin-securitize-solana-bridge-v2.1.pdf',
  },
  {
    project: 'Reth',
    stack: 'Rust',
    scope: 'Ethereum execution client, revm, consensus & ECIES',
    badge: '4 Crit · 6 High · 8 Med',
    href: 'https://github.com/sigp/public-audits/blob/master/reports/reth/review.pdf',
  },
  {
    project: 'Pump.fun',
    stack: 'Solana / Rust',
    scope: 'Solana token launchpad & evolving program surface',
    badge: '4 Reviews · 23 Findings',
    href: 'https://pump.fun',
  },
]

/**
 * Direct client engagements delivered under Taichi Audit
 * (archived on /work only; temporarily anonymized items use '---redacted---')
 */
export const taichiDirectAudits: TaichiDirectAudit[] = [
  {
    project: 'Isle V2',
    year: '2026',
    stack: 'EVM',
    scope: 'Credit-facility lending & receivables pools',
    findings: '3 High · 11 Medium',
  },
  {
    project: '---redacted---',
    year: '2026',
    stack: 'ZK',
    scope: 'Zero-knowledge proof system',
    findings: '2 Crit · 16 High · 32 Med',
  },
  {
    project: 'LazyOtter',
    year: '2024',
    stack: 'EVM',
    scope: 'ERC-4626 multi-strategy yield vault',
    findings: '1 High · 10 Medium',
    href: 'https://hackmd.io/Cnca7g23RdiUJCdZKh06lw',
  },
  {
    project: 'Lambo Win',
    year: '2024',
    stack: 'EVM',
    scope: 'Virtual liquidity & launchpad contracts',
    findings: '1 High · 4 Medium',
  },
]

/**
 * Flagship protocol systems reviewed by the two principals across direct and partner engagements
 * (strictly verified from ret2basic.me and jesjupyter.xyz)
 */
export const notableProtocolWork: NotableProtocolWork[] = [
  {
    protocol: 'Bridge',
    website: 'https://www.bridge.xyz',
    stack: 'EVM · Move · Solana',
    summary: 'EVM spender contract, Aptos & Sui stablecoin modules, Solana spender program and migration.',
    record: '5 audits · 33 findings (6H · 27M)',
    context: 'ret2basic.eth · Zenith',
  },
  {
    protocol: 'Securitize',
    website: 'https://www.securitize.io',
    stack: 'Solana / Rust',
    summary: 'Institutional RWA SVM on/off-ramp, cross-chain bridge, SPL access control, whitelister and router.',
    record: '10 reviews · 21 findings (3H/C · 2M · 16L)',
    context: 'JesJupyter · Cyfrin',
    reportHref:
      'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2026-04-30-cyfrin-securitize-solana-bridge-v2.1.pdf',
    reportLabel: '6 public reports',
  },
  {
    protocol: 'Reth',
    website: 'https://reth.rs',
    stack: 'Rust',
    summary: 'Rust Ethereum execution client review covering revm, ECIES networking library and consensus bugs.',
    record: '18 findings (4C · 6H · 8M)',
    context: 'ret2basic.eth · Sigma Prime',
    reportHref: 'https://github.com/sigp/public-audits/blob/master/reports/reth/review.pdf',
    reportLabel: 'Public report',
  },
  {
    protocol: 'Pump.fun',
    website: 'https://pump.fun',
    stack: 'Solana / Rust',
    summary: 'Four recurring security reviews across the Solana token launchpad and evolving program surface.',
    record: '4 reviews · 23 findings (1H/C · 3M · 19L)',
    context: 'JesJupyter · Pashov',
  },
  {
    protocol: 'Taiko',
    website: 'https://taiko.xyz',
    stack: 'EVM · ZK',
    summary: 'Ethereum-equivalent ZK rollup bridge contracts and SGX proof verification.',
    record: '15 findings (3C · 5H · 7M)',
    context: 'ret2basic.eth · Sigma Prime',
    reportHref: 'https://github.com/sigp/public-audits/blob/master/reports/taiko/review.pdf',
    reportLabel: 'Public report',
  },
  {
    protocol: 'MegaEVM',
    website: 'https://www.megaeth.com',
    stack: 'Rust / revm',
    summary: 'High-throughput EVM execution engine review covering custom revm state-transition changes.',
    record: '8 findings (2H · 6M)',
    context: 'ret2basic.eth · Plainshift',
  },
  {
    protocol: 'Zama',
    website: 'https://www.zama.ai',
    stack: 'FHE · EVM · Solana',
    summary: 'Seven reviews covering FHE primitives, confidential DeFi wrappers and LayerZero integrations.',
    record: '7 reviews · 9 findings (4M · 5L)',
    context: 'JesJupyter · Burra Sec',
  },
  {
    protocol: 'USD1 (Canton)',
    website: 'https://worldlibertyfinancial.com/usd1',
    stack: 'Daml / Canton',
    summary: 'Institutional stablecoin token and pre-approval workflows in the Daml / Canton execution environment.',
    record: '2 reviews · 1H · 2M · 3L',
    context: 'ret2basic.eth & JesJupyter',
  },
  {
    protocol: 'Virtuals',
    website: 'https://www.virtuals.io',
    stack: 'EVM',
    summary: 'Six reviews across the AI agent launchpad upgrades and Agent Commerce Protocol (ACP) settlement.',
    record: '6 reviews · 43+ findings (6H/C · 14M · 23L)',
    context: 'JesJupyter · FailSafe',
  },
  {
    protocol: 'Dolomite',
    website: 'https://dolomite.io',
    stack: 'EVM',
    summary: 'Margin lending, isolated collateral and virtual-liquidity money market architecture.',
    record: '12 findings (2C · 2H · 8M)',
    context: 'ret2basic.eth & JesJupyter · Fuzzland',
  },
  {
    protocol: 'Centrifuge',
    website: 'https://centrifuge.io',
    stack: 'EVM · LayerZero',
    summary: 'Centrifuge V3 institutional RWA pools, deployment scripts review and LayerZero token bridge.',
    record: '3 reviews · 1H · 2M · 1L',
    context: 'ret2basic.eth & JesJupyter · yAudit / Burra Sec',
    reportHref: 'https://reports.electisec.com/2025-07-centrifuge',
    reportLabel: 'Public report',
  },
  {
    protocol: 'Paxos',
    website: 'https://www.paxos.com',
    stack: 'EVM',
    summary: 'Regulated tokenized gold (PAXG/XAU) vault architecture and yield strategy upgrade review.',
    record: '2 findings (1H · 1M)',
    context: 'ret2basic.eth · yAudit',
  },
]

export const publishedReports: PublishedReportRecord[] = [
  {
    project: 'Securitize Solana Bridge',
    year: '2026',
    stack: 'Solana / Rust',
    context: 'JesJupyter · Cyfrin',
    scope: 'Institutional RWA bridge, on/off-ramp & SPL ACL (6 reports)',
    findings: '3H/C · 2M',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2026-04-30-cyfrin-securitize-solana-bridge-v2.1.pdf',
  },
  {
    project: 'Reth',
    year: '2024',
    stack: 'Rust',
    context: 'ret2basic.eth · Sigma Prime',
    scope: 'Ethereum execution client, revm, consensus & ECIES',
    findings: '4C · 6H · 8M',
    href: 'https://github.com/sigp/public-audits/blob/master/reports/reth/review.pdf',
  },
  {
    project: 'Taiko',
    year: '2024',
    stack: 'EVM / ZK',
    context: 'ret2basic.eth · Sigma Prime',
    scope: 'ZK rollup bridge & SGX proof verification',
    findings: '3C · 5H · 7M',
    href: 'https://github.com/sigp/public-audits/blob/master/reports/taiko/review.pdf',
  },
  {
    project: 'Centrifuge V3',
    year: '2025',
    stack: 'EVM',
    context: 'ret2basic.eth · yAudit',
    scope: 'Real-world asset (RWA) protocol & deployment review',
    findings: '1H · 2M',
    href: 'https://reports.electisec.com/2025-07-centrifuge',
  },
  {
    project: 'Yield Basis DAO',
    year: '2025',
    stack: 'EVM',
    context: 'ret2basic.eth · yAudit',
    scope: 'DeFi governance & fee distribution',
    findings: '1C · 1H · 4M',
    href: 'https://reports.electisec.com/2025-07-YieldBasis-Update',
  },
  {
    project: 'Story Protocol (IP Derivative Agent)',
    year: '2026',
    stack: 'EVM',
    context: 'JesJupyter · Cyfrin',
    scope: 'Programmable IP licensing & derivative agent contracts',
    findings: '1L',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2026-01-15-cyfrin-story-ip-derivative-agent-v2.1.pdf',
  },
  {
    project: 'Deriverse',
    year: '2025',
    stack: 'Solana / Rust',
    context: 'JesJupyter · Cyfrin',
    scope: 'On-chain order-book DEX & perpetuals',
    findings: '9H/C · 14M',
    href: 'https://github.com/Cyfrin/cyfrin-audit-reports/blob/main/reports/2025-12-15-cyfrin-deriverse-dex-v2.0.pdf',
  },
  {
    project: 'Bucket Launchpad',
    year: '2026',
    stack: 'EVM',
    context: 'ret2basic.eth · SBSecurity',
    scope: 'Uniswap v4 hook & launchpad integration (team report)',
    findings: '1C · 5H · 5M',
    href: 'https://github.com/SB-Security/audits/blob/master/reports/Bucket-Launchpad-Security-Review.pdf',
  },
  {
    project: 'Hyperhyper & KittenSwap',
    year: '2025',
    stack: 'EVM',
    context: 'JesJupyter · Pashov',
    scope: 'Lending market & DEX reviews',
    findings: '10H/C · 13M',
    href: 'https://github.com/pashov/audits/blob/master/team/pdf/Hyperhyper-security-review_2025-03-30.pdf',
  },
  {
    project: 'Mantle RewardStation',
    year: '2024',
    stack: 'EVM',
    context: 'ret2basic.eth · Secure3',
    scope: 'Ecosystem reward distribution contracts',
    findings: '2M',
    href: 'https://ret2basic.me/assets/RewardStation.pdf',
  },
  {
    project: 'Turbos & Kai Leverage',
    year: '2024',
    stack: 'Move',
    context: 'ret2basic.eth · Movebit',
    scope: 'Sui concentrated-liquidity AMM & leverage trading',
    findings: '10H · 1M',
    href: 'https://hackmd.io/rdpl3cx8R4OLym7eCYwuKg',
  },
  {
    project: 'Hinkal',
    year: '2024',
    stack: 'ZK / Circom',
    context: 'ret2basic.eth · zkSecurity',
    scope: 'Solidity & Circom zero-knowledge privacy protocol',
    findings: '2M',
    href: 'https://reports.zksecurity.xyz/reports/hinkal-audit/',
  },
  {
    project: 'Fiva',
    year: '2025',
    stack: 'TON / FunC',
    context: 'ret2basic.eth · Movebit',
    scope: 'Pendle-style yield trading on TON',
    findings: '2M',
    href: 'https://tonbit.xyz/reports/20250402-FIVA-Final-Audit-Report.pdf',
  },
  {
    project: 'LazyOtter',
    year: '2024',
    stack: 'EVM',
    context: 'Taichi Audit',
    scope: 'ERC-4626 multi-strategy yield vault',
    findings: '1H · 10M',
    href: 'https://hackmd.io/Cnca7g23RdiUJCdZKh06lw',
  },
]

export const contestPodiums: ContestPodium[] = [
  {
    project: 'Coinbase SpendPermission',
    platform: 'Cantina',
    stack: 'EVM',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/6837e02a-0a87-4577-a047-4e1ea71cff01/overview/leaderboard',
  },
  {
    project: 'SuiDEX DualDefense',
    platform: 'HackenProof',
    stack: 'Move',
    placement: '#1',
    researcher: 'ret2basic.eth',
    href: 'https://ret2basic.me/audits.html#move-suidex-dualdefense',
  },
  {
    project: 'Arcade.xyz',
    platform: 'Cantina',
    stack: 'EVM',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/c2e31b04-fbb2-4355-80ef-141d58b6e0cc/overview/leaderboard',
  },
  {
    project: 'OneWorld',
    platform: 'CodeHawks',
    stack: 'EVM',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://codehawks.cyfrin.io/contests/cm2mxcaoo000112pvkwt2nb8u',
  },
  {
    project: 'EBSI Licence Registry',
    platform: 'CODESPECT',
    stack: 'EVM',
    placement: '#1',
    researcher: 'JesJupyter',
    href: 'https://jesjupyter.xyz/archive/',
  },
  {
    project: 'Coinbase EIP-7702',
    platform: 'Cantina',
    stack: 'EVM',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/b0a948cd-c861-4807-b36e-d680d82598bf/overview/leaderboard',
  },
  {
    project: 'Usual Pegasus',
    platform: 'Cantina',
    stack: 'EVM',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://cantina.xyz/code/31a752e3-8ece-49b3-a9ee-d7294c659340/overview/leaderboard',
  },
  {
    project: 'Badger eBTC Zap',
    platform: 'Code4rena',
    stack: 'EVM',
    placement: '#2',
    researcher: 'JesJupyter',
    href: 'https://code4rena.com/audits/2024-06-ebtc-zap-router',
  },
  {
    project: 'Cabal Liquid Staking',
    platform: 'Code4rena',
    stack: 'Move',
    placement: '#3',
    researcher: 'ret2basic.eth',
    href: 'https://code4rena.com/audits/2025-04-cabal-liquid-staking-token',
  },
  {
    project: 'Royco',
    platform: 'Cantina',
    stack: 'EVM',
    placement: '#3',
    researcher: 'JesJupyter · ret2basic.eth',
    href: 'https://cantina.xyz/code/fadb5a8f-e39c-4a6b-89f6-a03858bb8602/overview/leaderboard',
  },
]

export const disclosures: DisclosureRecord[] = [
  {
    target: 'Immunefi Bug Bounties',
    stack: 'Multi-chain',
    researcher: 'ret2basic.eth',
    summary: '22 confirmed live mainnet reports (1 Critical · 6 High · 7 Medium · 8 Low) since July 2026.',
    countLabel: '22 confirmed',
    href: 'https://immunefi.com/profile/ret2basic/',
  },
  {
    target: 'Boing Network',
    stack: 'Rust Node & DEX',
    researcher: 'JesJupyter',
    summary: 'Consensus buffer DoS, XOR market collision & mempool accounting flaws fixed in v0.1.29–0.1.30.',
    countLabel: '8 GHSAs',
    href: 'https://github.com/Boing-Network/boing.network/security/advisories/GHSA-rvrw-jpg8-jgx7',
  },
  {
    target: 'Zcash lightwalletd',
    stack: 'Go / gRPC',
    researcher: 'JesJupyter',
    summary: 'Unbounded gRPC stream retention, Slowloris exhaustion & regexp CPU amplification fixed in v0.6.2.',
    countLabel: '3 GHSAs',
    href: 'https://github.com/zcash/lightwalletd/security/advisories/GHSA-4wjx-vhhv-vc8c',
  },
  {
    target: 'Velocity (Drift v2 lineage)',
    stack: 'Solana / Rust',
    researcher: 'JesJupyter',
    summary: 'Vault share pricing manipulation via external burns and partial reduce-only deposit flaws (PRs #549, #550).',
    countLabel: '2 High PRs',
    href: 'https://jesjupyter.xyz/bounty/',
  },
]

export const ctfRecords: CtfRecord[] = [
  { event: 'Secureum RACEs (#37, #42, #20, #27)', detail: 'ret2basic.eth', result: '#1 / #2 / #2 / #3' },
  { event: 'QuillCTF MetaToken & Dubai', detail: 'ret2basic.eth', result: '#3 / #5' },
  { event: 'Blaz CTF (Fuzzland 2023 & 2024)', detail: 'ret2basic.eth', result: '#4' },
  { event: 'Numen CTF', detail: 'ret2basic.eth', result: '#4' },
  { event: 'Remedy CTF 2025 (Hexens)', detail: 'ret2basic.eth', result: '#7' },
  { event: 'OpenZeppelin Ethernaut CTF', detail: 'ret2basic.eth', result: '#9' },
]
