import { pageMetadata } from '@/lib/site'
import PageShell from '@/components/PageShell'
import AboutSection from '@/components/AboutSection'

export const metadata = pageMetadata(
  'About Taichi',
  'Meet Taichi Audit Group and see how the team turns a protocol’s promises into questions it can test.',
  '/about',
)

export default function AboutPage() {
  return (
    <PageShell>
      <header className="audit-width page-title">
        <h1>About <em>Taichi.</em></h1>
        <p>We are an independent security research group. We audit protocols that hold assets, verify proofs or give someone permission to act.</p>
      </header>
      <AboutSection />
    </PageShell>
  )
}
