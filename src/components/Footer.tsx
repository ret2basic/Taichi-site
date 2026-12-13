import Link from 'next/link'
import BrandMark from './BrandMark'
import {
  AUDIT_REQUEST_PATH,
  COFOUNDER_URL,
  DEFIHACKLABS_URL,
  EMAIL,
  FOUNDER_URL,
  GITHUB_URL,
  TELEGRAM_URL,
  TWITTER_URL,
  WRITEUPS_URL,
} from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="site-colophon">
      <div className="taichi-sheet footer-grid">
        <div>
          <Link href="/" className="site-wordmark">
            <BrandMark className="h-7 w-7" />
            <span>Taichi Audit Group</span>
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--color-muted)]">
            Independent protocol security reviews and source-level research across EVM, Move, Solana, CosmWasm, Rust and ZK.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-[var(--color-faint)]">
            © {new Date().getFullYear()} Taichi Audit Group
          </p>
        </div>

        <nav aria-label="Practice">
          <div className="footer-col-label">Practice</div>
          <div className="footer-links">
            <Link href="/work">Public Work &amp; Record</Link>
            <Link href="/services">Audit Services</Link>
            <Link href="/about">Team &amp; Methodology</Link>
            <Link href={AUDIT_REQUEST_PATH}>Request an Audit</Link>
          </div>
        </nav>

        <nav aria-label="Research">
          <div className="footer-col-label">Research</div>
          <div className="footer-links">
            <Link href="/blog">All Research Monographs</Link>
            <Link href="/morpho">Morpho Internals (5 Parts)</Link>
            <Link href="/solana-security">Solana Security (4 Parts)</Link>
            <a href={WRITEUPS_URL} target="_blank" rel="noopener noreferrer">
              CTF Writeups ↗
            </a>
            <a href="/feed.xml">RSS Feed</a>
          </div>
        </nav>

        <nav aria-label="Channels">
          <div className="footer-col-label">Direct &amp; External</div>
          <div className="footer-links">
            <a href={`mailto:${EMAIL}`} className="font-mono text-xs text-[var(--color-ink)]">
              {EMAIL}
            </a>
            <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer">
              X / @taichiaudit ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub Portfolio ↗
            </a>
            <a href={FOUNDER_URL} target="_blank" rel="noopener noreferrer">
              ret2basic.eth (ret2basic.me) ↗
            </a>
            <a href={COFOUNDER_URL} target="_blank" rel="noopener noreferrer">
              JesJupyter (jesjupyter.xyz) ↗
            </a>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
              Telegram Community ↗
            </a>
            <a href={DEFIHACKLABS_URL} target="_blank" rel="noopener noreferrer">
              DeFiHackLabs ↗
            </a>
          </div>
        </nav>
      </div>
    </footer>
  )
}
