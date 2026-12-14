'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import {
  JESJUPYTER_TG,
  JESJUPYTER_X,
  RET2BASIC_X,
  SITE_EMAIL,
  STATS,
  TELEGRAM_GROUP_URL,
  TWITTER_URL,
} from '@/lib/constants'

const SCOPE_BRIEF = `1. Protocol & target stack (EVM / Solana / Move / etc.): 
2. Repository link & commit hash (or NDA request): 
3. Core contracts / programs in scope & approximate SLOC: 
4. Key external integrations & prior audits: 
5. Target audit dates & launch timeline: `

export default function IntakeActions() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)

  const mailHref =
    'mailto:' +
    SITE_EMAIL +
    '?subject=' +
    encodeURIComponent('Audit Scope — [Protocol Name]') +
    '&body=' +
    encodeURIComponent(SCOPE_BRIEF)

  const copyText = async (text: string, which: 'email' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text)
      if (which === 'email') {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 1800)
      } else {
        setCopiedBrief(true)
        setTimeout(() => setCopiedBrief(false), 1800)
      }
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  return (
    <section id="book" className="studio-section heavy-rule" aria-labelledby="book-title">
      <div className="taichi-sheet rail-layout">
        <div className="rail-head">
          <div className="kicker">Engagement Intake</div>
          <h2 id="book-title">Book an audit</h2>
          <p>
            Send a repository or scope outline and your target timeline. We reply within{' '}
            <strong className="text-[var(--color-ink)]">{STATS.responseWindow}</strong> with availability, schedule, and
            a fixed-fee quote.
          </p>
          <ul className="mt-4 list-none space-y-2 p-0 font-mono text-xs text-[var(--color-muted)]">
            <li>· Direct review by ret2basic.eth &amp; JesJupyter</li>
            <li>· Private repositories reviewed under mutual NDA</li>
            <li>· Remediation verification pass included</li>
          </ul>
        </div>

        <div className="architectural-grid-2">
          <div className="grid-cell">
            <div>
              <span className="cell-index">Direct Channels</span>
              <h3>Email or 1v1 message</h3>
              <p>For confidential repositories, reach out first to arrange access before sharing code.</p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a href={mailHref} className="btn-primary" data-umami-event="intake-email-scope">
                  <Mail size={15} aria-hidden="true" /> Email Scope <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => copyText(SITE_EMAIL, 'email')}
                  className="btn-secondary font-mono text-xs"
                >
                  {copiedEmail ? <Check size={14} className="text-[var(--color-accent)]" /> : <Copy size={14} />}
                  {copiedEmail ? 'Copied' : SITE_EMAIL}
                </button>
              </div>
            </div>

            <div className="mt-7 border-t border-[var(--color-line)] pt-4">
              <div className="font-mono text-[0.66rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                1v1 Direct Messages
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold">
                <a href={JESJUPYTER_TG} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
                  Telegram (@jesjupyter) <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a href={RET2BASIC_X} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
                  X (@ret2basic) <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a href={JESJUPYTER_X} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
                  X (@jesjupyter) <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" className="inline-action text-xs">
                  X (@taichiaudit) <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3 text-xs text-[var(--color-faint)]">
                Community channel:{' '}
                <a
                  href={TELEGRAM_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[var(--color-accent)]"
                >
                  Taichi Telegram Group ↗
                </a>
              </div>
            </div>
          </div>

          <div className="grid-cell !bg-[var(--color-canvas)]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="cell-index">Scope Checklist</span>
                <button
                  type="button"
                  onClick={() => copyText(SCOPE_BRIEF, 'brief')}
                  className="btn-secondary !min-h-0 !px-2.5 !py-1 font-mono !text-xs"
                >
                  {copiedBrief ? <Check size={13} className="text-[var(--color-accent)]" /> : <Copy size={13} />}
                  {copiedBrief ? 'Copied' : 'Copy template'}
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto border border-[var(--color-line)] bg-[var(--color-surface)] p-3.5 font-mono text-xs leading-6 text-[var(--color-ink)] whitespace-pre-wrap">
                {SCOPE_BRIEF}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
