export const SITE_EMAIL = 'contact@taichiaudit.com'
export const GITHUB_URL = 'https://github.com/TaiChiAuditGroup'
export const TWITTER_URL = 'https://x.com/taichiaudit'
export const TELEGRAM_GROUP_URL = 'https://t.me/+egUmC7vd9TI4MGM9'
export const WRITEUPS_URL = 'https://ret2basic.gitbook.io/ctfwriteup'
export const DEFIHACKLABS_URL = 'https://defihacklabs.io/'

export const RET2BASIC_URL = 'https://ret2basic.me/'
export const RET2BASIC_X = 'https://x.com/ret2basic'
export const RET2BASIC_GH = 'https://github.com/ret2basic'
export const IMMUNEFI_URL = 'https://immunefi.com/profile/ret2basic/'

export const JESJUPYTER_URL = 'https://jesjupyter.xyz/'
export const JESJUPYTER_X = 'https://x.com/jesjupyter'
export const JESJUPYTER_TG = 'https://t.me/jesjupyter'
export const JESJUPYTER_GH = 'https://github.com/jes16jupyter'

export const STATS = {
  engagements: '160+',
  critMedFindings: '930+',
  bountiesAndAdvisories: '35',
  firstPlaceWins: '11',
  contestTop3: '21+',
  responseWindow: '24–48h',
} as const

export const STACKS = [
  'Solidity / EVM',
  'Solana / Rust',
  'Move (Aptos & Sui)',
  'CosmWasm',
  'Cairo',
  'Daml / Canton',
  'Rust Clients (revm)',
  'ZK / Circom & FHE',
] as const

export interface PrincipalProfile {
  handle: string
  domain: string
  href: string
  archiveHref: string
  xHref: string
  tgHref?: string
  githubHref: string
  metrics: Array<{ value: string; label: string }>
  bio: string
  affiliations: string
  selectedProtocols: string
  stacks: string[]
}

export const PRINCIPALS: PrincipalProfile[] = [
  {
    handle: 'ret2basic.eth',
    domain: 'ret2basic.me',
    href: RET2BASIC_URL,
    archiveHref: 'https://ret2basic.me/audits.html',
    xHref: RET2BASIC_X,
    githubHref: RET2BASIC_GH,
    metrics: [
      { value: '77', label: 'Audits' },
      { value: '489', label: 'Crit–Med' },
      { value: '22', label: 'Immunefi' },
    ],
    bio: 'Independent multi-VM auditor since 2023. Holds OSCP, eCXD, CRTO, CRTP, and eWPTX offensive security certifications.',
    affiliations: 'Zenith, Plainshift, yAudit · ex-Sigma Prime & zkSecurity',
    selectedProtocols: 'Bridge, Reth, Taiko, MegaEVM, USD1 (Canton), Paxos, 0x, Dolomite, Centrifuge',
    stacks: ['EVM', 'Move (Aptos & Sui)', 'Solana', 'CosmWasm', 'Rust / revm', 'Circom / ZK', 'FunC', 'Daml'],
  },
  {
    handle: 'JesJupyter',
    domain: 'jesjupyter.xyz',
    href: JESJUPYTER_URL,
    archiveHref: 'https://jesjupyter.xyz/portfolio/',
    xHref: JESJUPYTER_X,
    tgHref: JESJUPYTER_TG,
    githubHref: JESJUPYTER_GH,
    metrics: [
      { value: '99+', label: 'Audits' },
      { value: '443', label: 'Crit–Med' },
      { value: '10×', label: '1st Places' },
    ],
    bio: 'Blockchain security researcher focused on Solana, EVM, and cross-runtime protocol lifecycles, with 13 coordinated disclosures (11 published GHSAs).',
    affiliations: 'Cyfrin, Pashov Audit Group, Fuzzland, FailSafe, Plainshift · Certified Daml Developer',
    selectedProtocols: 'Securitize, Pump.fun, Zama, Virtuals, USD1 (Canton), StarkWare, Dolomite, Bancor, Story Protocol',
    stacks: ['Solana / Rust', 'EVM', 'Move', 'Cairo', 'Daml / Canton', 'Go', 'TypeScript', 'ZK & FHE'],
  },
]
