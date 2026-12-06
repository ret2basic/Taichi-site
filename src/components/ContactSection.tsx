import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AUDIT_REQUEST_PATH } from '@/lib/constants'

export default function ContactSection() {
  return (
    <section id="contact" className="contact-zone">
      <div className="audit-width contact-strip">
        <div><h2>Have a review in mind?</h2><p>Send the code you want reviewed and your intended launch date.</p></div>
        <Link className="audit-button" href={AUDIT_REQUEST_PATH} data-umami-event="contact-request-audit">
          Request an audit <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
