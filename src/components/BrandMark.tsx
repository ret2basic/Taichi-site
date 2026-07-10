import Image from 'next/image'

interface BrandMarkProps {
  className?: string
  title?: string
}

/** Render the original commissioned Taichi logo without changing its artwork. */
export default function BrandMark({ className = '', title }: BrandMarkProps) {
  return (
    <span
      className={`inline-block shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <span className="relative block h-full w-full overflow-hidden rounded-md bg-white">
        <Image
          src="/taichi_logo.jpg"
          alt=""
          fill
          sizes="80px"
          className="object-contain"
        />
      </span>
    </span>
  )
}
