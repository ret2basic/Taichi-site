import Link from 'next/link'
import BrandMark from './BrandMark'
import { EMAIL, GITHUB_URL, TELEGRAM_URL, TWITTER_URL, WRITEUPS_URL } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="site-colophon">
      <div className="audit-width footer-inner">
        <div>
          <Link href="/" className="site-wordmark"><BrandMark className="h-8 w-8" />Taichi Audit</Link>
          <p>© {new Date().getFullYear()} Taichi Audit Group</p>
        </div>
        <nav aria-label="Research resources">
          <Link href="/work">Public work</Link><Link href="/blog">Research</Link>
          <a href={WRITEUPS_URL}>CTF writeups</a><a href="/feed.xml">RSS</a>
        </nav>
        <nav aria-label="Contact Taichi">
          <a href={'mailto:' + EMAIL}>{EMAIL}</a>
          <span><a href={GITHUB_URL}>GitHub</a><a href={TWITTER_URL}>X</a><a href={TELEGRAM_URL}>Telegram</a></span>
          <a href="#main-content">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  )
}
