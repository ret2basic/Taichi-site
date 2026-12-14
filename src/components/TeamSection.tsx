import { ArrowUpRight } from 'lucide-react'
import { DEFIHACKLABS_URL, PRINCIPALS } from '@/lib/constants'

export default function TeamSection() {
  return (
    <section id="principals" className="studio-section" aria-labelledby="principals-title">
      <div className="taichi-sheet rail-layout">
        <div className="rail-head">
          <div className="kicker">Principals</div>
          <h2 id="principals-title">Who audits your code</h2>
          <p>
            Every engagement is executed directly by the two co-founders. No sales intermediaries or junior hand-offs.
          </p>
          <a href={DEFIHACKLABS_URL} target="_blank" rel="noopener noreferrer" className="inline-action">
            Core members at DeFiHackLabs <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="architectural-grid-2">
          {PRINCIPALS.map((p) => (
            <article key={p.handle} className="grid-cell">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="cell-index">Co-Founder &amp; Principal</span>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-jade no-underline hover:opacity-85"
                  >
                    {p.domain} ↗
                  </a>
                </div>

                <h3 className="mt-3 font-mono !text-2xl tracking-tight">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
                  >
                    {p.handle}
                  </a>
                </h3>

                <dl className="mt-4 grid grid-cols-3 border border-[var(--color-line)] bg-[var(--color-canvas)]">
                  {p.metrics.map((m, idx) => (
                    <div
                      key={m.label}
                      className={`px-3 py-2.5 ${idx > 0 ? 'border-l border-[var(--color-line)]' : ''}`}
                    >
                      <dd className="m-0 font-mono text-lg font-bold leading-none text-[var(--color-ink)]">
                        {m.value}
                      </dd>
                      <dt className="mt-1 font-mono text-[0.64rem] uppercase tracking-wider text-[var(--color-faint)]">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <p className="mt-4">{p.bio}</p>

                <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                  <div>
                    <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                      Teams:{' '}
                    </span>
                    <span>{p.affiliations}</span>
                  </div>
                  <div>
                    <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                      Audited:{' '}
                    </span>
                    <strong className="font-semibold text-[var(--color-ink)]">{p.selectedProtocols}</strong>
                  </div>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5 list-none p-0">
                  {p.stacks.map((s) => (
                    <li key={s} className="badge-neutral">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-4">
                <a
                  href={p.archiveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action text-xs"
                >
                  Full engagement archive <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--color-muted)]">
                  <a
                    href={p.xHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline hover:text-[var(--color-accent)]"
                  >
                    X ↗
                  </a>
                  {p.tgHref ? (
                    <a
                      href={p.tgHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-underline hover:text-[var(--color-accent)]"
                    >
                      Telegram ↗
                    </a>
                  ) : null}
                  <a
                    href={p.githubHref}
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
