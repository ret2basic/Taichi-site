'use client'

import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

interface ZoomableImageProps {
  src: string
  alt: string
  title?: string
  className?: string
}

/**
 * The base image is intentionally rendered in the initial HTML. This keeps
 * research figures readable without JavaScript and discoverable by crawlers;
 * the client component only adds the optional lightbox interaction.
 */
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
      <figure className={`my-8 ${className}`}>
        <button
          ref={triggerRef}
          type="button"
          className="group relative mx-auto block max-w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]"
          onClick={() => setIsZoomed(true)}
          aria-label={`Open image${alt ? `: ${alt}` : ''}`}
        >
          {/* A native image preserves its real aspect ratio and is present during SSR. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            title={title}
            loading="lazy"
            decoding="async"
            className="block max-h-[680px] max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <ZoomIn className="h-4 w-4" />
          </span>
        </button>

        {alt ? (
          <figcaption className="mx-auto mt-3 max-w-3xl text-center text-xs leading-5 text-[var(--color-faint)]">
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
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close expanded image"
          >
            <X className="h-5 w-5" />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/70">
            Escape or click outside to close
          </p>
        </div>
      ) : null}
    </>
  )
}
