import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AUDIT_REQUEST_PATH, ECOSYSTEMS, STATS } from '@/lib/constants'
import { contestPodiums, directEngagements } from '@/lib/reports'

export default function HeroSection() {
  const featuredDirect = directEngagements.slice(0, 3)
  const featuredWins = contestPodiums.slice(0, 2)

  return (
    <section id="home" className="hero-frame">
      <div className="taichi-sheet hero-grid">
        <div>
          <div className="kicker">Independent Protocol Security · Est. DeFiHackLabs</div>
          <h1 className="hero-headline">
            Security audits anchored in{' '}
            <span className="serif-accent font-normal text-[var(--color-accent)]">source-level invariants.</span>
          </h1>
          <p className="hero-summary">
            Co-founded by <strong>ret2basic.eth</strong> and <strong>JesJupyter</strong>. Both principals review your
            asset accounting, authorization boundaries, and cross-runtime state transitions — from frozen commit through
            fix verification.
          </p>

          <div className="hero-actions">
            <Link href={AUDIT_REQUEST_PATH} className="btn-primary" data-umami-event="hero-request-audit">
              Request an Audit <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/work" className="btn-secondary">
              Inspect Verified Record
            </Link>
          </div>

          <div className="stack-strip">
            <div className="stack-strip-label">Multi-VM Audit Coverage</div>
            <ul className="stack-tags">
              {ECOSYSTEMS.map((eco) => (
                <li key={eco.name}>{eco.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="dossier-card" aria-label="Verified practice dossier">
          <div className="dossier-topbar">
            <span>Co-Founders’ Combined Record</span>
            <span>ret2basic · JesJupyter</span>
          </div>

          <div className="dossier-metrics">
            <div className="dossier-metric">
              <strong>{STATS.engagements}</strong>
              <span>Audits &amp; Contests</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.highImpactFindings}</strong>
              <span>Crit–Med Findings</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.firstPlaceWins}</strong>
              <span>1st-Place Wins</span>
            </div>
            <div className="dossier-metric">
              <strong>{STATS.bountiesAndAdvisories}</strong>
              <span>Bounties &amp; GHSAs</span>
            </div>
          </div>

          <ul className="dossier-list">
            {featuredDirect.map((eng) => (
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
                    Taichi Audit · {eng.ecosystem} · {eng.scope}
                  </span>
                </div>
                <span className="badge-vermilion">{eng.findingsSummary}</span>
              </li>
            ))}

            {featuredWins.map((win) => (
              <li key={win.project} className="dossier-row">
                <div>
                  <a
                    href={win.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dossier-proj inline-flex items-center gap-1 hover:text-[var(--color-accent)]"
                  >
                    {win.project} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <span className="dossier-sub">
                    {win.platform} · {win.ecosystem} · {win.researcher}
                  </span>
                </div>
                <span className="badge-jade">{win.placement} Finish</span>
              </li>
            ))}
          </ul>

          <div className="dossier-foot">
            <span className="font-mono text-xs text-[var(--color-faint)]">
              Response window: {STATS.responseWindow}
            </span>
            <Link href="/work" className="inline-action text-xs">
              Full track record <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
