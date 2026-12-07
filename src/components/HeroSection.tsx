import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { AUDIT_REQUEST_PATH } from '@/lib/constants'
import { maiaReport } from '@/lib/reports'

export default function HeroSection() {
  return (
    <div id="home" className="audit-width practice-intro">
      <header className="practice-copy">
        <h1>Security audits<br /><em>for protocols.</em></h1>
        <p>We review smart contracts for DeFi protocols, bridges and wallets. At least two researchers examine the code and check the fixes with your engineers.</p>
        <div className="action-row">
          <Link href={AUDIT_REQUEST_PATH} className="audit-button" data-umami-event="hero-request-audit">
            Request an audit <ArrowRight aria-hidden="true" size={17} />
          </Link>
          <Link href="/services" className="audit-link">What a review includes</Link>
        </div>
      </header>
      <article className="report-cover" aria-labelledby="cover-title">
        <div className="cover-meta"><span>Public contest report</span><span>Code4rena · {maiaReport.year}</span></div>
        <h2 id="cover-title">{maiaReport.project}</h2>
        <p className="cover-scope">{maiaReport.scope}</p>
        <div className="cover-excerpt">
          <span className="finding-ref">H-02</span>
          <p>A bridge accounting flaw could leave later depositors’ funds frozen.</p>
        </div>
        <div className="cover-footer">
          <div>
            <p><strong>{maiaReport.total}</strong> findings</p>
            <p>{maiaReport.high} high <span aria-hidden="true">·</span> {maiaReport.medium} medium</p>
          </div>
          <a href={maiaReport.href} className="report-source" data-umami-event="hero-open-report">
            Read the report <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  )
}
