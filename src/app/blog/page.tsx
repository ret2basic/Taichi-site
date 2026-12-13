import PageShell, { PageIntro } from '@/components/PageShell'
import BlogClientComponent from '@/components/BlogClientComponent'
import ContactSection from '@/components/ContactSection'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site'

const title = 'Security Research'
const description =
  'Source-level protocol walkthroughs, incident accounting postmortems, Solana runtime semantics, cryptography, and DeFi mathematics.'

export const metadata = pageMetadata(title, description, '/blog')

export default async function BlogPage() {
  const allPosts = getAllPosts()
  const categories = ['All', ...getAllCategories()]

  const postSummaries = allPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    date: post.date,
    updated: post.updated,
    readTime: post.readTime,
    category: post.category,
    tags: post.tags,
    featured: post.featured,
    image: post.image,
  }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Taichi Security Research',
    description,
    url: `${SITE_URL}/blog`,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    blogPost: postSummaries.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
      author: { '@type': 'Person', name: post.author },
    })),
  }

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PageIntro kicker="Monographs & Postmortems" title="Source-level security research.">
        We publish complete code walkthroughs, mathematical derivations, and exploit reconciliations — tracing how
        vaults account for custody, how Solana programs cache state across CPIs, and where published rules diverge from
        bytecode.
      </PageIntro>
      <BlogClientComponent allPosts={postSummaries} categories={categories} />
      <ContactSection />
    </PageShell>
  )
}
