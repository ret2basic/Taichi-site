import type { SVGProps } from 'react'

interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  title?: string
}

/**
 * A code-native Taichi mark. Keeping the mark as SVG avoids the white JPEG
 * background that used to show through in dark mode and keeps it crisp at any size.
 */
export default function BrandMark({ className = '', title, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <circle cx="24" cy="24" r="21" className="fill-current opacity-10" />
      <path
        d="M24 3a21 21 0 0 1 0 42c-5.8 0-10.5-4.7-10.5-10.5S18.2 24 24 24s10.5-4.7 10.5-10.5S29.8 3 24 3Z"
        className="fill-current"
      />
      <circle cx="24" cy="13.5" r="3.25" className="fill-[var(--color-canvas)]" />
      <circle cx="24" cy="34.5" r="3.25" className="fill-[var(--color-accent)]" />
    </svg>
  )
}
