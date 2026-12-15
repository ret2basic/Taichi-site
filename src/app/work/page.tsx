import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import StatsSection from '@/components/StatsSection'
import ContactSection from '@/components/ContactSection'
import { FindingTable } from '@/components/FindingTable'
import { JESJUPYTER_URL, RET2BASIC_URL, WRITEUPS_URL } from '@/lib/constants'
import { contestPodiums, ctfRecords, disclosures, taichiDirectAudits } from '@/lib/reports'

export const metadata = pageMetadata(
  'Audit Record & Public Reports',
  'Published audit reports, flagship protocol engagements, live bug bounties, GitHub Security Advisories, and competition placements by ret2basic.eth and JesJupyter.',
  '/work',
)

export default function WorkPage() {
  return (
    <PageShell>
      <PageIntro kicker="Audit Record" title="Public reports, engagements & disclosures">
        Verified audit record of co-founders ret2basic.eth and JesJupyter across partner and direct protocol reviews,
        coordinated disclosures, and public competitions.
      </PageIntro>

      <StatsSection />

      <section id="reports" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">01 · Public Reports</div>
            <h2>Published audit reports</h2>
            <p>Publicly readable security reports authored across partner and direct audit engagements.</p>
            <div className="mt-3 flex flex-col gap-2">
              <a
                className="inline-action !mt-0"
                href={`${RET2BASIC_URL}audits.html?public=1`}
                target="_blank"
                rel="noopener noreferrer"
              >
                20 public links on ret2basic.me <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                className="inline-action !mt-0"
                href={`${JESJUPYTER_URL}portfolio/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                89 listed reviews on jesjupyter.xyz <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
          <FindingTable />
        </div>
      </section>

      <section id="disclosures" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">02 · Disclosures</div>
            <h2>Bounties &amp; advisories</h2>
            <p>35 confirmed mainnet bug bounties and coordinated vulnerability disclosures.</p>
            <a href={`${JESJUPYTER_URL}bounty/`} target="_blank" rel="noopener noreferrer" className="inline-action">
              Full advisory breakdown <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="architectural-grid-2">
            {disclosures.map((item) => (
              <a
                key={item.target}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="cell-index">{item.stack}</span>
                    <span className="badge-vermilion">{item.countLabel}</span>
                  </div>
                  <h3 className="group-hover:text-[var(--color-accent)]">{item.target}</h3>
                  <p>{item.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-3 font-mono text-xs">
                  <span className="text-[var(--color-faint)]">{item.researcher}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)]">
                    Verify <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="podiums" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">03 · Competitions</div>
            <h2>Contest podiums &amp; CTFs</h2>
            <p>11 first-place and 21+ Top-3 competition finishes alongside global Web3 CTF placements.</p>
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={`${JESJUPYTER_URL}archive/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-action !mt-0"
              >
                JesJupyter 29-contest archive <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={WRITEUPS_URL} target="_blank" rel="noopener noreferrer" className="inline-action !mt-0">
                CTF writeups <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="ledger-table">
                <caption className="sr-only">Audit competition podium finishes</caption>
                <thead>
                  <tr>
                    <th scope="col">Contest</th>
                    <th scope="col">Platform</th>
                    <th scope="col">Stack</th>
                    <th scope="col">Principal</th>
                    <th scope="col" className="num-col">
                      Finish
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {contestPodiums.map((win) => (
                    <tr key={win.project}>
                      <th scope="row">
                        <a
                          href={win.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                        >
                          {win.project} <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </th>
                      <td className="text-[var(--color-muted)]">{win.platform}</td>
                      <td>
                        <span className="badge-neutral">{win.stack}</span>
                      </td>
                      <td className="font-mono text-xs text-[var(--color-muted)]">{win.researcher}</td>
                      <td className="num-col">
                        <span className="badge-jade">{win.placement}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto">
              <table className="ledger-table">
                <caption className="sr-only">CTF and Secureum benchmarks</caption>
                <thead>
                  <tr>
                    <th scope="col">CTF / Sprint</th>
                    <th scope="col">Principal</th>
                    <th scope="col" className="num-col">
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ctfRecords.map((item) => (
                    <tr key={item.event}>
                      <th scope="row" className="font-bold text-[var(--color-ink)]">
                        {item.event}
                      </th>
                      <td className="font-mono text-xs text-[var(--color-muted)]">{item.detail}</td>
                      <td className="num-col">
                        <span className="badge-neutral">{item.result}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="direct-audits" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">04 · Taichi Audit</div>
            <h2>Direct engagements</h2>
            <p>Publicly listable reviews contracted directly with Taichi Audit (excluding active NDA engagements).</p>
          </div>

          <div className="overflow-x-auto">
            <table className="ledger-table">
              <caption className="sr-only">Direct Taichi Audit client engagements</caption>
              <thead>
                <tr>
                  <th scope="col">Protocol</th>
                  <th scope="col">Stack</th>
                  <th scope="col">Scope</th>
                  <th scope="col" className="num-col">
                    Findings
                  </th>
                  <th scope="col" className="num-col">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {taichiDirectAudits.map((eng) => (
                  <tr key={eng.project}>
                    <th scope="row" className="font-bold text-[var(--color-ink)]">
                      {eng.project}
                      <span className="ml-2 font-mono text-xs font-normal text-[var(--color-faint)]">{eng.year}</span>
                    </th>
                    <td>
                      <span className="badge-neutral">{eng.stack}</span>
                    </td>
                    <td className="text-[var(--color-muted)]">{eng.scope}</td>
                    <td className="num-col font-semibold text-[var(--color-danger)]">{eng.findings}</td>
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
                        <span className="font-mono text-xs text-[var(--color-faint)]">Private</span>
                      )}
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
