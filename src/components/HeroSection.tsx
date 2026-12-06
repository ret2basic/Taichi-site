import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import sculpture from '@/assets/balance-study.webp'
import { AUDIT_REQUEST_PATH } from '@/lib/constants'

export default function HeroSection() {
  return (
    <header id="home" className="studio-hero">
      <div className="hero-art" aria-hidden="true">
        <Image src={sculpture} alt="" fill priority
          sizes="(max-width: 700px) 100vw, 78vw" />
      </div>
      <div className="audit-width hero-inner">
        <div className="hero-copy">
          <h1>Smart contract <span>audits.</span></h1>
          <p>We start with what a protocol promises its users. Who owns the assets? Who can move them? Our researchers follow those answers through the code and check the fixes with your engineers.</p>
          <div className="action-row">
            <Link href={AUDIT_REQUEST_PATH} className="audit-button" data-umami-event="hero-request-audit">
              Request an audit <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/work#findings" className="hero-link" data-umami-event="hero-view-work">Read our findings</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
