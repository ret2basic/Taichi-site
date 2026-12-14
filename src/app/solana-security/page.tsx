import { getAllPosts } from '@/lib/blog'
import { pageMetadata } from '@/lib/site'
import SeriesPageLayout, { type SeriesChapter } from '@/components/SeriesPageLayout'

export const metadata = pageMetadata(
  'Solana Security Series',
  'Reviewer-focused research on Solana account creation, Anchor initialization, CPI state caching, and Token-2022 extension semantics.',
  '/solana-security',
)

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

  return (
    <SeriesPageLayout
      badgeLabel="4-Part Series · Solana / Anchor"
      title="Solana & Token-2022 Security Series"
      seriesPath="/solana-security"
      subtitle="System-account creation, Anchor initialization constraints, cached Account<T> deserialization across CPIs, and Token-2022 transfer-fee extensions."
      chapters={chapters}
      emptyText="Chapters will appear here once published."
    />
  )
}
