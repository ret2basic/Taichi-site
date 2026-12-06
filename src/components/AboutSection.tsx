import Link from 'next/link'
import { DEFIHACKLABS_URL, WRITEUPS_URL } from '@/lib/constants'

export default function AboutSection() {
  return (
    <>
      <section className="audit-width content-section">
        <div><h2>How we reason</h2></div>
        <div className="body-prose">
          <p>We start from first principles. For a vault, that means writing down the assets it holds, the shares it has issued and what a holder is entitled to redeem.</p>
          <p>Intuition gives us a question to test. If Alice earned yield before Bob arrived, a new deposit should leave that yield with Alice. We work through the numbers, then follow the deposit and redemption paths in the code.</p>
          <Link className="audit-link" href="/#vault-example">Try the vault example →</Link>
        </div>
      </section>
      <section className="audit-width content-section">
        <div><h2>The group</h2></div>
        <div className="body-prose">
          <p>Taichi Audit Group grew out of DeFiHackLabs. Our researchers also take part in public audit contests and capture-the-flag competitions.</p>
          <p>Our founder, ret2basic.eth, maintains a separate record of personal audit engagements and bug bounty reports.</p>
          <div className="action-row"><a className="audit-link" href="https://ret2basic.me/">Founder’s portfolio ↗</a><a className="audit-link" href={DEFIHACKLABS_URL}>DeFiHackLabs ↗</a></div>
        </div>
      </section>
      <section className="audit-width content-section">
        <div><h2>Read our work</h2></div>
        <div className="reading-list">
          <Link href="/work"><strong>Contest results and findings</strong><b aria-hidden="true">↗</b></Link>
          <Link href="/blog"><strong>Protocol research and incident analyses</strong><b aria-hidden="true">↗</b></Link>
          <a href={WRITEUPS_URL}><strong>CTF writeups</strong><b aria-hidden="true">↗</b></a>
        </div>
      </section>
    </>
  )
}
