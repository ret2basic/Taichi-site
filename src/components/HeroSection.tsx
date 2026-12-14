import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { JESJUPYTER_URL, RET2BASIC_URL, STACKS, STATS } from '@/lib/constants'
import { taichiDirectAudits } from '@/lib/reports'

export default function HeroSection() {
  return (
    <section id="home" className="hero-frame">
      <div className="taichi-sheet hero-grid">
        <div>
          <div className="kicker">Protocol Security &amp; Source-Level Research</div>
          <h1 className="hero-headline">Taichi Audit</h1>
          <p className="hero-summary">
            Two-partner security practice founded by{' '}
            <a
              href={RET2BASIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-ink)] underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent)]"
            >
              ret2basic.eth
            </a>{' '}
            and{' '}
            <a
              href={JESJUPYTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-ink)] underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent)]"
            >
              JesJupyter
            </a>
            . Both principals review your codebase directly — across smart contracts, multi-VM runtimes, Rust execution
            clients, and ZK/FHE systems — from commit freeze through fix verification.
          </p>

          <div className="hero-actions">
            <a href="#book" className="btn-primary" data-umami-event="hero-book-audit">
              Book an Audit <ArrowRight aria-hidden="true" size={15} />
            </a>
            <Link href="/work" className="btn-secondary">
              Audit Record
            </Link>
            <Link href="/blog" className="btn-secondary">
              Research (12)
            </Link>
          </div>

          <div className="stack-strip">
            <div className="stack-strip-label">Audited Execution Environments</div>
            <ul className="stack-tags">
              {STACKS.map((stack) => (
                <li key={stack}>{stack}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="dossier-card" aria-label="Combined practice record">
          <div className="dossier-topbar">
            <span>Principals’ Combined Record</span>
            <span>Verified Ledgers</span>
          </div>

          <div className="dossier-metrics">
            <div className="dossier-metric">
              <strong>{STATS.engagements}</strong>
              <span>Audits &amp; Contests</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.critMedFindings}</strong>
              <span>Crit–Med Findings</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.bountiesAndAdvisories}</strong>
              <span>Bounties &amp; GHSAs</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.firstPlaceWins}×</strong>
              <span>1st Places ({STATS.contestTop3} Top 3)</span>
            </div>
          </div>

          <div className="border-b border-[var(--color-line)] bg-[var(--color-elevated)] px-4 py-2 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
            Direct Taichi Audit Engagements
          </div>

          <ul className="dossier-list">
            {taichiDirectAudits.map((eng) => (
              <li key={eng.project} className="dossier-row">
                <div>
                  {eng.href ? (
                    <a
                      href={eng.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dossier-proj inline-flex items-center gap-1 hover:text-[var(--color-accent)]"
                    >
                      {eng.project} <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="dossier-proj">{eng.project}</span>
                  )}
                  <span className="dossier-sub">
                    {eng.year} · {eng.stack} · {eng.scope}
                  </span>
                </div>
                <span className="badge-vermilion">{eng.findings}</span>
              </li>
            ))}
          </ul>

          <div className="dossier-foot">
            <span className="font-mono text-xs text-[var(--color-faint)]">
              Fix review included · {STATS.responseWindow} reply
            </span>
            <Link href="/work" className="inline-action text-xs">
              Full evidence archive <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
