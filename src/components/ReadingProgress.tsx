'use client'

import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const article = document.querySelector('[data-article-body]')
      if (!article) return

      const rect = article.getBoundingClientRect()
      const start = window.scrollY + rect.top - 120
      const end = start + article.scrollHeight - window.innerHeight * 0.55
      const next = end <= start ? 100 : ((window.scrollY - start) / (end - start)) * 100
      setProgress(Math.min(100, Math.max(0, next)))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent" aria-hidden="true">
      <div className="h-full bg-[var(--color-accent)] transition-[width] duration-100" style={{ width: `${progress}%` }} />
    </div>
  )
}
