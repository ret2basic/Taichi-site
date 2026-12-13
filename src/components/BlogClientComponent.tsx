'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Rss } from 'lucide-react'
import type { BlogPost } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

type PostSummary = Omit<BlogPost, 'content'>

const series = [
  {
    code: 'SERIES 01 · DEFI LENDING',
    title: 'Morpho Blue & MetaMorpho Internals',
    href: '/morpho',
    prefix: 'morpho-internals',
    description:
      'A five-part source walkthrough covering share accounting, AdaptiveCurveIRM math, 10^36 oracle scaling, withdrawal queues, and integrator pitfalls.',
  },
  {
    code: 'SERIES 02 · SOLANA RUNTIME',
    title: 'Solana & Token-2022 Security Playbook',
    href: '/solana-security',
    prefix: 'solana-security-series',
    description:
      'A four-part reviewer guide to system account creation, Anchor init constraints, stale Account<T> caches across CPIs, and Token-2022 transfer fees.',
  },
]

export default function BlogClientComponent({
  allPosts,
  categories,
}: {
  allPosts: PostSummary[]
  categories: string[]
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const topic = params.get('category')
    setCategory(topic && categories.includes(topic) ? topic : 'All')
    setQuery(params.get('q') || '')
    setReady(true)
  }, [categories])

  useEffect(() => {
    if (!ready) return
    const url = new URL(window.location.href)
    if (category === 'All') url.searchParams.delete('category')
    else url.searchParams.set('category', category)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    window.history.replaceState(window.history.state, '', url)
  }, [category, query, ready])

  const term = query.trim().toLowerCase()
  const results = allPosts.filter(
    (post) =>
      (category === 'All' || category === post.category) &&
      [post.title, post.excerpt, post.author, post.category, ...post.tags].join(' ').toLowerCase().includes(term),
  )

  return (
    <>
      <section className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Multi-Part Monographs</div>
            <h2>Structured series.</h2>
            <p>Sequential source-code playbooks written and peer-reviewed by our core audit team.</p>
          </div>

          <div className="architectural-grid-2">
            {series.map((item) => {
              const count = allPosts.filter((p) => p.slug.startsWith(item.prefix)).length
              return (
                <Link
                  href={item.href}
                  key={item.href}
                  className="grid-cell group no-underline transition-colors hover:bg-[var(--color-canvas)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="cell-index">{item.code}</span>
                      <span className="badge-jade">{count} Parts</span>
                    </div>
                    <h3 className="group-hover:text-[var(--color-accent)]">{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-accent)]">
                    Open series index <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section id="all-research" className="studio-section alt-surface">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Archive</div>
            <h2>All research articles.</h2>
            <p>Filter by protocol domain or search across titles, topics, and authors.</p>
            <a href="/feed.xml" className="inline-action">
              <Rss size={13} aria-hidden="true" /> Subscribe via RSS
            </a>
          </div>

          <div>
            <div className="grid gap-3 border border-[var(--color-line)] bg-[var(--color-surface)] p-4 sm:grid-cols-[1.5fr_1fr]">
              <label className="block">
                <span className="block font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                  Search archive
                </span>
                <input
                  id="research-search"
                  type="search"
                  value={query}
                  aria-controls="research-results"
                  placeholder="Title, protocol, author or tag"
                  onChange={(e) => setQuery(e.target.value)}
                  className="mt-1.5 block min-h-[2.55rem] w-full rounded-[2px] border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-1.5 text-sm text-[var(--color-ink)]"
                />
              </label>

              <label className="block">
                <span className="block font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
                  Domain
                </span>
                <select
                  value={category}
                  aria-controls="research-results"
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 block min-h-[2.55rem] w-full rounded-[2px] border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-1.5 text-sm text-[var(--color-ink)]"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All domains' : c} (
                      {c === 'All' ? allPosts.length : allPosts.filter((p) => p.category === c).length})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex min-h-[2.6rem] items-center justify-between px-1 font-mono text-xs text-[var(--color-muted)]">
              <p role="status">
                {results.length} {results.length === 1 ? 'article' : 'articles'}
              </p>
              {category !== 'All' || query ? (
                <button
                  type="button"
                  className="inline-action text-xs"
                  onClick={() => {
                    setQuery('')
                    setCategory('All')
                  }}
                >
                  Clear filters
                </button>
              ) : null}
            </div>

            <ul
              id="research-results"
              className="m-0 list-none border border-[var(--color-line)] bg-[var(--color-surface)] p-0"
            >
              {results.map((post, idx) => (
                <li
                  key={post.slug}
                  className={idx > 0 ? 'border-t border-[var(--color-line)]' : undefined}
                >
                  <Link
                    href={'/blog/' + post.slug}
                    className="group block p-5 no-underline transition-colors hover:bg-[var(--color-canvas)] sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--color-faint)]">
                      <span className="badge-neutral !text-[var(--color-accent)]">{post.category}</span>
                      <span>
                        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--color-ink)] group-hover:text-[var(--color-accent)] sm:text-xl">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{post.excerpt}</p>
                    <div className="mt-3 font-mono text-xs text-[var(--color-faint)]">By {post.author}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
