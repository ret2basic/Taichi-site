import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock, Rss, Sparkles } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { formatDate } from '@/lib/utils'
import { SITE_NAME, SITE_URL } from '@/lib/site'

export interface SeriesChapter {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  partNumber: number
}

export interface UpcomingSeries {
  title: string
  status: string
  description: string
}

export interface SeriesPageProps {
  badgeIcon: React.ReactNode
  badgeLabel: string
  title: string
  seriesPath: string
  subtitle: string
  heroGradient: string
  chapters: SeriesChapter[]
  chaptersHeading: string
  emptyText: string
  bottomSection?: React.ReactNode
}

function readingMinutes(value: string): number {
  const hours = value.match(/(\d+(?:\.\d+)?)\s*hours?/i)
  const minutes = value.match(/(\d+)\s*min/i)
  return Math.round((hours ? Number(hours[1]) * 60 : 0) + (minutes ? Number(minutes[1]) : 0))
}

export default function SeriesPageLayout({
  badgeIcon,
  badgeLabel,
  title,
  seriesPath,
  subtitle,
  chapters,
  chaptersHeading,
  emptyText,
  bottomSection,
}: SeriesPageProps) {
  const latest = chapters.reduce<string | null>((current, chapter) => {
    if (!current) return chapter.date
    return new Date(chapter.date) > new Date(current) ? chapter.date : current
  }, null)
  const totalMinutes = chapters.reduce((sum, chapter) => sum + readingMinutes(chapter.readTime), 0)
  const startHref = chapters[0] ? `/blog/${chapters[0].slug}` : '/blog'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description: subtitle,
    url: `${SITE_URL}${seriesPath}`,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: chapters.length,
      itemListElement: chapters.map((chapter, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: chapter.title,
        url: `${SITE_URL}/blog/${chapter.slug}`,
      })),
    },
  }

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <main id="main-content">
        <section className="hero-glow relative overflow-hidden border-b border-[var(--color-line)] pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div className="site-grid absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]">
              <ArrowLeft className="h-3.5 w-3.5" /> Research archive
            </Link>

            <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1fr_22rem] lg:gap-20">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {badgeIcon}
                  {badgeLabel}
                </div>
                <h1 className="display-balance mt-6 max-w-5xl text-[clamp(3.2rem,8vw,7rem)] font-extrabold leading-[0.94] text-[var(--color-ink)]">
                  {title}
                </h1>
                <p className="copy-balance mt-7 max-w-3xl text-lg leading-8 text-[var(--color-muted)] sm:text-xl">
                  {subtitle}
                </p>
              </div>

              <div className="ink-card rounded-[1.5rem] border border-white/10 p-6">
                <div className="grid grid-cols-3 gap-3 border-b border-white/10 pb-5">
                  <div>
                    <p className="text-2xl font-extrabold tracking-[-0.04em] text-white">{chapters.length}</p>
                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/60">Parts</p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-2xl font-extrabold tracking-[-0.04em] text-white">{totalMinutes}</p>
                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/60">Minutes</p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-2xl font-extrabold tracking-[-0.04em] text-white">{latest ? new Date(latest).getUTCFullYear() : '—'}</p>
                    <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/60">Updated</p>
                  </div>
                </div>
                <Link href={startHref} className="group mt-5 flex items-center justify-between rounded-xl bg-[var(--color-accent)] px-4 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)]">
                  Start with Part 1
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="/feed.xml" className="mt-3 flex items-center justify-center gap-2 py-2 text-xs font-bold text-white/60 transition-colors hover:text-white">
                  <Rss className="h-3.5 w-3.5" /> Follow via RSS
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="chapters" className="bg-[var(--color-surface)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="eyebrow">Reading order</div>
                <h2 className="display-balance mt-5 text-4xl font-extrabold text-[var(--color-ink)] sm:text-5xl">{chaptersHeading}</h2>
              </div>
              {latest ? (
                <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[var(--color-muted)]">
                  <Sparkles className="h-4 w-4 text-[var(--color-accent)]" /> Latest update {formatDate(latest)}
                </span>
              ) : null}
            </div>

            {chapters.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-[var(--color-line-strong)] p-10 text-center text-sm text-[var(--color-muted)]">{emptyText}</div>
            ) : (
              <ol className="mt-12 border-t border-[var(--color-line)]">
                {chapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <Link href={`/blog/${chapter.slug}`} className="group grid gap-5 border-b border-[var(--color-line)] py-7 transition-colors hover:bg-[var(--color-canvas)] sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:px-4 sm:py-8">
                      <span className="font-mono text-sm font-semibold text-[var(--color-accent)]">
                        {Number.isFinite(chapter.partNumber) && chapter.partNumber !== Number.MAX_SAFE_INTEGER
                          ? `0${chapter.partNumber}`.slice(-2)
                          : '—'}
                      </span>
                      <div>
                        <h3 className="text-xl font-extrabold leading-tight tracking-[-0.035em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)] sm:text-2xl">{chapter.title}</h3>
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--color-muted)]">{chapter.excerpt}</p>
                        <div className="mt-4 flex items-center gap-4 text-[0.7rem] text-[var(--color-faint)] sm:hidden">
                          <time dateTime={chapter.date}>{formatDate(chapter.date)}</time>
                          <span>{chapter.readTime}</span>
                        </div>
                      </div>
                      <div className="hidden min-w-[7rem] text-right sm:block">
                        <p className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)]"><Clock className="h-3.5 w-3.5" />{chapter.readTime}</p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--color-faint)]"><Calendar className="h-3.5 w-3.5" />{formatDate(chapter.date)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        {bottomSection ? (
          <section className="bg-[var(--color-canvas)] py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{bottomSection}</div>
          </section>
        ) : null}
      </main>

      <Footer />
    </div>
  )
}
