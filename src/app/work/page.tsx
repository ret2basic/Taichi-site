import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import StatsSection from '@/components/StatsSection'
import ContactSection from '@/components/ContactSection'
import { FindingTable } from '@/components/FindingTable'
import { FOUNDER_URL, PORTFOLIO_URL, STATS, WRITEUPS_URL } from '@/lib/constants'
import { directEngagements, firstPlaceWins } from '@/lib/reports'

export const metadata = pageMetadata(
  'Public Work & Audit Record',
  'Direct client audits, first-place competitive security finishes, and published finding dossiers from Taichi Audit Group.',
  '/work',
)

const ctfBenchmarks = [
  { event: 'Remedy CTF 2025 (Hexens)', detail: 'Global Web3 exploitation benchmark', placement: STATS.remedyCTF2025 },
  { event: 'Blaz CTF 2024 & 2023 (Fuzzland)', detail: 'EVM & DeFi adversarial challenges', placement: '#4' },
  { event: 'OpenZeppelin Ethernaut CTF 2024', detail: 'Smart contract exploitation finals', placement: '#9' },
  { event: 'Secureum RACEs (#37, #42, #20, #27)', detail: 'Repeated podium finishes across Ethereum security sprints', placement: '#1 / #2 / #3' },
]

export default function WorkPage() {
  const records = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Selected first-place contest results',
    itemListElement: firstPlaceWins.map(({ project, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: project,
      url: href,
    })),
  }

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(records) }} />
      <PageIntro kicker="Track Record" title="Direct audits & adversarial benchmarks.">
        We combine private protocol reviews with verifiable performance in open security arenas — publishing reports,
        contest leaderboards, and source-level research so engineering teams can inspect real evidence.
      </PageIntro>

      <StatsSection />

      <section id="direct-audits" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">01 · Direct Reviews</div>
            <h2>Selected client engagements.</h2>
            <p>
              Protocols hire Taichi directly for pre-launch and upgrade reviews. Additional NDA engagements and
              researcher-attributed reviews across Move, Solana, CosmWasm, Rust and ZK are recorded in our founder’s
              multi-VM archive.
            </p>
            <a href={`${FOUNDER_URL}audits.html`} target="_blank" rel="noopener noreferrer" className="inline-action">
              Browse 77-engagement multi-VM archive <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="ledger-table">
              <caption className="sr-only">Selected direct client audit engagements</caption>
              <thead>
                <tr>
                  <th scope="col">Client Protocol</th>
                  <th scope="col">Stack</th>
                  <th scope="col">Reviewed Subsystem</th>
                  <th scope="col" className="num-col">
                    Findings
                  </th>
                  <th scope="col" className="num-col">
                    Verification
                  </th>
                </tr>
              </thead>
              <tbody>
                {directEngagements.map((eng) => (
                  <tr key={eng.project}>
                    <th scope="row" className="font-bold text-[var(--color-ink)]">
                      {eng.project}
                      <span className="ml-2 font-mono text-xs font-normal text-[var(--color-faint)]">{eng.year}</span>
                    </th>
                    <td>
                      <span className="badge-neutral">{eng.ecosystem}</span>
                    </td>
                    <td className="text-[var(--color-muted)]">{eng.scope}</td>
                    <td className="num-col">
                      <span className="font-semibold text-[var(--color-danger)]">{eng.high}H</span> · {eng.medium}M
                    </td>
                    <td className="num-col">
                      {eng.href ? (
                        <a
                          href={eng.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)] hover:underline"
                        >
                          Report <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[var(--color-faint)]">Private report</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="first-places" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">02 · Arena Dominance</div>
            <h2>Selected first-place finishes.</h2>
            <p>
              Our researchers have earned {STATS.firstPlaceWins} first-place wins and {STATS.contestTop3} top-three
              finishes across Code4rena, Cantina, and CodeHawks against hundreds of competing auditors.
            </p>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="inline-action">
              Full contest portfolio <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="architectural-grid-2">
            {firstPlaceWins.map((win) => (
              <a
                key={win.project}
                href={win.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="cell-index">{win.platform}</span>
                    <span className="badge-jade">{win.placement} Place</span>
                  </div>
                  <h3 className="group-hover:text-[var(--color-accent)]">{win.project}</h3>
                  <p>{win.scope}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                  Verify leaderboard / audit <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="findings" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">03 · Team Reports</div>
            <h2>Published finding records.</h2>
            <p>High and medium severity counts from selected public team submissions stored in our open repository.</p>
            <a className="inline-action" href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
              Inspect raw Markdown reports <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <FindingTable />
        </div>
      </section>

      <section id="ctfs" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">04 · Exploitation</div>
            <h2>CTF benchmarks.</h2>
            <p>Live capture-the-flag competitions test exploit construction under strict time pressure.</p>
            <a className="inline-action" href={WRITEUPS_URL} target="_blank" rel="noopener noreferrer">
              Read technical writeups <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="ledger-table">
              <caption className="sr-only">Web3 CTF competition placements</caption>
              <thead>
                <tr>
                  <th scope="col">Competition</th>
                  <th scope="col">Focus</th>
                  <th scope="col" className="num-col">
                    Placement
                  </th>
                </tr>
              </thead>
              <tbody>
                {ctfBenchmarks.map((item) => (
                  <tr key={item.event}>
                    <th scope="row" className="font-bold text-[var(--color-ink)]">
                      {item.event}
                    </th>
                    <td className="text-[var(--color-muted)]">{item.detail}</td>
                    <td className="num-col">
                      <span className="badge-jade">{item.placement}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ContactSection />
    </PageShell>
  )
}
