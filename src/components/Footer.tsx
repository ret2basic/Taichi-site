import Link from 'next/link'
import BrandMark from './BrandMark'
import {
  DEFIHACKLABS_URL,
  GITHUB_URL,
  JESJUPYTER_URL,
  RET2BASIC_URL,
  SITE_EMAIL,
  TELEGRAM_GROUP_URL,
  TWITTER_URL,
  WRITEUPS_URL,
} from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="site-colophon">
      <div className="taichi-sheet footer-grid">
        <div>
          <Link href="/" className="site-wordmark">
            <BrandMark className="h-8 w-8" />
            <span>Taichi Audit</span>
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--color-muted)]">
            Two-partner protocol security practice founded by ret2basic.eth and JesJupyter.
          </p>
          <p className="mt-3 font-mono text-[0.7rem] text-[var(--color-faint)]">
            © {new Date().getFullYear()} Taichi Audit Group
          </p>
        </div>

        <nav aria-label="Practice">
          <div className="footer-col-label">Practice</div>
          <div className="footer-links">
            <Link href="/#principals">Principals</Link>
            <Link href="/work">Audit Record &amp; Reports</Link>
            <Link href="/#book">Book an Audit</Link>
          </div>
        </nav>

        <nav aria-label="Research">
          <div className="footer-col-label">Research</div>
          <div className="footer-links">
            <Link href="/blog">All 12 Articles</Link>
            <Link href="/morpho">Morpho Internals (5)</Link>
            <Link href="/solana-security">Solana Security (4)</Link>
            <a href={WRITEUPS_URL} target="_blank" rel="noopener noreferrer">
              CTF Writeups ↗
            </a>
            <a href="/feed.xml">RSS Feed</a>
          </div>
        </nav>

        <nav aria-label="Principals and channels">
          <div className="footer-col-label">Principals &amp; Contact</div>
          <div className="footer-links">
            <a href={`mailto:${SITE_EMAIL}`} className="font-mono text-xs text-[var(--color-ink)]">
              {SITE_EMAIL}
            </a>
            <a href={RET2BASIC_URL} target="_blank" rel="noopener noreferrer">
              ret2basic.eth (ret2basic.me) ↗
            </a>
            <a href={JESJUPYTER_URL} target="_blank" rel="noopener noreferrer">
              JesJupyter (jesjupyter.xyz) ↗
            </a>
            <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer">
              X / @taichiaudit ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={TELEGRAM_GROUP_URL} target="_blank" rel="noopener noreferrer">
              Telegram Group ↗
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
