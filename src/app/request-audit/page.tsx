import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import IntakeActions from '@/components/IntakeActions'
import { STATS } from '@/lib/constants'

export const metadata = pageMetadata(
  'Request an Audit',
  'Submit your protocol scope and target launch window to Taichi Audit Group for a 24–48h proposal.',
  '/request-audit',
)

const nextSteps = [
  {
    code: 'STEP 01 · 24–48H',
    title: 'Scope & Dependency Triage',
    text: 'We inspect your repository structure, SLOC, target VM, and external integrations (or execute mutual NDA first for private codebases).',
  },
  {
    code: 'STEP 02 · PROPOSAL',
    title: 'Researcher Staffing & Fixed Fee',
    text: 'You receive a written proposal naming the assigned researchers, exact review dates, fixed fee, and remediation review window.',
  },
  {
    code: 'STEP 03 · KICKOFF',
    title: 'Commit Freeze & Direct Channel',
    text: 'Your team locks the kickoff commit hash, opens a shared Slack/Telegram engineering channel with our auditors, and review begins.',
  },
]

export default function RequestAuditPage() {
  return (
    <PageShell>
      <PageIntro kicker="Engagement Intake" title="Request a security audit.">
        Share your repository or scope summary and target mainnet window. Our researchers reply within{' '}
        {STATS.responseWindow} with availability, staffing, and a fixed-fee proposal.
      </PageIntro>

      <section className="studio-section">
        <div className="taichi-sheet">
          <IntakeActions />
        </div>
      </section>

      <section className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">What Happens Next</div>
            <h2>From initial brief to frozen commit.</h2>
            <p>Transparent scoping with zero sales middlemen — you speak directly with the researchers who audit your code.</p>
            <Link className="inline-action" href="/services">
              Full review process &amp; FAQ <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="architectural-grid-3">
            {nextSteps.map((s) => (
              <div key={s.code} className="grid-cell">
                <div>
                  <span className="cell-index">{s.code}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
