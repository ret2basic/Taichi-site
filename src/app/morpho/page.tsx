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
      badgeLabel="5-Part Series · DeFi Lending"
      title="Morpho Blue & MetaMorpho Internals"
      seriesPath="/morpho"
      subtitle="Market share accounting, AdaptiveCurveIRM math, 10^36 oracle scaling, MetaMorpho queues, and integration risks."
      chapters={chapters}
      emptyText="Chapters will appear here once published."
    />
  )
}
