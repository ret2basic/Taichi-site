'use client'
import React, { useState } from 'react'
import { Check, Link2, Twitter } from 'lucide-react'
import { SITE_URL } from '@/lib/site'

interface ShareButtonProps {
  title: string
  slug: string
}

export default function ShareButton({ title, slug }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const url = typeof window !== 'undefined'
    ? `${window.location.origin}/blog/${slug}`
    : `${SITE_URL}/blog/${slug}`

  const handleShare = async () => {
    // Try Web Share API first (mobile-friendly)
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        // User cancelled or API failed — fall through to clipboard
      }
    }

    // Fallback: copy to clipboard
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Last resort
      window.prompt('Copy this link:', url)
    }
  }

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}&via=taichiaudit`

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg border border-[var(--color-line)] bg-[var(--color-elevated)] px-3.5 py-2 text-xs font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-line-strong)]"
      >
        <Twitter className="w-4 h-4 mr-2" />
        Share on X
      </a>
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center rounded-lg bg-[var(--color-ink)] px-3.5 py-2 text-xs font-bold text-[var(--color-canvas)] transition-transform hover:-translate-y-0.5"
        aria-live="polite"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 mr-2" />
            Copied!
          </>
        ) : (
          <>
            <Link2 className="w-4 h-4 mr-2" />
            Copy Link
          </>
        )}
      </button>
    </div>
  )
}
