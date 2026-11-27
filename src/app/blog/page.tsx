import type { Metadata } from 'next'
import { Rss } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import BlogClientComponent from '@/components/BlogClientComponent'
import { getAllCategories, getAllPosts } from '@/lib/blog'
import { SITE_NAME, SITE_URL } from '@/lib/site'

const title = 'Research'
const description =
  'Source-level security research on protocol internals, incident accounting, Solana account behavior, cryptography, and DeFi math.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/blog',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    title: 'Security Research — Taichi Audit Group',
    description,
    url: '/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Security Research — Taichi Audit Group',
    description,
  },
}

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
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <main id="main-content">
        <header className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-11 pt-32 sm:pb-14 sm:pt-36">
          <div className="site-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.55fr)]">
              <div>
                <div className="eyebrow">Open research</div>
                <h1 className="display-balance mt-5 max-w-5xl text-[clamp(2.9rem,7vw,5.8rem)] font-extrabold leading-[0.94] text-[var(--color-ink)]">
                  Notes from the <span className="text-[var(--color-accent)]">review desk.</span>
                </h1>
              </div>

              <div className="border-t border-[var(--color-line)] pt-5 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-7 lg:pt-0">
                <p className="copy-balance text-base leading-7 text-[var(--color-muted)]">
                  Follow the money through DeFi protocols, the state through Solana programs, and the checks that make a cryptographic key usable.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">
                    {allPosts.length} articles / {Math.max(categories.length - 1, 0)} topics
                  </span>
                  <a
                    href="/feed.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <Rss className="h-3.5 w-3.5" aria-hidden="true" />
                    Follow via RSS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

        <BlogClientComponent allPosts={postSummaries} categories={categories} />
      </main>

      <Footer />
    </div>
  )
}
