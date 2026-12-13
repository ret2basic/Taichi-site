export const AUDIT_REQUEST_PATH = '/request-audit'
export const PORTFOLIO_URL = 'https://github.com/TaiChiAuditGroup/Portfolio'
export const WRITEUPS_URL = 'https://ret2basic.gitbook.io/ctfwriteup'
export const GITHUB_URL = 'https://github.com/TaiChiAuditGroup'
export const TWITTER_URL = 'https://x.com/taichiaudit'
export const FOUNDER_URL = 'https://ret2basic.me/'
export const FOUNDER_TWITTER_URL = 'https://x.com/ret2basic'
export const COFOUNDER_URL = 'https://jesjupyter.xyz/'
export const COFOUNDER_TWITTER_URL = 'https://x.com/jesjupyter'
export const TELEGRAM_URL = 'https://t.me/+egUmC7vd9TI4MGM9'
export const EMAIL = 'contact@taichiaudit.com'
export const DEFIHACKLABS_URL = 'https://defihacklabs.io/'

export const STATS = {
  competitions: '70+',
  contestTop3: '24',
  firstPlaceWins: '14',
  reviewersPerScope: '≥2',
  responseWindow: '24–48h',
  remedyCTF2025: '#7',
} as const

export const ECOSYSTEMS = [
  { name: 'EVM / Solidity', detail: 'Lending, vaults, DEXs, hooks, bridges & upgradeable cores' },
  { name: 'Solana / Anchor', detail: 'PDA constraints, CPI state reload & Token-2022 extensions' },
  { name: 'Move (Aptos & Sui)', detail: 'Resource capabilities, object ownership, CLMMs & LSTs' },
  { name: 'CosmWasm & Cairo', detail: 'Cross-contract message routing, order books & Starknet state' },
  { name: 'Rust & Canton (Daml)', detail: 'Execution clients, revm forks, institutional RWA & Daml ledgers' },
  { name: 'ZK & FHE Proofs', detail: 'Circom circuits, FHE wrappers, verifier wiring & cross-chain proofs' },
] as const

export interface TeamMember {
  handle: string
  role: string
  domain: string
  href: string
  xHref: string
  githubHref: string
  metrics: Array<{ value: string; label: string }>
  summary: string
  notableWork: string
  credentials: string[]
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    handle: 'ret2basic.eth',
    role: 'Co-Founder & Principal',
    domain: 'ret2basic.me',
    href: FOUNDER_URL,
    xHref: FOUNDER_TWITTER_URL,
    githubHref: 'https://github.com/ret2basic',
    metrics: [
      { value: '77+', label: 'Engagements' },
      { value: '489', label: 'Crit–Med' },
      { value: '22', label: 'Immunefi' },
    ],
    summary:
      'Multi-VM auditor and whitehat researcher. Collaborates as Senior Researcher with Zenith, Plainshift and yAudit; previously audited Ethereum client Reth and Taiko at Sigma Prime and Circom circuits at zkSecurity.',
    notableWork: 'Bridge, Reth, Taiko, Echelon, Axis, Yield Basis DAO',
    credentials: ['EVM', 'Move', 'Solana', 'CosmWasm', 'Rust / revm', 'ZK / Circom', 'OSCP · eCXD'],
  },
  {
    handle: 'JesJupyter',
    role: 'Co-Founder & Principal',
    domain: 'jesjupyter.xyz',
    href: COFOUNDER_URL,
    xHref: COFOUNDER_TWITTER_URL,
    githubHref: 'https://github.com/jes16jupyter',
    metrics: [
      { value: '99+', label: 'Engagements' },
      { value: '443', label: 'High–Med' },
      { value: '10', label: '1st Places' },
    ],
    summary:
      'Independent security researcher specializing in Solana, EVM, and cross-runtime protocol lifecycles. Certified Daml Contract Developer and lead author of Taichi’s Solana Runtime & Token-2022 Security Series.',
    notableWork: 'Pump.fun, Securitize, Virtuals, USD1 (Canton), Zama (FHE)',
    credentials: ['Solana / Rust', 'EVM', 'Move', 'Cairo', 'Daml / Canton', 'ZK & FHE', 'DeFiHackLabs Core'],
  },
]
