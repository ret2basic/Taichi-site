import { pageMetadata } from '@/lib/site'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import StatsSection from '@/components/StatsSection'
import { FindingTable } from '@/components/FindingTable'
import { PORTFOLIO_URL, STATS, WRITEUPS_URL } from '@/lib/constants'

export const metadata = pageMetadata(
  'Public Audit Work',
  'High and medium findings attributed to Taichi, with links to the reports and contest results.',
  '/work',
)

const wins = [
  { project: 'ZKsync Era', platform: 'Code4rena', href: 'https://code4rena.com/audits/2023-10-zksync-era' },
  { project: 'Maia DAO Ecosystem', platform: 'Code4rena', href: 'https://code4rena.com/audits/2023-05-maia-dao-ecosystem' },
  { project: 'Arbitrum BoLD', platform: 'Code4rena', href: 'https://code4rena.com/audits/2024-05-arbitrum-bold' },
  { project: 'Arcade.xyz', platform: 'Cantina', href: 'https://x.com/cantinaxyz/status/1780354738040541307' },
  { project: 'Coinbase SpendPermission', platform: 'Cantina', href: 'https://cantina.xyz/competitions/6837e02a-0a87-4577-a047-4e1ea71cff01/leaderboard' },
  { project: 'OneWorld', platform: 'CodeHawks', href: 'https://codehawks.cyfrin.io/c/2024-11-one-world/results?lt=contest&page=1&sc=reward&sj=reward&t=leaderboard' },
]

export default function WorkPage() {
  const records = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Selected first-place contest results',
    itemListElement: wins.map(({ project, href }, i) => ({ '@type': 'ListItem', position: i + 1, name: project, url: href })),
  }
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(records) }} />
      <header className="audit-width page-title">
        <h1>Public audit <em>work.</em></h1>
        <p>Read the findings our team submitted and follow the contest results back to the judges.</p>
      </header>
      <StatsSection />
      <section id="findings" className="audit-width editorial-row">
        <div><h2>Finding records</h2><p>The counts cover high and medium findings in each linked team report.</p><a className="audit-link" href={PORTFOLIO_URL}>Full portfolio ↗</a></div>
        <FindingTable />
      </section>
      <section className="audit-width editorial-row">
        <div><h2>Selected first places</h2><p>Our public portfolio lists {STATS.firstPlaceWins} wins and {STATS.contestTop3} top-three finishes. Some platforms list the submitting member’s handle.</p></div>
        <ul className="result-list">
          {wins.map(({ project, platform, href }) => <li key={project}><a href={href}><strong>{project}</strong><span>{platform}</span><b aria-hidden="true">↗</b></a></li>)}
        </ul>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>CTF results</h2><a className="audit-link" href={WRITEUPS_URL}>Read the writeups ↗</a></div>
        <dl className="audit-list short">
          <div><dt>Remedy CTF 2025</dt><dd>{STATS.remedyCTF2025}</dd></div>
          <div><dt>Blaz CTF 2024</dt><dd>#4</dd></div>
          <div><dt>OpenZeppelin Ethernaut CTF 2024</dt><dd>#9</dd></div>
        </dl>
      </section>
      <div className="audit-width page-end"><Link className="audit-link" href="/request-audit">Discuss a review →</Link></div>
    </PageShell>
  )
}
