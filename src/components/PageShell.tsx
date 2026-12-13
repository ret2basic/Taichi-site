import type { ReactNode } from 'react'
import Navigation from './Navigation'
import Footer from './Footer'

export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker?: string
  title: ReactNode
  children: ReactNode
}) {
  return (
    <header className="page-header">
      <div className="taichi-sheet page-header-grid">
        <div>
          {kicker ? <div className="kicker">{kicker}</div> : null}
          <h1>{title}</h1>
        </div>
        <p className="page-header-lead">{children}</p>
      </div>
    </header>
  )
}

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navigation />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  )
}
