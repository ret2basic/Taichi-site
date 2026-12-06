import Link from 'next/link'
import PageShell from '@/components/PageShell'
import ContactSection from '@/components/ContactSection'
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata = pageMetadata(
  'Audit Services',
  'Scope, review process and deliverables for Taichi’s smart contract, proof integration and wallet audits.',
  '/services',
)

const scopes = [
  ['Smart contracts', 'We trace who can move funds and how deposits, shares, debts and withdrawals balance. We work across EVM, Move, Solana, CosmWasm and Cairo.'],
  ['Bridges and proof systems', 'We compare the statement a proof establishes with the state change the destination contract authorizes.'],
  ['Wallets and exchanges', 'We follow a user instruction from the interface through signing, backend checks and settlement.'],
  ['Integrations and upgrades', 'We compare behavior before and after a migration, adapter change or new dependency.'],
]

const questions = [
  ['What sets the price and schedule?', 'Code size, complexity, dependencies and the launch date determine staffing and timing. We send a proposal after reviewing the scope.'],
  ['When should we freeze the code?', 'Choose a stable commit before kickoff. We can agree on coverage for changes that arrive during the review.'],
  ['Can we share a private repository?', 'Yes. Email us first so we can agree on access, confidentiality and publication before you send the code.'],
  ['What does fix review cover?', 'One focused review of agreed, in-scope fixes submitted during the remediation window is included. We scope substantial redesigns and additional rounds separately.'],
]

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', name: 'Smart contract security audits', provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }, url: SITE_URL + '/services' },
      { '@type': 'FAQPage', mainEntity: questions.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
    ],
  }
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <header className="audit-width page-title">
        <h1>Audit <em>services.</em></h1>
        <p>At least two researchers review an agreed code revision. You receive a report tied to that commit and a follow-up review of the fixes.</p>
      </header>
      <section className="audit-width editorial-row">
        <div><h2>Review scope</h2><p>Send the contracts, programs and external systems on which your users depend.</p></div>
        <dl className="audit-list">{scopes.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>During a review</h2><Link href="/work#findings" className="audit-link">Read past findings →</Link></div>
        <dl className="audit-list">
          <div><dt>Agree on the rules</dt><dd>We map assets, roles, dependencies and the properties your users rely on. Your team confirms the model and the review commit.</dd></div>
          <div><dt>Check the implementation</dt><dd>Researchers independently trace those properties through the code, compare evidence and discuss open questions with your engineers.</dd></div>
          <div><dt>Report and verify</dt><dd>Each finding includes the affected code, impact, severity and a suggested fix. The final report records which changes we reviewed and the status of each finding.</dd></div>
        </dl>
      </section>
      <section className="audit-width editorial-row">
        <div><h2>Before kickoff</h2></div>
        <div className="audit-faq">{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <ContactSection />
    </PageShell>
  )
}
