import type { Metadata } from 'next'
import { BookOpen, Calculator, GitBranch } from 'lucide-react'
import { getAllPosts } from '@/lib/blog'
import SeriesPageLayout, { type SeriesChapter } from '@/components/SeriesPageLayout'

export const metadata: Metadata = {
  title: 'Morpho Internals Series',
  description: 'A five-part source-level walkthrough of Morpho Blue markets, rate models, oracles, MetaMorpho vaults, and integration security.',
  alternates: { canonical: '/morpho' },
  openGraph: {
    title: 'Morpho Internals Series',
    description: 'Understand Morpho from core market flows to integration risk.',
    url: '/morpho',
  },
}

function extractPartNumber(title: string): number {
  const match = title.match(/Part\s*(\d+)/i)
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER
}

export default function MorphoPage() {
  const morphoPosts = getAllPosts().filter((post) => post.slug.startsWith('morpho-internals'))

  const chapters: SeriesChapter[] = morphoPosts
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      readTime: post.readTime,
      partNumber: extractPartNumber(post.title),
    }))
    .sort((a, b) => a.partNumber - b.partNumber)

  const focusAreas = [
    {
      icon: GitBranch,
      title: 'Follow state transitions',
      description: 'Trace how supply, borrow, liquidation, and vault allocation change the protocol state.',
    },
    {
      icon: Calculator,
      title: 'Rebuild the math',
      description: 'Derive rate curves, oracle scaling, share accounting, and the invariants integrations depend on.',
    },
  ]

  return (
    <SeriesPageLayout
      badgeIcon={<BookOpen className="w-4 h-4" />}
      badgeLabel="Source code walkthrough"
      title="Morpho Internals Series"
      seriesPath="/morpho"
      subtitle="A source-level path through Morpho Blue: market actions, rate models, oracle scaling, MetaMorpho vaults, and the integration assumptions that carry security risk."
      heroGradient=""
      chapters={chapters}
      chaptersHeading="Read the series like a book"
      emptyText="The Morpho Internals chapters will appear here as soon as they are published."
      bottomSection={
        <div>
          <div className="eyebrow">What you will practice</div>
          <h2 className="display-balance mt-5 max-w-3xl text-4xl font-extrabold text-[var(--color-ink)] sm:text-5xl">Read the protocol like a reviewer.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {focusAreas.map((area) => (
              <div key={area.title} className="surface-card min-h-[15rem] p-7">
                <area.icon className="h-5 w-5 text-[var(--color-accent)]" />
                <h3 className="mt-12 text-xl font-extrabold tracking-[-0.035em] text-[var(--color-ink)]">{area.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      }
    />
  )
}
