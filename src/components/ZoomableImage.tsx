'use client'

import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

interface ZoomableImageProps {
  src: string
  alt: string
  title?: string
  className?: string
}

export default function ZoomableImage({ src, alt, title, className = '' }: ZoomableImageProps) {
  const [isZoomed, setIsZoomed] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isZoomed) return

    const previousOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsZoomed(false)
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      trigger?.focus()
    }
  }, [isZoomed])

  return (
    <>
      <figure className={`my-7 ${className}`}>
        <button
          ref={triggerRef}
          type="button"
          className="group relative mx-auto block max-w-full cursor-zoom-in overflow-hidden rounded-[2px] border border-[var(--color-line)] bg-[var(--color-surface)] p-1"
          onClick={() => setIsZoomed(true)}
          aria-label={`Open image${alt ? `: ${alt}` : ''}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            title={title}
            loading="lazy"
            decoding="async"
            className="block max-h-[640px] max-w-full object-contain"
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-black/75 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <ZoomIn className="h-4 w-4" />
          </span>
        </button>

        {alt ? (
          <figcaption className="mx-auto mt-2.5 max-w-3xl text-center font-mono text-xs leading-5 text-[var(--color-faint)]">
            {alt}
          </figcaption>
        ) : null}
      </figure>

      {isZoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt || 'Expanded image'}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setIsZoomed(false)
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setIsZoomed(false)}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close expanded image"
          >
            <X className="h-5 w-5" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 border border-white/15 bg-black/75 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-white/75">
            Escape or click outside to close
          </p>
        </div>
      ) : null}
    </>
  )
}
