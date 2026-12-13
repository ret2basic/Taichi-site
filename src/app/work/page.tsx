import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import StatsSection from '@/components/StatsSection'
import ContactSection from '@/components/ContactSection'
import { FindingTable } from '@/components/FindingTable'
import { COFOUNDER_URL, FOUNDER_URL, STATS, WRITEUPS_URL } from '@/lib/constants'
import { contestPodiums, directEngagements, disclosuresAndBounties } from '@/lib/reports'

export const metadata = pageMetadata(
  'Public Work & Audit Record',
  'Direct Taichi Audit engagements, published security reports, competition podiums, Immunefi bounties, and coordinated advisories by ret2basic.eth and JesJupyter.',
  '/work',
)

const ctfBenchmarks = [
  { event: 'Secureum RACEs (#37, #42, #20, #27)', detail: 'Ethereum smart contract security sprints (ret2basic.eth)', placement: '#1 / #2 / #2 / #3' },
  { event: 'QuillCTF MetaToken & Dubai 2023', detail: 'Smart contract exploitation contests (ret2basic.eth)', placement: '#3 / #5' },
  { event: 'Blaz CTF 2024 & 2023 (Fuzzland)', detail: 'EVM & DeFi adversarial challenges (ret2basic.eth)', placement: '#4' },
  { event: 'Numen CTF 2023', detail: 'Multi-VM smart contract security CTF (ret2basic.eth)', placement: '#4' },
  { event: 'Remedy CTF 2025 (Hexens)', detail: 'Global Web3 exploitation benchmark (ret2basic.eth)', placement: '#7' },
  { event: 'OpenZeppelin Ethernaut CTF 2024', detail: 'Smart contract exploitation finals (ret2basic.eth)', placement: '#9' },
]

export default function WorkPage() {
  const records = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Selected competition podium results',
    itemListElement: contestPodiums.map(({ project, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: project,
      url: href || 'https://taichiaudit.com/work',
    })),
  }

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(records) }} />
      <PageIntro kicker="Verified Record" title="Direct audits, public reports & disclosures.">
        Every engagement, competition placement, bug bounty, and security advisory below comes directly from the
        verified records of co-founders <strong>ret2basic.eth</strong> and <strong>JesJupyter</strong>.
      </PageIntro>

      <StatsSection />

      <section id="direct-audits" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">01 · Taichi Audit</div>
            <h2>Direct client engagements.</h2>
            <p>
              Independent reviews delivered directly under Taichi Audit. Over 150 additional protocol engagements across
              Bridge, Pump.fun, Securitize, Virtuals, USD1, Zama, Echelon, and Axis are cataloged on our co-founders’
              personal archives.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <a href={`${FOUNDER_URL}audits.html`} target="_blank" rel="noopener noreferrer" className="inline-action !mt-0">
                ret2basic.eth archive (77 engagements) <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={`${COFOUNDER_URL}portfolio/`} target="_blank" rel="noopener noreferrer" className="inline-action !mt-0">
                JesJupyter archive (99+ engagements) <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="ledger-table">
              <caption className="sr-only">Direct Taichi Audit client engagements</caption>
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
                    <td className="num-col font-semibold text-[var(--color-danger)]">{eng.findingsSummary}</td>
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

      <section id="findings" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">02 · Public Reports</div>
            <h2>Selected published security reviews.</h2>
            <p>
              Publicly verifiable PDF and Markdown audit reports authored by our principals across EVM, Solana/Rust,
              Move, and ZK systems.
            </p>
            <a
              className="inline-action"
              href={`${FOUNDER_URL}audits.html?public=1`}
              target="_blank"
              rel="noopener noreferrer"
            >
              20 public links on ret2basic.me <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <FindingTable />
        </div>
      </section>

      <section id="podiums" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">03 · Contest Podiums</div>
            <h2>First-place &amp; podium finishes.</h2>
            <p>
              Combining {STATS.firstPlaceWins} first-place finishes and {STATS.contestTop3} Top-3 placements across
              Cantina, Code4rena, HackenProof, CodeHawks, CODESPECT, and historical Secure3 contests.
            </p>
            <a href={`${COFOUNDER_URL}archive/`} target="_blank" rel="noopener noreferrer" className="inline-action">
              JesJupyter 29-contest archive <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="architectural-grid-2">
            {contestPodiums.map((win) => (
              <a
                key={win.project}
                href={win.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="cell-index">
                      {win.platform} · {win.ecosystem}
                    </span>
                    <span className="badge-jade">{win.placement} Place</span>
                  </div>
                  <h3 className="group-hover:text-[var(--color-accent)]">{win.project}</h3>
                  <p>{win.scope}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3 font-mono text-xs">
                  <span className="text-[var(--color-faint)]">{win.researcher}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)]">
                    Verify <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="disclosures" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">04 · Bounties &amp; Advisories</div>
            <h2>Live bug bounties &amp; coordinated disclosures.</h2>
            <p>
              {STATS.bountiesAndAdvisories} vulnerabilities responsibly reported and patched across mainnet DeFi
              protocols, wallet infrastructure, and L1 nodes.
            </p>
            <a href={`${COFOUNDER_URL}bounty/`} target="_blank" rel="noopener noreferrer" className="inline-action">
              Inspect GHSA advisory records <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="architectural-grid-2">
            {disclosuresAndBounties.map((item) => (
              <a
                key={item.target}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="cell-index">{item.category}</span>
                    <span className="badge-vermilion">{item.impact}</span>
                  </div>
                  <h3 className="group-hover:text-[var(--color-accent)]">{item.target}</h3>
                  <p>{item.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3 font-mono text-xs">
                  <span className="text-[var(--color-faint)]">{item.researcher}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)]">
                    Primary source <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="ctfs" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">05 · Exploitation</div>
            <h2>CTF &amp; Secureum benchmarks.</h2>
            <p>Live capture-the-flag competitions test exploit construction under strict time pressure.</p>
            <a className="inline-action" href={WRITEUPS_URL} target="_blank" rel="noopener noreferrer">
              Read technical writeups <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="ledger-table">
              <caption className="sr-only">Web3 CTF and Secureum competition placements</caption>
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
