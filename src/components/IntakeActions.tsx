'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { COFOUNDER_TWITTER_URL, EMAIL, FOUNDER_TWITTER_URL, TELEGRAM_URL, TWITTER_URL } from '@/lib/constants'

const SCOPE_TEMPLATE = `1. Project & target VM/chain: 
2. Repository URL & frozen commit hash (or private NDA request): 
3. Core user flows & in-scope contracts / approximate SLOC: 
4. Key integrations, oracles & prior audit reports: 
5. Target review kickoff & mainnet launch window: `

export default function IntakeActions() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedTemplate, setCopiedTemplate] = useState(false)

  const mailHref =
    'mailto:' +
    EMAIL +
    '?subject=' +
    encodeURIComponent('Audit Scope Request — [Project Name]') +
    '&body=' +
    encodeURIComponent(SCOPE_TEMPLATE)

  const handleCopy = async (text: string, type: 'email' | 'template') => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === 'email') {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 1800)
      } else {
        setCopiedTemplate(true)
        setTimeout(() => setCopiedTemplate(false), 1800)
      }
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="architectural-grid-2">
      <div className="grid-cell">
        <div>
          <span className="cell-index">CHANNEL 01 · CONFIDENTIAL EMAIL &amp; 1V1 DM</span>
          <h3>Send your scope directly</h3>
          <p>
            For private repositories or NDA reviews, email our intake desk or send a 1v1 direct message on X before
            sharing proprietary code. We reply within 24–48 hours.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={mailHref} className="btn-primary" data-umami-event="intake-email-scope">
              <Mail size={15} aria-hidden="true" /> Draft Scope Email <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy(EMAIL, 'email')}
              className="btn-secondary font-mono text-xs"
            >
              {copiedEmail ? <Check size={14} className="text-[var(--color-accent)]" /> : <Copy size={14} />}
              {copiedEmail ? 'Copied address' : EMAIL}
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--color-line)] pt-5">
          <div className="font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
            Real-Time &amp; Community Channels
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
            <a
              href={TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action text-xs"
              data-umami-event="intake-open-x"
            >
              1v1 X DM (@taichiaudit) <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={FOUNDER_TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action text-xs"
            >
              @ret2basic <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={COFOUNDER_TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action text-xs"
            >
              @jesjupyter <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              data-umami-event="intake-open-telegram"
            >
              Telegram Community Group <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid-cell !bg-[var(--color-canvas)]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="cell-index">BRIEF TEMPLATE · 5 ITEMS</span>
            <button
              type="button"
              onClick={() => handleCopy(SCOPE_TEMPLATE, 'template')}
              className="btn-secondary !min-h-0 !px-2.5 !py-1 font-mono !text-xs"
            >
              {copiedTemplate ? <Check size={13} className="text-[var(--color-accent)]" /> : <Copy size={13} />}
              {copiedTemplate ? 'Copied template' : 'Copy template'}
            </button>
          </div>
          <h3>What to include in your brief</h3>
          <p>Copy this 5-line checklist into your email or DM so we can return an accurate staffing &amp; fee quote:</p>
          <pre className="mt-4 overflow-x-auto border border-[var(--color-line)] bg-[var(--color-surface)] p-4 font-mono text-xs leading-6 text-[var(--color-ink)] whitespace-pre-wrap">
            {SCOPE_TEMPLATE}
          </pre>
        </div>

        <p className="mt-4 text-xs text-[var(--color-faint)]">
          Note: Every proposal includes dedicated time for your team to patch findings and for our researchers to verify
          the remediation commits.
        </p>
      </div>
    </div>
  )
}
