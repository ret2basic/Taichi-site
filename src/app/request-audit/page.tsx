import { pageMetadata } from '@/lib/site'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import { EMAIL, TELEGRAM_URL } from '@/lib/constants'

export const metadata = pageMetadata(
  'Request an Audit',
  'Contact Taichi Audit Group with your review scope and launch window.',
  '/request-audit',
)

const brief = [
  'Project and target chain',
  'Repository and review commit',
  'What users can do and which contracts are in scope',
  'Key integrations, dependencies and prior reviews',
  'Target review and launch dates',
]

export default function RequestAuditPage() {
  const mail = 'mailto:' + EMAIL + '?subject=Audit%20scope%20request&body=' + encodeURIComponent(brief.join('\n\n'))
  return (
    <PageShell>
      <header className="audit-width page-title">
        <h1>Request an <em>audit.</em></h1>
        <p>Send a repository or scope outline and your launch window. We typically reply within 24–48 hours with availability and any questions.</p>
      </header>
      <section className="audit-width editorial-row request-row">
        <div><h2>Send your scope</h2><p>For a private review, email us to agree on access and confidentiality before sharing code.</p>
          <a className="audit-button" href={mail} data-umami-event="intake-email-scope">Draft an email ↗</a>
          <a className="contact-address" href={'mailto:' + EMAIL}>{EMAIL}</a>
        </div>
        <div className="scope-sheet">
          <h3>What to include</h3>
          <ul>{brief.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>After you write</h2></div>
        <div className="body-prose"><p>We review the code and dependencies, then propose the scope, researchers, fee and review dates. The proposal includes time for your team to make fixes and for us to check them.</p>
          <Link className="audit-link" href="/services">Review process and deliverables →</Link>
        </div>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>Direct contact</h2></div>
        <div className="body-prose"><p>For timing questions or an urgent disclosure about a protocol we reviewed, reach the team by email or Telegram.</p>
          <a className="audit-link" href={TELEGRAM_URL} data-umami-event="intake-open-telegram">Open Telegram ↗</a>
        </div>
      </section>
    </PageShell>
  )
}
