'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'
import DarkModeToggle from './DarkModeToggle'
import { AUDIT_REQUEST_URL, PORTFOLIO_URL } from '@/lib/constants'

const menuItems = [
  { name: 'Expertise', href: '/#capabilities' },
  { name: 'Research', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Portfolio', href: PORTFOLIO_URL, external: true },
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  const isActive = (href: string) => {
    if (href.startsWith('http')) return false
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href.split('#')[0]) && href.split('#')[0] !== '/'
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? 'nav-surface border-[var(--color-line)] shadow-[0_12px_40px_rgba(20,20,18,0.08)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-[4.15rem] items-center justify-between px-4 sm:px-5">
          <Link href="/" className="group flex items-center gap-3 rounded-lg" aria-label="Taichi Audit Group, home">
            <BrandMark className="h-9 w-9 text-[var(--color-ink)] transition-transform duration-300 group-hover:rotate-6" />
            <span className="leading-none">
              <span className="block text-[0.95rem] font-extrabold tracking-[-0.035em] text-[var(--color-ink)]">TAICHI AUDIT</span>
              <span className="mt-1 block font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--color-faint)] max-[370px]:hidden">Security research group</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {menuItems.map((item) => {
              const classes = `rounded-lg px-3 py-2 text-[0.78rem] font-semibold transition-colors ${
                isActive(item.href)
                  ? 'bg-[var(--color-elevated)] text-[var(--color-ink)]'
                  : 'text-[var(--color-muted)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-ink)]'
              }`

              return item.external ? (
                <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={classes}>
                  <span className="inline-flex items-center gap-1">{item.name}<ArrowUpRight className="h-3 w-3" /></span>
                </a>
              ) : (
                <Link key={item.name} href={item.href} className={classes} aria-current={isActive(item.href) ? 'page' : undefined}>
                  {item.name}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <DarkModeToggle />
            <a
              href={AUDIT_REQUEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-[var(--color-ink)] px-4 py-2.5 text-[0.76rem] font-bold text-[var(--color-canvas)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Request an audit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-ink)] transition-colors hover:bg-[var(--color-elevated)] lg:hidden"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen ? true : undefined}
          className={`overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${
            isMenuOpen ? 'max-h-[32rem] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-[var(--color-line)] px-3 pb-3 pt-2">
            {menuItems.map((item, index) => {
              const classes = "flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-elevated)]"
              return item.external ? (
                <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={classes}>
                  <span><span className="mr-3 font-mono text-[0.6rem] text-[var(--color-faint)]">0{index + 1}</span>{item.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-faint)]" />
                </a>
              ) : (
                <Link key={item.name} href={item.href} onClick={() => setIsMenuOpen(false)} className={classes}>
                  <span><span className="mr-3 font-mono text-[0.6rem] text-[var(--color-faint)]">0{index + 1}</span>{item.name}</span>
                </Link>
              )
            })}
            <a
              href={AUDIT_REQUEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-between rounded-xl bg-[var(--color-ink)] px-4 py-3.5 text-sm font-bold text-[var(--color-canvas)] sm:hidden"
            >
              Request an audit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </nav>

      {isMenuOpen ? (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 -z-10 bg-black/20 backdrop-blur-[2px] lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      ) : null}
    </header>
  )
}
