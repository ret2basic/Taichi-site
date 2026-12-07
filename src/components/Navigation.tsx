'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu } from 'lucide-react'
import BrandMark from './BrandMark'
import DarkModeToggle from './DarkModeToggle'
import { AUDIT_REQUEST_PATH } from '@/lib/constants'

const pages = [
  { name: 'Work', href: '/work' },
  { name: 'Services', href: '/services' },
  { name: 'Research', href: '/blog' },
  { name: 'About', href: '/about' },
]

export default function Navigation() {
  const path = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const details = menu.current
    if (!details) return
    details.open = false
    const closeOutside = (event: PointerEvent) => {
      if (details.open && event.target instanceof Node && !details.contains(event.target)) details.open = false
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [path])

  const links = pages.map(({ name, href }) => {
    const active = path === href || path.startsWith(href + '/') ||
      (href === '/blog' && ['/solana-security', '/morpho'].includes(path))
    return <Link key={href} href={href} aria-current={active ? 'page' : undefined}>{name}</Link>
  })

  return (
    <header className="site-masthead">
      <div className="audit-width masthead-inner">
        <Link href="/" className="site-wordmark" aria-label="Taichi Audit Group, home">
          <BrandMark className="h-9 w-9" /><span>Taichi Audit</span>
        </Link>
        <nav aria-label="Primary navigation" className="site-menu">{links}</nav>
        <div className="masthead-actions">
          <DarkModeToggle />
          <Link className="nav-contact" href={AUDIT_REQUEST_PATH} data-umami-event="nav-request-audit"
            aria-current={path === AUDIT_REQUEST_PATH ? 'page' : undefined}>
            Contact <ArrowRight aria-hidden="true" size={15} />
          </Link>
          <details ref={menu} className="mobile-menu" onKeyDown={event => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.currentTarget.open = false
              event.currentTarget.querySelector('summary')?.focus()
            }
          }}>
            <summary aria-label="Navigation menu"><Menu size={22} aria-hidden="true" /></summary>
            <nav aria-label="Mobile navigation" onClick={() => { if (menu.current) menu.current.open = false }}>{links}</nav>
          </details>
        </div>
      </div>
    </header>
  )
}
