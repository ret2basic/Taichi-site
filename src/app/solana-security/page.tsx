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
      badgeLabel="4-Part Runtime Playbook"
      title="Solana & Token-2022 Security Series"
      seriesPath="/solana-security"
      subtitle="A reviewer-focused playbook covering Solana system-account initialization, Anchor constraint boundaries, cached Account<T> deserialization across CPIs, and Token-2022 extension accounting."
      chapters={chapters}
      chaptersHeading="Read the playbook in sequence."
      emptyText="The Solana Security chapters will appear here as soon as they are published."
      focusAreas={[
        {
          title: 'Account ownership & lamport funding',
          description:
            'Verify which program owns an account at each instruction boundary, pre-funded rent pitfalls, and signer authority checks.',
        },
        {
          title: 'Stale CPI state & reload() boundaries',
          description:
            'Distinguish deserialized Rust structs in memory from underlying AccountInfo buffers mutated by cross-program invocations.',
        },
        {
          title: 'SPL vs Token-2022 layout & fees',
          description:
            'Reconcile mint transfer-fee extensions and variable account sizes against what vault handlers credit to depositors.',
        },
      ]}
    />
  )
}
