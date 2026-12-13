import { pageMetadata } from '@/lib/site'
import PageShell, { PageIntro } from '@/components/PageShell'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'

export const metadata = pageMetadata(
  'About & Research Team',
  'Meet the senior researchers behind Taichi Audit Group and explore our first-principles security review methodology.',
  '/about',
)

export default function AboutPage() {
  return (
    <PageShell>
      <PageIntro kicker="The Practice" title="Senior researchers turning protocol promises into testable invariants.">
        We are an independent security research group auditing smart contracts, multi-VM runtimes, bridges, and proof
        systems where asset solvency and authorization boundaries cannot afford guesswork.
      </PageIntro>
      <AboutSection />
      <ContactSection />
    </PageShell>
  )
}
