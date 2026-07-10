import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import BrandMark from './BrandMark'
import { AUDIT_REQUEST_URL, PORTFOLIO_URL, STATS } from '@/lib/constants'

const reviewNodes = [
  { label: 'Accounting', position: 'left-2 top-[23%] sm:left-4' },
  { label: 'Access', position: 'right-2 top-[23%] sm:right-4' },
  { label: 'Integrations', position: 'bottom-[18%] left-0 sm:left-4' },
  { label: 'Economics', position: 'bottom-[18%] right-0 sm:right-4' },
]

export default function HeroSection() {
  return (
    <section id="home" className="hero-glow relative overflow-hidden border-b border-[var(--color-line)]">
      <div className="site-grid absolute inset-0 opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="animate-fade-up">
            <div className="eyebrow">Independent security research &amp; audits</div>

            <h1 className="display-balance mt-7 max-w-4xl text-[clamp(3.35rem,8vw,7.2rem)] font-extrabold leading-[0.92] text-[var(--color-ink)]">
              Security for code that <span className="text-[var(--color-accent)]">moves value.</span>
            </h1>

            <p className="copy-balance mt-7 max-w-2xl text-base leading-7 text-[var(--color-muted)] sm:text-lg sm:leading-8">
              Taichi is a competition-tested research group auditing smart contracts, ZK systems,
              exchanges, wallets, and the integration boundaries where critical bugs tend to hide.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={AUDIT_REQUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                Scope an audit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-ink)]"
              >
                Inspect the track record
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[var(--color-faint)]">
              {['2+ researchers per review', 'Fix review included', '24–48h response'].map((signal) => (
                <span key={signal} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  {signal}
                </span>
              ))}
            </div>
          </div>

          <div className="panel-shadow ink-card relative min-h-[29rem] overflow-hidden rounded-[2rem] border border-white/10 p-5 sm:min-h-[36rem] sm:p-7 lg:animate-float-slow">
            <div className="micro-grid absolute inset-0 text-white opacity-[0.16]" />
            <div className="scan-line animate-scan" />

            <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/60">
              <span>Review surface / 01</span>
              <span className="inline-flex items-center gap-2 text-[#b9ee91]">
                <span className="status-dot" />
                System online
              </span>
            </div>

            <div className="relative z-10 mt-5 h-[18rem] sm:h-[24rem]">
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-72 sm:w-72" />
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 sm:h-52 sm:w-52" />
              <div className="accent-ring absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border bg-white/[0.03] shadow-[0_0_80px_rgba(237,84,38,.22)] sm:h-32 sm:w-32">
                <BrandMark className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white sm:h-20 sm:w-20" />
              </div>

              <div className="absolute left-1/2 top-1/2 h-px w-[82%] -translate-x-1/2 bg-white/10" />
              <div className="absolute left-1/2 top-1/2 h-[78%] w-px -translate-y-1/2 bg-white/10" />

              {reviewNodes.map((node, index) => (
                <div key={node.label} className={`absolute ${node.position}`}>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/70 backdrop-blur-sm">
                    <span className="text-[var(--color-accent)]">0{index + 1}</span>
                    {node.label}
                  </div>
                </div>
              ))}

              <div className="absolute left-1/2 top-5 -translate-x-1/2 text-center">
                <ShieldCheck className="mx-auto h-4 w-4 text-[var(--color-accent)]" />
                <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/55">Invariant map</p>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 border-t border-white/10 pt-5">
              {[
                { value: STATS.competitions, label: 'Competitive audits' },
                { value: STATS.firstPlaceWins, label: 'First places' },
                { value: STATS.hmFindings, label: 'H/M findings' },
              ].map((stat, index) => (
                <div key={stat.label} className={index === 0 ? '' : 'border-l border-white/10 pl-4 sm:pl-6'}>
                  <p className="text-2xl font-extrabold tracking-[-0.04em] text-white sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-white/55">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 border-t border-[var(--color-line)] pt-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 lg:mt-20">
          <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-faint)]">Selected first-place results</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
            {['ZKsync Era', 'Maia DAO', 'Arbitrum BoLD', 'Arcade.xyz', 'Coinbase', 'OneWorld'].map((name) => (
              <span key={name} className="text-sm font-bold tracking-[-0.02em] text-[var(--color-muted)]">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
