'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Copy } from 'lucide-react'
import { SITE_EMAIL, STATS } from '@/lib/constants'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore
    }
  }

  return (
    <section className="intake-banner">
      <div className="taichi-sheet intake-inner">
        <div>
          <div className="kicker">Book an Audit</div>
          <h2>Direct review by ret2basic.eth &amp; JesJupyter.</h2>
          <p>
            Send a scope outline and target timeline. Fixed-fee proposal returned within{' '}
            <strong className="text-[var(--color-ink)]">{STATS.responseWindow}</strong>, with fix verification included.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link className="btn-primary" href="/#book">
            Scope a Review <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <button type="button" onClick={copyEmail} className="btn-secondary font-mono text-xs">
            {copied ? <Check size={14} className="text-[var(--color-accent)]" /> : <Copy size={14} />}
            {copied ? 'Copied' : SITE_EMAIL}
          </button>
        </div>
      </div>
    </section>
  )
}
