import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Mail, MessageCircle, Twitter } from 'lucide-react'
import BrandMark from './BrandMark'
import { AUDIT_REQUEST_PATH, EMAIL, GITHUB_URL, TELEGRAM_URL, TWITTER_URL } from '@/lib/constants'

const channels = [
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, label: 'Telegram', value: 'Direct channel', href: TELEGRAM_URL },
  { icon: Github, label: 'GitHub', value: 'Public work', href: GITHUB_URL },
  { icon: Twitter, label: 'X / Twitter', value: '@taichiaudit', href: TWITTER_URL },
]

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[var(--color-canvas)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="ink-card panel-shadow relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10">
        <div className="micro-grid absolute inset-0 text-white opacity-[0.09]" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--color-accent)] opacity-10 blur-3xl" />

        <div className="relative grid lg:grid-cols-[1.2fr_.8fr]">
          <div className="border-b border-white/10 p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-14">
            <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/60">
              <BrandMark className="h-8 w-8 text-white" />
              Start a review
            </div>
            <h2 className="display-balance mt-9 max-w-3xl text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
              Your code is nearly ready. Let&apos;s make it hard to break.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/55">
              Share the repository scope, target chain, key integrations, and launch window.
              We typically reply with availability and next steps within 24–48 hours.
            </p>
            <Link
              href={AUDIT_REQUEST_PATH}
              data-umami-event="contact-request-audit"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-[var(--color-accent)] px-6 py-3.5 text-sm font-extrabold text-[var(--color-accent-ink)] transition-transform hover:-translate-y-0.5"
            >
              Review the intake process
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-white/60">Direct channels</p>
              <div className="mt-5 border-t border-white/10">
                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 border-b border-white/10 py-5"
                  >
                    <channel.icon className="h-4 w-4 text-[var(--color-accent)]" />
                    <span className="flex-1">
                      <span className="block text-sm font-bold text-white">{channel.label}</span>
                      <span className="mt-0.5 block text-xs text-white/60">{channel.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.035] p-4">
              <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#b9ee91]">
                <span className="status-dot" />
                Intake open
              </div>
              <p className="mt-3 text-xs leading-5 text-white/60">
                Critical disclosure involving a protocol we reviewed? Use Telegram or email for the fastest response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
