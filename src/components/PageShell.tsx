import type { ReactNode } from 'react'
import Navigation from './Navigation'
import Footer from './Footer'

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="page-title">
      <div className="audit-width intro-inner">
        <h1>{title}</h1><p>{children}</p>
      </div>
    </header>
  )
}

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <main id="main-content" className="audit-main">{children}</main>
      <Footer />
    </>
  )
}
