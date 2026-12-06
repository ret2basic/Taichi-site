import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import AboutSection from '@/components/AboutSection'

export const metadata = pageMetadata(
  'About Taichi',
  'Meet Taichi Audit Group and see how the team turns a protocol’s promises into questions it can test.',
  '/about',
)

export default function AboutPage() {
  return (
    <PageShell>
      <PageIntro title="About Taichi">
        We are an independent security research group. We audit protocols that hold assets, verify proofs or give someone permission to act.
      </PageIntro>
      <AboutSection />
    </PageShell>
  )
}
