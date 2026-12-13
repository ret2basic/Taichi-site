import Link from 'next/link'
import { ArrowLeft, ArrowRight, Rss } from 'lucide-react'
import PageShell from '@/components/PageShell'
import ContactSection from '@/components/ContactSection'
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

export interface SeriesPageProps {
  badgeIcon?: React.ReactNode
  badgeLabel: string
  title: string
  seriesPath: string
  subtitle: string
  heroGradient?: string
  chapters: SeriesChapter[]
  chaptersHeading: string
  emptyText: string
  focusAreas?: Array<{ title: string; description: string }>
}

function readingMinutes(value: string): number {
  const hours = value.match(/(\d+(?:\.\d+)?)\s*hours?/i)
  const minutes = value.match(/(\d+)\s*min/i)
  return Math.round((hours ? Number(hours[1]) * 60 : 0) + (minutes ? Number(minutes[1]) : 0))
}

export default function SeriesPageLayout({
  badgeLabel,
  title,
  seriesPath,
  subtitle,
  chapters,
  chaptersHeading,
  emptyText,
  focusAreas = [],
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
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <section className="hero-frame">
        <div className="taichi-sheet hero-grid">
          <div>
            <Link
              href="/blog"
              className="mb-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-muted)] no-underline hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Research Archive
            </Link>
            <div>
              <div className="kicker">{badgeLabel}</div>
            </div>
            <h1 className="hero-headline !text-[clamp(2.4rem,4.6vw,4.1rem)]">{title}</h1>
            <p className="hero-summary">{subtitle}</p>
          </div>

          <aside className="dossier-card" aria-label="Series overview">
            <div className="dossier-topbar">
              <span>Monograph Index</span>
              <span>Peer-Reviewed</span>
            </div>

            <div className="grid grid-cols-3 border-b border-[var(--color-line)] bg-[var(--color-surface)]">
              <div className="dossier-metric">
                <strong>{chapters.length}</strong>
                <span>Chapters</span>
              </div>
              <div className="dossier-metric">
                <strong>{totalMinutes}m</strong>
                <span>Reading Time</span>
              </div>
              <div className="dossier-metric">
                <strong>{latest ? new Date(latest).getUTCFullYear() : '—'}</strong>
                <span>Published</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-3 p-5">
              <Link href={startHref} className="btn-primary !w-full">
                Begin with Part 1 <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href="/feed.xml" className="btn-secondary !w-full font-mono !text-xs">
                <Rss size={13} aria-hidden="true" /> Follow via RSS
              </a>
            </div>

            {latest ? (
              <div className="dossier-foot font-mono text-xs text-[var(--color-faint)]">
                <span>Latest chapter: {formatDate(latest)}</span>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <section id="chapters" className="studio-section">
        <div className="taichi-sheet rail-layout">
          <div className="rail-head">
            <div className="kicker">Reading Order</div>
            <h2>{chaptersHeading}</h2>
            <p>Each chapter builds directly on the state model and invariants established in the preceding part.</p>
          </div>

          {chapters.length === 0 ? (
            <div className="border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-sm text-[var(--color-muted)]">
              {emptyText}
            </div>
          ) : (
            <ol className="m-0 list-none border border-[var(--color-line)] bg-[var(--color-surface)] p-0">
              {chapters.map((chapter, idx) => (
                <li key={chapter.slug} className={idx > 0 ? 'border-t border-[var(--color-line)]' : undefined}>
                  <Link
                    href={`/blog/${chapter.slug}`}
                    className="group grid gap-4 p-5 no-underline transition-colors hover:bg-[var(--color-canvas)] sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:p-6"
                  >
                    <span className="font-mono text-sm font-bold text-[var(--color-accent)]">
                      {Number.isFinite(chapter.partNumber) && chapter.partNumber !== Number.MAX_SAFE_INTEGER
                        ? `0${chapter.partNumber}`.slice(-2)
                        : '—'}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                        {chapter.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">{chapter.excerpt}</p>
                    </div>
                    <div className="font-mono text-xs text-[var(--color-faint)] sm:text-right">
                      <div>{chapter.readTime}</div>
                      <div className="mt-1">{formatDate(chapter.date)}</div>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {focusAreas.length > 0 ? (
        <section className="studio-section alt-surface">
          <div className="taichi-sheet rail-layout">
            <div className="rail-head">
              <div className="kicker">Audit Lenses</div>
              <h2>What this series trains you to verify.</h2>
            </div>

            <div className={focusAreas.length === 3 ? 'architectural-grid-3' : 'architectural-grid-2'}>
              {focusAreas.map((area, idx) => (
                <div key={area.title} className="grid-cell">
                  <div>
                    <span className="cell-index">LENS 0{idx + 1}</span>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactSection />
    </PageShell>
  )
}
