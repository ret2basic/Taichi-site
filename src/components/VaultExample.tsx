'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type LabMode = 'baseline' | 'sound' | 'double-credit'

const SCENARIOS: Record<
  LabMode,
  {
    label: string
    broken: boolean
    custodyAssets: number
    totalShares: number
    aliceShares: number
    bobShares: number
    promisedRate: number
    verdictCode: string
    verdictText: string
  }
> = {
  baseline: {
    label: '01 · Baseline',
    broken: false,
    custodyAssets: 125,
    totalShares: 100,
    aliceShares: 100,
    bobShares: 0,
    promisedRate: 1.25,
    verdictCode: 'INVARIANT HOLDS · CUSTODY (125) == CLAIMS (125)',
    verdictText:
      'Alice deposited 100 assets and earned 25 yield. Each share represents 1.25 assets before Bob arrives.',
  },
  sound: {
    label: '02 · Sound Deposit',
    broken: false,
    custodyAssets: 150,
    totalShares: 120,
    aliceShares: 100,
    bobShares: 20,
    promisedRate: 1.25,
    verdictCode: 'INVARIANT HOLDS · CUSTODY (150) == CLAIMS (150)',
    verdictText:
      'Bob deposits 25 assets at 1.25 assets/share and receives 20 shares. Alice retains full claim on her 125 assets.',
  },
  'double-credit': {
    label: '03 · Double-Credit Flaw',
    broken: true,
    custodyAssets: 150,
    totalShares: 140,
    aliceShares: 100,
    bobShares: 40,
    promisedRate: 1.25,
    verdictCode: 'INVARIANT BROKEN · CLAIMS (175) > CUSTODY (150)',
    verdictText:
      'Both deposit() and transfer callback credit Bob (+40 shares for one 25-asset transfer). Promised claims hit 175 against 150 in custody — diluting Alice from 125 down to 107.14 recoverable assets.',
  },
}

export default function VaultExample() {
  const [mode, setMode] = useState<LabMode>('sound')
  const state = SCENARIOS[mode]
  const effectiveBacking = state.custodyAssets / state.totalShares
  const aliceRecoverable = state.aliceShares * effectiveBacking
  const alicePct = (state.aliceShares / state.totalShares) * 100

  return (
    <section id="vault-example" aria-labelledby="vault-title" className="studio-section alt-surface">
      <div className="taichi-sheet rail-layout">
        <div className="rail-head">
          <div className="kicker">Methodology · Invariant Lab</div>
          <h2 id="vault-title">Reconcile custody against claims.</h2>
          <p>
            Every audit begins by writing down conservation rules in numbers before reading abstractions. Toggle a
            single 25-asset deposit between sound share math and a callback double-credit bug to see how local functions
            can look valid while global solvency breaks.
          </p>
          <Link className="inline-action" href="/blog/solv-protocol-hack-analysis">
            Read Solv ERC-3525 postmortem <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="invariant-lab">
          <div className="lab-topbar">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              State Inspector · Vault.sol
            </span>
            <div className="lab-tabs" role="group" aria-label="Accounting scenario">
              {(Object.keys(SCENARIOS) as LabMode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={SCENARIOS[key].broken ? 'tab-broken' : undefined}
                  aria-pressed={mode === key}
                  onClick={() => setMode(key)}
                >
                  {SCENARIOS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-body" aria-live="polite" aria-atomic="true">
            <dl className="lab-metrics">
              <div className="lab-stat">
                <dt>Assets in Custody</dt>
                <dd>{state.custodyAssets.toFixed(0)}</dd>
              </div>
              <div className="lab-stat">
                <dt>Issued Shares</dt>
                <dd className={state.broken ? 'text-[var(--color-danger)]' : undefined}>{state.totalShares}</dd>
              </div>
              <div className="lab-stat">
                <dt>Backing / Share</dt>
                <dd className={state.broken ? 'text-[var(--color-danger)]' : 'text-[var(--color-accent)]'}>
                  {effectiveBacking.toFixed(3)}
                </dd>
              </div>
              <div className="lab-stat">
                <dt>Alice Recoverable</dt>
                <dd className={state.broken ? 'text-[var(--color-danger)]' : undefined}>
                  {aliceRecoverable.toFixed(2)}
                </dd>
              </div>
            </dl>

            <div className="lab-bar-track" aria-hidden="true">
              <div
                style={{ width: `${alicePct}%` }}
                className="h-full bg-[var(--color-accent)] transition-all duration-200"
              />
              <div
                style={{ width: `${100 - alicePct}%` }}
                className={`h-full transition-all duration-200 ${
                  state.broken ? 'bg-[var(--color-danger)]' : 'bg-[var(--color-ink)] opacity-35'
                }`}
              />
            </div>

            <div className="mt-2 flex justify-between font-mono text-xs text-[var(--color-muted)]">
              <span>
                Alice: {state.aliceShares} shares ({alicePct.toFixed(1)}%)
              </span>
              <span>
                Bob: {state.bobShares} shares ({(100 - alicePct).toFixed(1)}%)
              </span>
            </div>

            <div className={`lab-verdict ${state.broken ? 'broken' : ''}`}>
              <div
                className={`font-mono text-xs font-bold tracking-wide ${
                  state.broken ? 'text-[var(--color-danger)]' : 'text-[var(--color-accent)]'
                }`}
              >
                {state.verdictCode}
              </div>
              <p className="mt-1.5 text-sm text-[var(--color-ink)]">{state.verdictText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
