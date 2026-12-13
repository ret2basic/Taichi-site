'use client'

import React, { useState } from 'react'
import { Check, Link2, Share2 } from 'lucide-react'
import { SITE_URL } from '@/lib/site'

interface ShareButtonProps {
  title: string
  slug: string
}

export default function ShareButton({ title, slug }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const url =
    typeof window !== 'undefined' ? `${window.location.origin}/blog/${slug}` : `${SITE_URL}/blog/${slug}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.prompt('Copy link:', url)
    }
  }

  const tweetUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}&via=taichiaudit`

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary !min-h-[2.25rem] !px-3 !py-1.5 !text-xs"
      >
        <Share2 className="h-3.5 w-3.5" />
        Share on X
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="btn-primary !min-h-[2.25rem] !px-3 !py-1.5 !text-xs"
        aria-live="polite"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
        {copied ? 'Copied URL' : 'Copy Link'}
      </button>
    </div>
  )
}
