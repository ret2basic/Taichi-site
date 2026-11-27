'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Rss,
  Search,
  X,
} from 'lucide-react'
import type { BlogPost } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

type BlogPostSummary = Omit<BlogPost, 'content'>

interface BlogClientComponentProps {
  allPosts: BlogPostSummary[]
  categories: string[]
}

interface SeriesIndex {
  title: string
  label: string
  description: string
  href: string
  count: number
}

export default function BlogClientComponent({ allPosts, categories }: BlogClientComponentProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [urlStateReady, setUrlStateReady] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requestedCategory = params.get('category')
    const requestedQuery = params.get('q')

    if (requestedCategory && categories.includes(requestedCategory)) {
      setSelectedCategory(requestedCategory)
    }
    if (requestedQuery) setQuery(requestedQuery)
    setUrlStateReady(true)
  }, [categories])

  useEffect(() => {
    if (!urlStateReady) return

    const url = new URL(window.location.href)
    if (selectedCategory === 'All') url.searchParams.delete('category')
    else url.searchParams.set('category', selectedCategory)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  }, [query, selectedCategory, urlStateReady])

  const latestPost = allPosts[0]
  const normalizedQuery = query.trim().toLocaleLowerCase()

  const categoryCounts = useMemo(() => {
    return allPosts.reduce<Record<string, number>>(
      (counts, post) => {
        counts.All += 1
        counts[post.category] = (counts[post.category] ?? 0) + 1
        return counts
      },
      { All: 0 },
    )
  }, [allPosts])

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
      if (!matchesCategory || !normalizedQuery) return matchesCategory

      const searchableText = [
        post.title,
        post.excerpt,
        post.author,
        post.category,
        ...post.tags,
      ]
        .join(' ')
        .toLocaleLowerCase()

      return searchableText.includes(normalizedQuery)
    })
  }, [allPosts, normalizedQuery, selectedCategory])

  const seriesIndexes: SeriesIndex[] = [
    {
      title: 'Morpho Internals',
      label: 'EVM / DeFi',
      description: 'Markets, rate models, oracles, vaults, and integration risk.',
      href: '/morpho',
      count: allPosts.filter((post) => post.slug.startsWith('morpho-internals')).length,
    },
    {
      title: 'Solana Security',
      label: 'Solana / Anchor',
      description: 'Account funding, initialization, state after CPI, and token extensions.',
      href: '/solana-security',
      count: allPosts.filter((post) => post.slug.startsWith('solana-security-series')).length,
    },
  ]

  const hasActiveFilters = selectedCategory !== 'All' || query.length > 0

  const clearFilters = () => {
    setSelectedCategory('All')
    setQuery('')
  }

  return (
    <>
      {latestPost ? (
        <section aria-labelledby="latest-research" className="py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Latest field note</p>
                <h2 id="latest-research" className="display-balance mt-3 text-2xl font-extrabold text-[var(--color-ink)] sm:text-3xl">
                  Start with what we are reading now.
                </h2>
              </div>
              <Link href="#all-research" className="text-link hidden sm:inline-flex">
                Browse the index <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.65fr)]">
              <Link
                href={`/blog/${latestPost.slug}`}
                className="group overflow-hidden rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-line-strong)]"
              >
                <article className="grid h-full sm:grid-cols-[minmax(12rem,0.78fr)_minmax(0,1.22fr)]">
                  <div className="relative min-h-[13rem] overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-panel)] sm:min-h-full sm:border-b-0 sm:border-r">
                    {latestPost.image ? (
                      <Image
                        src={latestPost.image}
                        alt=""
                        fill
                        priority
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 40vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div className="micro-grid absolute inset-0 text-white/30" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-white backdrop-blur-md">
                      New research
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col p-5 sm:p-6 lg:p-7">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[var(--color-faint)]">
                      <span className="text-[var(--color-accent)]">{latestPost.category}</span>
                      <time dateTime={latestPost.date}>{formatDate(latestPost.date)}</time>
                      <span>{latestPost.readTime}</span>
                    </div>
                    <h3 className="display-balance mt-5 text-[clamp(1.65rem,3vw,2.65rem)] font-extrabold leading-[1.04] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                      {latestPost.title}
                    </h3>
                    <p className="copy-balance mt-4 line-clamp-3 text-sm leading-6 text-[var(--color-muted)] sm:text-base sm:leading-7">
                      {latestPost.excerpt}
                    </p>
                    <div className="mt-7 flex items-center justify-between border-t border-[var(--color-line)] pt-4">
                      <span className="text-sm font-bold text-[var(--color-ink)]">Read the analysis</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--color-accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </article>
              </Link>

              <div aria-label="Research series" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {seriesIndexes.map((series, index) => (
                  <Link
                    key={series.href}
                    href={series.href}
                    className="group flex min-h-[10rem] flex-col justify-between rounded-[1.25rem] border border-[var(--color-line)] bg-[var(--color-elevated)] p-5 transition-colors hover:border-[var(--color-line-strong)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[var(--color-faint)]">
                        <span>{series.label}</span>
                        <span>0{index + 1} / {series.count} parts</span>
                      </div>
                      <h3 className="mt-3 text-xl font-extrabold tracking-[-0.035em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                        {series.title}
                      </h3>
                      <p className="mt-2 text-sm leading-5 text-[var(--color-muted)]">{series.description}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[var(--color-ink)]">
                      Open series index
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section id="all-research" aria-labelledby="all-research-heading" className="scroll-mt-24 border-t border-[var(--color-line)] bg-[var(--color-surface)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Research index</p>
              <h2 id="all-research-heading" className="display-balance mt-4 text-4xl font-extrabold leading-none text-[var(--color-ink)] sm:text-5xl">
                All articles
              </h2>
            </div>
            <a
              href="/feed.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--color-line-strong)] px-4 py-2.5 text-xs font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
            >
              <Rss className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              Subscribe to RSS
            </a>
          </div>

          <div className="mt-8 border-y border-[var(--color-line)] py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-faint)]" aria-hidden="true" />
                <label htmlFor="research-search" className="sr-only">Search research</label>
                <input
                  id="research-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search titles, topics, or tags"
                  autoComplete="off"
                  className="h-12 w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] pl-10 pr-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-faint)] focus:border-[var(--color-line-strong)] focus-visible:border-[var(--color-accent)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
                  aria-controls="research-results"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--color-muted)] transition-colors hover:bg-[var(--color-elevated)] hover:text-[var(--color-ink)]"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0 lg:justify-end" role="group" aria-label="Filter by topic">
                {categories.map((category) => {
                  const isSelected = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isSelected}
                      aria-controls="research-results"
                      className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                        isSelected
                          ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-canvas)]'
                          : 'border-[var(--color-line)] bg-[var(--color-canvas)] text-[var(--color-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {category}
                      <span className={`ml-1.5 font-mono text-[0.68rem] ${isSelected ? 'opacity-65' : 'text-[var(--color-faint)]'}`}>
                        {categoryCounts[category] ?? 0}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mb-5 mt-5 flex min-h-8 items-center justify-between gap-4">
            <p className="text-sm text-[var(--color-muted)]" aria-live="polite" aria-atomic="true">
              <span className="font-bold text-[var(--color-ink)]">{filteredPosts.length}</span>{' '}
              {filteredPosts.length === 1 ? 'article' : 'articles'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {normalizedQuery ? ` matching “${query.trim()}”` : ''}
            </p>
            {hasActiveFilters ? (
              <button type="button" onClick={clearFilters} className="shrink-0 text-xs font-bold text-[var(--color-accent)] hover:underline">
                Clear filters
              </button>
            ) : null}
          </div>

          <div id="research-results">
            {filteredPosts.length === 0 ? (
              <div className="rounded-[1.25rem] border border-dashed border-[var(--color-line-strong)] bg-[var(--color-canvas)] px-6 py-14 text-center">
                <p className="text-lg font-extrabold text-[var(--color-ink)]">No research matches those filters.</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">Try a broader topic, tag, or title.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[var(--color-ink)] px-4 py-2.5 text-xs font-bold text-[var(--color-canvas)]"
                >
                  Reset the index
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredPosts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="group h-full">
                    <article className="flex h-full min-h-[18rem] flex-col rounded-[1.25rem] border border-[var(--color-line)] bg-[var(--color-canvas)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-[var(--color-faint)]">
                        <span className="text-[var(--color-accent)]">{post.category}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <time dateTime={post.date}>{formatDate(post.date)}</time>
                        </span>
                      </div>

                      <h3 className="display-balance mt-5 text-xl font-extrabold leading-[1.15] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-2xl">
                        {post.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--color-muted)]">{post.excerpt}</p>

                      <div className="mt-auto flex items-end justify-between gap-4 border-t border-[var(--color-line)] pt-5">
                        <div className="flex min-w-0 flex-wrap gap-1.5">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="max-w-[11rem] truncate rounded-md bg-[var(--color-elevated)] px-2 py-1 font-mono text-[0.68rem] text-[var(--color-muted)]">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[var(--color-ink)]">
                          <Clock className="h-3.5 w-3.5 text-[var(--color-faint)]" aria-hidden="true" />
                          {post.readTime}
                          <ArrowUpRight className="ml-1 h-3.5 w-3.5 text-[var(--color-accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
