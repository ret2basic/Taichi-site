import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock, UserRound } from 'lucide-react'
import { getAllPosts, getPostBySlug, getRelatedPosts, getSeriesNav } from '@/lib/blog'
import { formatDate } from '@/lib/utils'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import Footer from '@/components/Footer'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import Navigation from '@/components/Navigation'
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
  const imageUrl = post.image || '/og-image.jpg'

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
      site: '@TaichiAudit',
      creator: '@TaichiAudit',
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
    image: `${SITE_URL}${post.image || '/og-image.jpg'}`,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    articleSection: post.category,
    keywords: post.tags.join(', '),
  }

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <ReadingProgress />
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <main id="main-content">
        <header className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.11em] text-[var(--color-faint)]">
              <Link href="/blog" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--color-ink)]">
                <ArrowLeft className="h-3.5 w-3.5" /> Research
              </Link>
              <span aria-hidden="true">/</span>
              {seriesNav ? (
                <>
                  <Link href={seriesNav.seriesHubUrl} className="transition-colors hover:text-[var(--color-ink)]">{seriesNav.seriesName}</Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-[var(--color-accent)]">Part {seriesNav.currentPart} of {seriesNav.totalParts}</span>
                </>
              ) : (
                <span className="text-[var(--color-accent)]">{post.category}</span>
              )}
            </div>

            <h1 className="display-balance mt-7 text-[clamp(2.7rem,7vw,5.6rem)] font-extrabold leading-[0.98] text-[var(--color-ink)]">
              {post.title}
            </h1>
            <p className="copy-balance mt-7 max-w-3xl text-lg leading-8 text-[var(--color-muted)] sm:text-xl">
              {post.excerpt}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-muted)]">
              <span className="inline-flex items-center gap-2"><UserRound className="h-3.5 w-3.5 text-[var(--color-accent)]" />{post.author}</span>
              <time dateTime={post.date} className="inline-flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-[var(--color-accent)]" />Published {formatDate(post.date)}</time>
              {post.updated && <time dateTime={post.updated}>Revised {formatDate(post.updated)}</time>}
              <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-[var(--color-accent)]" />{post.readTime}</span>
            </div>
          </div>
        </header>

        {post.image ? (
          <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
            <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] sm:aspect-[16/7]">
              <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-contain p-4 sm:p-8" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
            </div>
          </div>
        ) : null}

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_17rem] xl:items-start xl:gap-12">
            <article data-article-body className="min-w-0">
              <div className="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-elevated)] p-5 sm:p-9 lg:p-12">
                <MarkdownRenderer content={post.content} />
              </div>

              {seriesNav ? <SeriesNavigation nav={seriesNav} /> : null}

              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[var(--color-faint)]">Worth sharing?</p>
                  <p className="mt-1 text-sm font-bold text-[var(--color-ink)]">Send this analysis to another reviewer.</p>
                </div>
                <ShareButton title={post.title} slug={post.slug} />
              </div>
            </article>

            <aside className="xl:sticky xl:top-24">
              <TableOfContents markdown={post.content} />
              {post.tags.length > 0 ? (
                <div className="hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4 xl:block">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[var(--color-faint)]">Topics</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-[var(--color-line)] px-2.5 py-1 text-[0.68rem] font-semibold text-[var(--color-muted)]">{tag}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </aside>
          </div>
        </div>

        {relatedPosts.length > 0 ? (
          <section className="border-t border-[var(--color-line)] bg-[var(--color-surface)] py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="eyebrow">Continue reading</div>
                  <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-[var(--color-ink)] sm:text-4xl">Related research</h2>
                </div>
                <Link href="/blog" className="text-link hidden sm:inline-flex">All research <ArrowRight className="h-4 w-4" /></Link>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {relatedPosts.map((related) => (
                  <Link key={related.slug} href={`/blog/${related.slug}`} className="group flex min-h-[18rem] flex-col justify-between border border-[var(--color-line)] bg-[var(--color-canvas)] p-6 transition-colors hover:bg-[var(--color-elevated)]">
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--color-accent)]">{related.category}</p>
                      <h3 className="mt-4 text-xl font-extrabold leading-tight tracking-[-0.035em] text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">{related.title}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--color-muted)]">{related.excerpt}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[var(--color-ink)]">Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer />
    </div>
  )
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}
