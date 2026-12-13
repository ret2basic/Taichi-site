import { getAllPosts } from '@/lib/blog'
import { pageMetadata } from '@/lib/site'
import SeriesPageLayout, { type SeriesChapter } from '@/components/SeriesPageLayout'

export const metadata = pageMetadata(
  'Morpho Internals Series',
  'A five-part source-level walkthrough of Morpho Blue markets, rate models, oracles, MetaMorpho vaults, and integration security.',
  '/morpho',
)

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

  return (
    <SeriesPageLayout
      badgeLabel="5-Part Source Monograph"
      title="Morpho Blue & MetaMorpho Internals"
      seriesPath="/morpho"
      subtitle="A source-level path through Morpho Blue: market share accounting, AdaptiveCurveIRM calculus, 10^36 oracle scaling, MetaMorpho queues, and integration security risks."
      chapters={chapters}
      chaptersHeading="Read the monograph in sequence."
      emptyText="The Morpho Internals chapters will appear here as soon as they are published."
      focusAreas={[
        {
          title: 'Trace exact state transitions',
          description:
            'Follow how supply, borrow, liquidation, and MetaMorpho market reallocation mutate storage variables and liquidity availability.',
        },
        {
          title: 'Verify fixed-point math & scaling',
          description:
            'Derive WAD/RAY rate curves, 10^36 oracle price conversions across mismatched token decimals, and rounding direction invariants.',
        },
      ]}
    />
  )
}
