import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Shield } from 'lucide-react'
import { getAllPosts } from '@/lib/blog'
import SeriesPageLayout, { type SeriesChapter } from '@/components/SeriesPageLayout'

export const metadata: Metadata = {
  title: 'Solana Security Series',
  description: 'Reviewer-focused research on Solana account creation, Anchor initialization, CPI state, and Token2022 security semantics.',
  alternates: { canonical: '/solana-security' },
  openGraph: {
    title: 'Solana Security Series',
    description: 'Follow account funding, ownership, cached state and token balances through a Solana instruction.',
    url: '/solana-security',
  },
}

function extractSeriesNumber(slug: string): number {
  const match = slug.match(/solana-security-series-(\d+)/i)
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER
}

export default function SolanaSecuritySeriesPage() {
  const solanaPosts = getAllPosts().filter((post) => post.slug.startsWith('solana-security-series'))

  const chapters: SeriesChapter[] = solanaPosts
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      readTime: post.readTime,
      partNumber: extractSeriesNumber(post.slug),
    }))
    .sort((a, b) => a.partNumber - b.partNumber)

  const focusAreas = [
    {
      title: 'Account ownership and funding',
      description: 'Which program owns the account, who pays the rent shortfall, and which signer can spend the tokens.',
    },
    {
      title: 'Account layout + initialization',
      description: 'SPL vs Token2022 data layout, extension semantics, and init invariants.',
    },
    {
      title: 'Reading the transaction log',
      description: 'Use a return value in the log to check how much storage the token program requested.',
    },
  ]

  return (
    <SeriesPageLayout
      badgeIcon={<Shield className="w-4 h-4" />}
      badgeLabel="Solana security series"
      title="Solana Security Series"
      seriesPath="/solana-security"
      subtitle="A reviewer-focused walkthrough of real Solana security patterns, from account creation pitfalls to Token2022 extension semantics."
      heroGradient=""
      chapters={chapters}
      chaptersHeading="Read the series like a playbook"
      emptyText="The Solana Security chapters will appear here as soon as they are published."
      bottomSection={
        <>
          {/* Focus areas */}
          <div className="mb-12 space-y-6">
            <div>
              <div className="eyebrow">Series focus</div>
              <h2 className="display-balance mt-5 text-4xl font-extrabold text-[var(--color-ink)] sm:text-5xl">A playbook for real program behavior.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {focusAreas.map((area) => (
                <div key={area.title} className="surface-card min-h-[14rem] p-6">
                  <h3 className="text-lg font-extrabold tracking-[-0.03em] text-[var(--color-ink)]">{area.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{area.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">Keep exploring</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-ink)]">More security research across chains</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                Browse incident reviews, protocol internals, cryptography, and DeFi math in the full archive.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[var(--color-ink)] px-4 py-3 text-sm font-bold text-[var(--color-canvas)]"
            >
              Browse all posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      }
    />
  )
}
