import PageShell from '@/components/PageShell'
import BlogClientComponent from '@/components/BlogClientComponent'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site'

const title = 'Research'
const description =
  'Source-level security research on protocol internals, incident accounting, Solana account behavior, cryptography, and DeFi math.'

export const metadata = pageMetadata(title, description, '/blog')

export default async function BlogPage() {
  const allPosts = getAllPosts()
  const categories = ['All', ...getAllCategories()]

  // Keep long-form Markdown on the server. The index only needs card metadata.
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <header className="audit-width page-title">
        <h1>Research <em>notes.</em></h1>
        <p>Read how vaults account for deposits, how Solana programs update accounts and how a protocol’s published rules compare with its code.</p>
      </header>
      <BlogClientComponent allPosts={postSummaries} categories={categories} />
    </PageShell>
  )
}
