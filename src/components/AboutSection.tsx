import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import TeamSection from './TeamSection'
import { WRITEUPS_URL } from '@/lib/constants'

const principles = [
  {
    code: 'PRINCIPLE 01',
    title: 'Conservation equations before code abstractions',
    text: 'Before tracing helper libraries, we write down what assets exist in custody, what claims or shares are outstanding, and who can authorize state transitions. When numbers disagree with comments, the numbers win.',
  },
  {
    code: 'PRINCIPLE 02',
    title: 'Co-founders on the keyboard — never bait-and-switch',
    text: 'Large firms routinely sell with senior partners and staff engagements with juniors running static analyzers. At Taichi, the co-founders whose research and portfolios are linked above are the exact reviewers auditing your commit.',
  },
  {
    code: 'PRINCIPLE 03',
    title: 'Exploit-informed intuition from real postmortems',
    text: 'Grown out of DeFiHackLabs, our review checklists evolve directly from reproducing live mainnet exploits — ERC-3525 callback double-crediting, Token-2022 fee mismatches, stale CPI caches, and oracle decimal inversions.',
  },
  {
    code: 'PRINCIPLE 04',
    title: 'Remediation is half the audit',
    text: 'Hasty patches frequently introduce new edge cases. Every review includes a dedicated adversarial pass over your fix commits before final report publication.',
  },
]

export default function AboutSection() {
  return (
    <>
      <TeamSection />

      <section className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Operating Principles</div>
            <h2>How we reason from first principles.</h2>
            <p>
              Tools and LLMs widen surface exploration, but human researchers own threat modeling, economic invariants,
              and multi-step exploit chaining.
            </p>
            <Link className="inline-action" href="/#vault-example">
              Try the interactive vault lab <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-2">
            {principles.map((p) => (
              <article key={p.code} className="grid-cell">
                <div>
                  <span className="cell-index">{p.code}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Verify Firsthand</div>
            <h2>Inspect our public artifacts.</h2>
            <p>Don’t take claims on faith — read our past reports, source walkthroughs, and CTF exploit scripts.</p>
          </div>

          <div className="architectural-grid-3">
            <Link href="/work" className="grid-cell group no-underline hover:bg-[var(--color-canvas)]">
              <div>
                <span className="cell-index">01 · TRACK RECORD</span>
                <h3 className="group-hover:text-[var(--color-accent)]">Client Audits &amp; Contest Wins</h3>
                <p>4 direct Taichi reviews, 160+ combined principal engagements, 11 first-place finishes, and 35 bounties &amp; advisories.</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                Open record <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>

            <Link href="/blog" className="grid-cell group no-underline hover:bg-[var(--color-canvas)]">
              <div>
                <span className="cell-index">02 · MONOGRAPHS</span>
                <h3 className="group-hover:text-[var(--color-accent)]">Protocol &amp; Incident Research</h3>
                <p>12 source-level studies covering Morpho Blue, Solana Token-2022, ERC-3525, and elliptic curves.</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                Read articles <ArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>

            <a
              href={WRITEUPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="grid-cell group no-underline hover:bg-[var(--color-canvas)]"
            >
              <div>
                <span className="cell-index">03 · EXPLOITATION</span>
                <h3 className="group-hover:text-[var(--color-accent)]">CTF Exploit Writeups</h3>
                <p>Step-by-step smart contract, cryptography, and binary exploitation solutions.</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                External GitBook <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
