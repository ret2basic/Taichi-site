'use client'

import Link from 'next/link'
import { ArrowUp, ArrowUpRight, Github, Mail, MessageCircle, Twitter } from 'lucide-react'
import BrandMark from './BrandMark'
import {
  DEFIHACKLABS_URL,
  EMAIL,
  GITHUB_URL,
  LLM4SEC_URL,
  PORTFOLIO_URL,
  TELEGRAM_URL,
  TWITTER_URL,
  WRITEUPS_URL,
} from '@/lib/constants'

const columns = [
  {
    title: 'Navigate',
    links: [
      { name: 'Expertise', href: '/#capabilities' },
      { name: 'Research', href: '/blog' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Evidence',
    links: [
      { name: 'Portfolio', href: PORTFOLIO_URL },
      { name: 'CTF writeups', href: WRITEUPS_URL },
      { name: 'Morpho series', href: '/morpho' },
      { name: 'Solana series', href: '/solana-security' },
    ],
  },
  {
    title: 'Ecosystem',
    links: [
      { name: 'DeFiHackLabs', href: DEFIHACKLABS_URL },
      { name: 'LLM4Sec', href: LLM4SEC_URL },
      { name: 'OnlyPwner', href: 'https://onlypwner.xyz/' },
      { name: 'Secureum', href: 'https://x.com/TheSecureum' },
    ],
  },
]

const socials = [
  { icon: Twitter, href: TWITTER_URL, label: 'X / Twitter' },
  { icon: Github, href: GITHUB_URL, label: 'GitHub' },
  { icon: MessageCircle, href: TELEGRAM_URL, label: 'Telegram' },
  { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Taichi Audit Group home">
              <BrandMark className="h-10 w-10 text-[var(--color-ink)]" />
              <span className="text-base font-extrabold tracking-[-0.035em] text-[var(--color-ink)]">TAICHI AUDIT</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-6 text-[var(--color-muted)]">
              Independent security research and competition-tested audits for systems that move value.
            </p>
            <a href={`mailto:${EMAIL}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]">
              {EMAIL} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-[var(--color-faint)]">{column.title}</h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      {link.href.startsWith('http') ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]">
                          {link.name}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]">
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--color-faint)]">
              © {new Date().getFullYear()} Taichi Audit Group
            </p>
            <span className="hidden h-3 w-px bg-[var(--color-line)] sm:block" />
            <p className="hidden font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--color-faint)] sm:block">Research from the edge</p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                aria-label={social.label}
              >
                <social.icon className="h-3.5 w-3.5" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="ml-2 inline-flex h-9 items-center gap-2 rounded-full border border-[var(--color-line)] px-3 text-[0.65rem] font-bold uppercase tracking-[0.06em] text-[var(--color-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              aria-label="Back to top"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
