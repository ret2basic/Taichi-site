import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageShell from '@/components/PageShell'

export default function NotFound() {
  return (
    <PageShell>
      <section className="studio-section">
        <div className="taichi-sheet">
          <div className="kicker">Error 404 · Unmapped Path</div>
          <h1 className="hero-headline !mt-4">This route holds no state.</h1>
          <p className="hero-summary">
            The requested URL does not exist or has moved. Return to the main practice ledger or browse our published
            protocol research below.
          </p>

          <div className="hero-actions">
            <Link href="/" className="btn-primary">
              <ArrowLeft size={15} aria-hidden="true" /> Return Home
            </Link>
            <Link href="/blog" className="btn-secondary">
              Browse Research <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
