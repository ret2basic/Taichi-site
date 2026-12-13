import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import type { SeriesNav } from '@/lib/blog'

export default function SeriesNavigation({ nav }: { nav: SeriesNav }) {
  return (
    <div className="mt-8 border border-[var(--color-ink)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={nav.seriesHubUrl}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-ink)] no-underline hover:text-[var(--color-accent)]"
        >
          <BookOpen className="h-4 w-4 text-[var(--color-accent)]" />
          {nav.seriesName} Monograph
        </Link>
        <span className="badge-jade">
          Part {nav.currentPart} / {nav.totalParts}
        </span>
      </div>

      <div className="mt-3 h-1 bg-[var(--color-elevated)]">
        <div
          className="h-full bg-[var(--color-accent)]"
          style={{ width: `${(nav.currentPart / nav.totalParts) * 100}%` }}
        />
      </div>

      <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-2">
        {nav.prev ? (
          <Link
            href={`/blog/${nav.prev.slug}`}
            className="group flex items-start gap-3 border border-[var(--color-line)] bg-[var(--color-canvas)] p-3.5 no-underline transition-colors hover:border-[var(--color-accent)]"
          >
            <ArrowLeft className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-faint)] group-hover:text-[var(--color-accent)]" />
            <div className="min-w-0">
              <span className="block font-mono text-[0.68rem] uppercase text-[var(--color-faint)]">Previous</span>
              <span className="mt-0.5 block line-clamp-2 text-xs font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                {nav.prev.title}
              </span>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nav.next ? (
          <Link
            href={`/blog/${nav.next.slug}`}
            className="group flex items-start gap-3 border border-[var(--color-line)] bg-[var(--color-canvas)] p-3.5 text-right no-underline transition-colors hover:border-[var(--color-accent)]"
          >
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-[0.68rem] uppercase text-[var(--color-faint)]">Next</span>
              <span className="mt-0.5 block line-clamp-2 text-xs font-bold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                {nav.next.title}
              </span>
            </div>
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-faint)] group-hover:text-[var(--color-accent)]" />
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </div>
  )
}
