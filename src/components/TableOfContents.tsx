'use client'
import React, { useEffect, useMemo, useState } from 'react'
import { List } from 'lucide-react'
import { extractMarkdownHeadings } from '@/lib/headings'

export default function TableOfContents({ markdown }: { markdown: string }) {
  const headings = useMemo(() => extractMarkdownHeadings(markdown), [markdown])
  const [activeId, setActiveId] = useState<string>('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the first heading that is intersecting
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 },
    )

    for (const { id } of headings) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 3) return null

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mb-4 flex items-center gap-2 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-bold text-[var(--color-ink)] xl:hidden"
        aria-expanded={isOpen}
        aria-controls="article-table-of-contents"
      >
        <List className="w-4 h-4" />
        Table of Contents
      </button>

      {/* TOC panel – always visible on xl, toggle on smaller */}
      <nav
        id="article-table-of-contents"
        aria-label="Table of contents"
        className={`${
          isOpen ? 'block' : 'hidden'
        } mb-6 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4 xl:sticky xl:top-24 xl:mb-0 xl:block xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto`}
      >
        <h2 className="mb-3 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-faint)]">
          On this page
        </h2>
        <ul className="space-y-1 text-sm">
          {headings.map((h) => (
            <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 0.75}rem` }}>
              <a
                href={`#${h.id}`}
                onClick={() => setIsOpen(false)}
                className={`block py-1 leading-snug transition-colors duration-150 ${
                  activeId === h.id
                    ? 'font-bold text-[var(--color-accent)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
