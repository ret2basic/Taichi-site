'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { AUDIT_REQUEST_PATH, EMAIL, STATS } from '@/lib/constants'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  return (
    <section id="contact" className="intake-banner">
      <div className="taichi-sheet intake-inner">
        <div>
          <div className="kicker">Engagement Intake</div>
          <h2>Scope a security review with our researchers.</h2>
          <p>
            Share your repository or architecture outline and target launch date. We respond within{' '}
            <strong className="text-[var(--color-ink)]">{STATS.responseWindow}</strong> with researcher staffing,
            timeline, and fixed-fee proposal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link className="btn-primary" href={AUDIT_REQUEST_PATH} data-umami-event="contact-request-audit">
            Request an Audit <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={copyEmail}
            className="btn-secondary font-mono text-xs"
            aria-label="Copy contact email address"
          >
            {copied ? <Check size={14} className="text-[var(--color-accent)]" /> : <Copy size={14} />}
            {copied ? 'Copied email' : EMAIL}
          </button>
        </div>
      </div>
    </section>
  )
}
