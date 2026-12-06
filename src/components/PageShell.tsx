import type { ReactNode } from 'react'
import Navigation from './Navigation'
import Footer from './Footer'

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navigation />
      <main id="main-content" className="audit-main">{children}</main>
      <Footer />
    </>
  )
}
