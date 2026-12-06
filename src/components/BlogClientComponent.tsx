'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

type PostSummary = Omit<BlogPost, 'content'>

const series = [
  { title: 'Morpho internals', href: '/morpho', prefix: 'morpho-internals', image: '/images/blog/Morpho.jpg', description: 'Lending markets, interest rates, oracles and vault allocation.' },
  { title: 'Solana security', href: '/solana-security', prefix: 'solana-security-series', image: '/images/blog/Solana.jpg', description: 'Accounts, program calls and token behavior through the runtime.' },
]

export default function BlogClientComponent({ allPosts, categories }: { allPosts: PostSummary[], categories: string[] }) {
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
  const results = allPosts.filter(post =>
    (category === 'All' || category === post.category) &&
    [post.title, post.excerpt, post.author, post.category, ...post.tags].join(' ').toLowerCase().includes(term)
  )

  return (
    <>
      <section className="audit-width content-section">
        <div><h2>Research series</h2></div>
        <div className="series-pair">
          {series.map(item => (
            <Link href={item.href} key={item.href}>
              <Image src={item.image} width={420} height={190} sizes="(max-width: 760px) 85vw, 320px" alt="" />
              <span>{allPosts.filter(p => p.slug.startsWith(item.prefix)).length} articles</span>
              <h3>{item.title}</h3><p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section id="all-research" className="audit-width content-section">
        <div><h2>Articles</h2><a href="/feed.xml" className="audit-link">Subscribe via RSS ↗</a></div>
        <div>
          <div className="research-filters">
            <label>Search<input id="research-search" type="search" value={query} aria-controls="research-results"
              placeholder="Title, author or topic" onChange={e => setQuery(e.target.value)} /></label>
            <label>Topic<select value={category} aria-controls="research-results" onChange={e => setCategory(e.target.value)}>
              {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All topics' : c} ({c === 'All' ? allPosts.length : allPosts.filter(p => p.category === c).length})</option>)}
            </select></label>
          </div>
          <div className="research-status"><p role="status">{results.length} {results.length === 1 ? 'article' : 'articles'}</p>
            {category !== 'All' || query ? <button type="button" className="audit-link" onClick={() => { setQuery(''); setCategory('All') }}>Clear filters</button> : null}
          </div>
          <ul id="research-results" className="article-index">
            {results.map(post => <li key={post.slug}><Link href={'/blog/' + post.slug}>
              <span>{post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <h3>{post.title}</h3><p>{post.excerpt}</p>
            </Link></li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
