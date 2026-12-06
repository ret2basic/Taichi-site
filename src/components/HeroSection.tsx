import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AUDIT_REQUEST_PATH } from '@/lib/constants'
import VaultExample from './VaultExample'

export default function HeroSection() {
  return (
    <header id="home" className="audit-width audit-hero">
      <div className="hero-copy">
        <h1>Smart contract<br /><em>audits.</em></h1>
        <p>We start with what a protocol promises its users. Who owns the assets? Who can move them? Our researchers follow those answers through the code and check the fixes with your engineers.</p>
        <div className="action-row">
          <Link href={AUDIT_REQUEST_PATH} className="audit-button" data-umami-event="hero-request-audit">Request an audit <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href="/work#findings" className="audit-link" data-umami-event="hero-view-work">Read our findings</Link>
        </div>
      </div>
      <VaultExample />
    </header>
  )
}
