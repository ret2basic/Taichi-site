import { ArrowUpRight } from 'lucide-react'
import { DEFIHACKLABS_URL, TEAM_MEMBERS } from '@/lib/constants'

export default function TeamSection({ showDeFiHackLabsLink = true }: { showDeFiHackLabsLink?: boolean }) {
  return (
    <section id="team" className="studio-section" aria-labelledby="team-title">
      <div className="taichi-sheet rail-layout">
        <div className="rail-head">
          <div className="kicker">Principal Researchers</div>
          <h2 id="team-title">Two co-founders on the keyboard.</h2>
          <p>
            No sales middlemen or junior hand-offs. Every engagement is led directly by our co-founders — bringing
            160+ protocol reviews, 900+ Critical–Medium findings, and 35 confirmed bounties &amp; security advisories.
          </p>
          {showDeFiHackLabsLink ? (
            <a href={DEFIHACKLABS_URL} target="_blank" rel="noopener noreferrer" className="inline-action">
              Core members at DeFiHackLabs <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="architectural-grid-2">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.handle} className="grid-cell">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="cell-index">{member.role}</span>
                  <a
                    href={member.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-jade no-underline hover:opacity-85"
                  >
                    {member.domain} ↗
                  </a>
                </div>

                <h3 className="mt-3 font-mono !text-2xl tracking-tight">
                  <a
                    href={member.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                  >
                    {member.handle}
                  </a>
                </h3>

                <dl className="mt-4 grid grid-cols-3 border border-[var(--color-line)] bg-[var(--color-canvas)]">
                  {member.metrics.map((m, idx) => (
                    <div
                      key={m.label}
                      className={`px-3 py-2.5 ${idx > 0 ? 'border-l border-[var(--color-line)]' : ''}`}
                    >
                      <dd className="m-0 font-mono text-lg font-bold leading-none text-[var(--color-ink)]">
                        {m.value}
                      </dd>
                      <dt className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-[var(--color-faint)]">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <p className="mt-4">{member.summary}</p>

                <div className="mt-3.5 text-xs leading-relaxed text-[var(--color-muted)]">
                  <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                    Selected work:{' '}
                  </span>
                  <strong className="font-semibold text-[var(--color-ink)]">{member.notableWork}</strong>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5 list-none p-0">
                  {member.credentials.map((cred) => (
                    <li key={cred} className="badge-neutral">
                      {cred}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-4">
                <a
                  href={member.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action text-xs"
                >
                  Inspect {member.domain} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--color-muted)]">
                  <a
                    href={member.xHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:text-[var(--color-accent)]"
                  >
                    X ↗
                  </a>
                  <a
                    href={member.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:text-[var(--color-accent)]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
