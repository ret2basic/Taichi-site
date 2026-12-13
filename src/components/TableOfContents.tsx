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
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary mb-4 !w-full !justify-start xl:!hidden"
        aria-expanded={isOpen}
        aria-controls="article-table-of-contents"
      >
        <List className="h-4 w-4" />
        Table of Contents
      </button>

      <nav
        id="article-table-of-contents"
        aria-label="Table of contents"
        className={`${
          isOpen ? 'block' : 'hidden'
        } mb-6 border border-[var(--color-line)] bg-[var(--color-surface)] p-4 xl:mb-4 xl:block xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto`}
      >
        <h2 className="mb-3 border-b border-[var(--color-line)] pb-2 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-[var(--color-faint)]">
          Contents
        </h2>
        <ul className="m-0 list-none space-y-1 p-0 text-xs">
          {headings.map((h) => (
            <li key={h.id} style={{ paddingLeft: `${Math.max(0, h.level - 2) * 0.75}rem` }}>
              <a
                href={`#${h.id}`}
                onClick={() => setIsOpen(false)}
                className={`block border-l-2 py-1 pl-2.5 leading-snug no-underline transition-colors ${
                  activeId === h.id
                    ? 'border-[var(--color-accent)] font-bold text-[var(--color-accent)]'
                    : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]'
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
