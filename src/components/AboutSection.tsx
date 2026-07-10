import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Brain, Braces, Eye, FileCheck2, Fingerprint, GitBranch, Users } from 'lucide-react'
import { AUDIT_REQUEST_URL, DEFIHACKLABS_URL, LLM4SEC_URL } from '@/lib/constants'

const principles = [
  {
    icon: Users,
    title: 'Independent coverage',
    description: 'At least two researchers review each engagement, splitting coverage by subsystem, risk class, and protocol flow.',
  },
  {
    icon: Eye,
    title: 'Exploit-informed prompts',
    description: 'Production incidents become concrete review questions for callbacks, accounting, oracle use, and integration assumptions.',
  },
  {
    icon: Brain,
    title: 'Tool-assisted judgment',
    description: 'LLMs and static analysis widen coverage. Researchers own threat models, exploitability, and final conclusions.',
  },
  {
    icon: FileCheck2,
    title: 'Fix review by default',
    description: 'Patched code receives a focused pass against the root cause and nearby paths—without treating remediation as an add-on.',
  },
]

const coverage = [
  ['Solidity / EVM', 'Lending, vaults, DEXs, bridges, wrappers, upgradeable systems'],
  ['Solana', 'Anchor constraints, PDAs, CPI flows, Token and Token2022 behavior'],
  ['Move', 'Aptos and Sui resources, capabilities, objects, packages, upgrades'],
  ['CosmWasm / Cairo', 'Message routing, state machines, account flows, protocol integrations'],
  ['ZK systems', 'Verifier wiring, proof-dependent state changes, circuit assumptions'],
  ['Hybrid products', 'Exchange APIs, wallets, signing boundaries, backends, custody-adjacent flows'],
  ['Protocol math', 'Shares, liquidity, rounding, rates, solvency, economic invariants'],
  ['Integration edges', 'Callbacks, adapters, oracles, tokens, cross-protocol assumptions'],
]

const evaluation = [
  {
    number: '01',
    title: 'Can the work be inspected?',
    text: 'Contest placements, CTF results, and public reports provide a harder signal than a list of claimed specialties.',
  },
  {
    number: '02',
    title: 'Does the reasoning reach source level?',
    text: 'Our research walks through code paths, state transitions, and math—not only vulnerability taxonomies.',
  },
  {
    number: '03',
    title: 'Does the process survive remediation?',
    text: 'A finding is not finished when it is reported. The patch and adjacent behavior need another adversarial pass.',
  },
]

export default function AboutSection() {
  return (
    <>
      <section className="bg-[var(--color-surface)] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <div className="eyebrow">How to evaluate us</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] text-[var(--color-ink)] sm:text-5xl">
                Built in public, judged on evidence.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-[var(--color-muted)]">
                We want clients to see the thinking before they share a repository. That is why research and adversarial practice are part of the operating model, not a marketing layer.
              </p>
            </div>

            <ol className="border-t border-[var(--color-line)]">
              {evaluation.map((item) => (
                <li key={item.number} className="grid gap-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-[3rem_1fr_1.2fr]">
                  <span className="font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-accent)]">{item.number}</span>
                  <h3 className="text-lg font-extrabold tracking-[-0.03em] text-[var(--color-ink)]">{item.title}</h3>
                  <p className="text-sm leading-6 text-[var(--color-muted)]">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-20 grid gap-4 md:grid-cols-2">
            {principles.map((principle, index) => (
              <article key={principle.title} className="surface-card hairline-top min-h-[18rem] p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <principle.icon className="h-5 w-5 text-[var(--color-accent)]" />
                  <span className="font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-faint)]">0{index + 1}</span>
                </div>
                <h3 className="mt-16 text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-ink)]">{principle.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--color-muted)]">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas)] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
            <div>
              <div className="eyebrow">Technical coverage</div>
              <h2 className="display-balance mt-6 text-4xl font-extrabold leading-[1.04] text-[var(--color-ink)] sm:text-5xl">
                Most useful where protocol-specific logic matters.
              </h2>
              <p className="mt-6 text-base leading-7 text-[var(--color-muted)]">
                We focus on state transitions, accounting invariants, proof verification,
                and the off-chain assumptions that generic checklists often flatten.
              </p>
              <a href={AUDIT_REQUEST_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-7 inline-flex">
                Share a scope <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-[var(--color-line)]">
              {coverage.map(([name, detail], index) => (
                <div key={name} className="grid gap-2 border-b border-[var(--color-line)] bg-[var(--color-surface)] p-5 last:border-b-0 sm:grid-cols-[1fr_1.75fr] sm:items-center sm:px-6">
                  <div className="flex items-center gap-3">
                    {index % 2 === 0 ? <Braces className="h-4 w-4 text-[var(--color-accent)]" /> : <GitBranch className="h-4 w-4 text-[var(--color-accent)]" />}
                    <h3 className="text-sm font-extrabold text-[var(--color-ink)]">{name}</h3>
                  </div>
                  <p className="text-sm leading-6 text-[var(--color-muted)]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ink-card relative overflow-hidden py-24">
        <div className="micro-grid absolute inset-0 text-white opacity-[0.08]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            <a href={DEFIHACKLABS_URL} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:bg-white/[0.06]">
              <Eye className="h-5 w-5 text-[var(--color-accent)]" />
              <h3 className="mt-12 text-xl font-extrabold tracking-[-0.035em] text-white">DeFiHackLabs context</h3>
              <p className="mt-3 text-sm leading-6 text-white/50">Real exploit reproductions inform the questions we ask during review.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">Explore <ArrowUpRight className="h-4 w-4" /></span>
            </a>
            <a href={LLM4SEC_URL} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:bg-white/[0.06]">
              <Brain className="h-5 w-5 text-[var(--color-accent)]" />
              <h3 className="mt-12 text-xl font-extrabold tracking-[-0.035em] text-white">LLM4Sec tooling</h3>
              <p className="mt-3 text-sm leading-6 text-white/50">Open tooling experiments help widen coverage without outsourcing judgment.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">Explore <ArrowUpRight className="h-4 w-4" /></span>
            </a>
            <Link href="/blog" className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:bg-white/[0.06]">
              <Fingerprint className="h-5 w-5 text-[var(--color-accent)]" />
              <h3 className="mt-12 text-xl font-extrabold tracking-[-0.035em] text-white">Research archive</h3>
              <p className="mt-3 text-sm leading-6 text-white/50">Long-form source notes show the shape of the analysis behind each engagement.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">Read research <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
