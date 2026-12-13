import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getAllPosts, getPostBySlug, getRelatedPosts, getSeriesNav } from '@/lib/blog'
import { formatDate } from '@/lib/utils'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import PageShell from '@/components/PageShell'
import ContactSection from '@/components/ContactSection'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import ReadingProgress from '@/components/ReadingProgress'
import SeriesNavigation from '@/components/SeriesNavigation'
import ShareButton from '@/components/ShareButton'
import TableOfContents from '@/components/TableOfContents'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return { title: 'Research not found', robots: { index: false, follow: false } }
  }

  const url = `/blog/${post.slug}`
  const imageUrl = post.image || '/og-image.png'

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [{ url: imageUrl, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
      site: '@taichiaudit',
      creator: '@taichiaudit',
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const relatedPosts = getRelatedPosts(post, 3)
  const seriesNav = getSeriesNav(post)
  const articleUrl = `${SITE_URL}/blog/${post.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: articleUrl,
    image: `${SITE_URL}${post.image || '/og-image.png'}`,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    articleSection: post.category,
    keywords: post.tags.join(', '),
  }

  return (
    <PageShell>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <header className="border-b border-[var(--color-line)] bg-[var(--color-surface)] py-10 sm:py-14">
        <div className="taichi-sheet">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[var(--color-faint)]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Research
            </Link>
            <span aria-hidden="true">/</span>
            {seriesNav ? (
              <>
                <Link
                  href={seriesNav.seriesHubUrl}
                  className="text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
                >
                  {seriesNav.seriesName}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--color-accent)]">
                  Part {seriesNav.currentPart} of {seriesNav.totalParts}
                </span>
              </>
            ) : (
              <span className="text-[var(--color-accent)]">{post.category}</span>
            )}
          </div>

          <h1 className="mt-5 max-w-4xl text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--color-ink)]">
            {post.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-line)] pt-4 font-mono text-xs text-[var(--color-muted)]">
            <span>Author: {post.author}</span>
            <time dateTime={post.date}>Published {formatDate(post.date)}</time>
            {post.updated ? <time dateTime={post.updated}>Revised {formatDate(post.updated)}</time> : null}
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      <div className="taichi-sheet py-10 sm:py-14">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_16.5rem] xl:items-start xl:gap-10">
          <article data-article-body className="min-w-0">
            <div className="border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:p-9 lg:p-11">
              <MarkdownRenderer content={post.content} />
            </div>

            {seriesNav ? <SeriesNavigation nav={seriesNav} /> : null}

            <div className="mt-6 flex flex-col gap-4 border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-mono text-[0.68rem] uppercase tracking-wider text-[var(--color-faint)]">
                  Peer Reference
                </div>
                <p className="mt-1 text-sm font-bold text-[var(--color-ink)]">
                  Share this technical walkthrough with another engineer or auditor.
                </p>
              </div>
              <ShareButton title={post.title} slug={post.slug} />
            </div>
          </article>

          <aside className="xl:sticky xl:top-24">
            <TableOfContents markdown={post.content} />
            {post.tags.length > 0 ? (
              <div className="hidden border border-[var(--color-line)] bg-[var(--color-surface)] p-4 xl:block">
                <div className="border-b border-[var(--color-line)] pb-2 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                  Tags
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="badge-neutral">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </div>

      {relatedPosts.length > 0 ? (
        <section className="studio-section alt-surface">
          <div className="taichi-sheet">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <div className="kicker">Continue Reading</div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">Related monographs</h2>
              </div>
              <Link href="/blog" className="inline-action">
                All research <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="architectural-grid-3">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="grid-cell group no-underline hover:bg-[var(--color-canvas)]"
                >
                  <div>
                    <span className="cell-index">{related.category}</span>
                    <h3 className="group-hover:text-[var(--color-accent)]">{related.title}</h3>
                    <p className="line-clamp-3">{related.excerpt}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                    Read article <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactSection />
    </PageShell>
  )
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}
