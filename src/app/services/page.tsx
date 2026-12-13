import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageShell, { PageIntro } from '@/components/PageShell'
import ContactSection from '@/components/ContactSection'
import { ECOSYSTEMS } from '@/lib/constants'
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata(
  'Audit Services & Process',
  'Scope, four-stage adversarial review workflow, multi-VM coverage and deliverables for Taichi Audit Group.',
  '/services',
)

const phases = [
  {
    step: 'PHASE 01',
    title: 'Threat Model & Invariant Specification',
    text: 'We map custody balances, share/debt formulas, privileged roles, oracle assumptions, and external call boundaries against your frozen kickoff commit.',
  },
  {
    step: 'PHASE 02',
    title: 'Independent Dual-Researcher Review',
    text: 'At least two researchers independently trace attack paths line by line, build Foundry/Anchor/Move PoCs, and maintain a direct channel with your engineers.',
  },
  {
    step: 'PHASE 03',
    title: 'Structured Report & Severity Triage',
    text: 'You receive a clear technical report detailing root cause, concrete exploit scenario or PoC, impact quantification, and recommended minimal patch.',
  },
  {
    step: 'PHASE 04',
    title: 'Fix Verification & Final Sign-Off',
    text: 'Included by default: we re-audit your remediation commits to verify every root cause is closed without introducing adjacent regressions.',
  },
]

const questions = [
  [
    'What determines pricing and timeline?',
    'Lines of logic (SLOC), mathematical/cryptographic complexity, external protocol integrations, and your launch window determine staffing and duration. We send a fixed-fee proposal within 24–48 hours of reviewing your scope.',
  ],
  [
    'When should we freeze the review commit?',
    'Lock a feature-complete commit with passing unit tests before kickoff. If urgent patches land mid-review, we explicitly scope delta coverage so nothing slips unreviewed.',
  ],
  [
    'How do we share a private repository under NDA?',
    'Reach out via email or 1v1 DM first without sending proprietary code. We execute mutual confidentiality terms and exchange GitHub handles before repository access is granted.',
  ],
  [
    'Is fix verification included in every engagement?',
    'Yes. One dedicated remediation review pass covering all in-scope fixes submitted during the agreed fix window is included at no extra cost. Major architectural rewrites are scoped separately.',
  ],
]

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Multi-VM smart contract & protocol security audits',
        provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        url: SITE_URL + '/services',
      },
      {
        '@type': 'FAQPage',
        mainEntity: questions.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  }

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <PageIntro kicker="Audit Practice" title="Two senior researchers. Every commit verified.">
        Every engagement assigns at least two specialist researchers matched to your virtual machine and protocol domain,
        delivering an actionable report tied to exact commit hashes plus full fix verification.
      </PageIntro>

      <section className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Workflow</div>
            <h2>How an audit runs from kickoff to sign-off.</h2>
            <p>
              Security reviews fail when treated as black-box PDF drops. We work directly alongside your core developers
              so critical issues surface immediately rather than on the final day.
            </p>
            <Link href="/work" className="inline-action">
              Inspect past audit record <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-2">
            {phases.map((p) => (
              <article key={p.step} className="grid-cell">
                <div>
                  <span className="cell-index">{p.step}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Ecosystems</div>
            <h2>Multi-VM &amp; cryptographic depth.</h2>
            <p>
              Cross-chain protocols increasingly span EVM contracts, Move modules, Solana programs, Rust execution
              layers, and ZK verifiers. We audit across all six surfaces without handing non-EVM code to novices.
            </p>
          </div>

          <div className="architectural-grid-3">
            {ECOSYSTEMS.map((eco, i) => (
              <div key={eco.name} className="grid-cell">
                <div>
                  <span className="cell-index">STACK 0{i + 1}</span>
                  <h3>{eco.name}</h3>
                  <p>{eco.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">FAQ</div>
            <h2>Before kickoff.</h2>
            <p>Common scoping, NDA, code-freeze, and remediation questions from engineering leads.</p>
          </div>

          <div className="border-t border-[var(--color-line)] bg-[var(--color-surface)] px-6">
            {questions.map(([q, a]) => (
              <details key={q} className="group border-b border-[var(--color-line)] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[var(--color-ink)]">
                  <span>{q}</span>
                  <span className="font-mono text-sm text-[var(--color-accent)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--color-muted)]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </PageShell>
  )
}
