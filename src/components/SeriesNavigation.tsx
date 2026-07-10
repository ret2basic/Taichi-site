import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import type { SeriesNav } from '@/lib/blog'

export default function SeriesNavigation({ nav }: { nav: SeriesNav }) {
  return (
    <div className="mt-6 space-y-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5 sm:p-6">
      {/* Series header */}
      <div className="flex items-center justify-between">
        <Link
          href={nav.seriesHubUrl}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]"
        >
          <BookOpen className="h-4 w-4 text-[var(--color-accent)]" />
          {nav.seriesName} Series
        </Link>
        <span className="font-mono text-[0.68rem] text-[var(--color-faint)]">
          Part {nav.currentPart} of {nav.totalParts}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 overflow-hidden rounded-full bg-[var(--color-line)]">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300"
          style={{ width: `${(nav.currentPart / nav.totalParts) * 100}%` }}
        />
      </div>

      {/* Prev / Next */}
      <div className="grid items-stretch gap-3 sm:grid-cols-2">
        {nav.prev ? (
          <Link
            href={`/blog/${nav.prev.slug}`}
            className="group flex items-start gap-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 transition-colors hover:border-[var(--color-line-strong)]"
          >
            <ArrowLeft className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-faint)] transition-colors group-hover:text-[var(--color-accent)]" />
            <div className="min-w-0">
              <span className="block text-xs text-[var(--color-faint)]">Previous</span>
              <span className="block line-clamp-2 text-sm font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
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
            className="group flex items-start gap-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 text-right transition-colors hover:border-[var(--color-line-strong)]"
          >
            <div className="flex-1 min-w-0">
              <span className="block text-xs text-[var(--color-faint)]">Next</span>
              <span className="block line-clamp-2 text-sm font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                {nav.next.title}
              </span>
            </div>
            <ArrowRight className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-faint)] transition-colors group-hover:text-[var(--color-accent)]" />
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
    </div>
  )
}
