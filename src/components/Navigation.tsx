'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
  return (
    <header className="site-masthead">
      <div className="audit-width masthead-inner">
        <Link href="/" className="site-wordmark" aria-label="Taichi Audit Group, home">
          <BrandMark className="h-9 w-9" /><span>Taichi Audit</span>
        </Link>
        <nav aria-label="Primary navigation" className="site-menu">
          {pages.map(({ name, href }) => {
            const active = path === href || path.startsWith(href + '/') ||
              (href === '/blog' && ['/solana-security', '/morpho'].includes(path))
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined}>{name}</Link>
          })}
        </nav>
        <div className="masthead-actions">
          <DarkModeToggle />
          <Link className="audit-button compact" href={AUDIT_REQUEST_PATH} data-umami-event="nav-request-audit"
            aria-current={path === AUDIT_REQUEST_PATH ? 'page' : undefined}>Request an audit</Link>
        </div>
      </div>
    </header>
  )
}
