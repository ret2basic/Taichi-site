import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import React from 'react'
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import './audit.css'
import { DarkModeProvider } from '../lib/DarkModeContext'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Taichi Audit Group — Multi-VM Smart Contract Audits & Protocol Research',
    template: '%s — Taichi Audit Group',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Smart contract audit',
    'DeFi security',
    'Solidity audit',
    'Move audit',
    'Aptos security',
    'Sui security',
    'Solana audit',
    'CosmWasm audit',
    'Rust client audit',
    'ZK circuit audit',
    'Taichi Audit Group',
  ],
  authors: [{ name: 'Taichi Audit Group' }],
  creator: 'Taichi Audit Group',
  publisher: 'Taichi Audit Group',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Taichi Audit Group — Multi-VM Smart Contract Audits & Protocol Research',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Taichi Audit Group — Multi-VM Protocol Security & Source-Level Research',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Taichi Audit Group — Multi-VM Smart Contract Audits & Protocol Research',
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
    site: '@taichiaudit',
    creator: '@taichiaudit',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0e11' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const umamiUrl = process.env.NEXT_PUBLIC_UMAMI_URL
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
  const umamiScriptSrc = umamiUrl ? `${umamiUrl.replace(/\/$/, '')}/script.js` : undefined
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    email: 'contact@taichiaudit.com',
    founder: {
      '@type': 'Person',
      name: 'ret2basic.eth',
      url: 'https://ret2basic.me/',
    },
    knowsAbout: ['EVM', 'Solidity', 'Move', 'Aptos', 'Sui', 'Solana', 'CosmWasm', 'Rust', 'Zero-Knowledge Proofs'],
    sameAs: ['https://github.com/TaiChiAuditGroup', 'https://x.com/taichiaudit'],
  }

  const themeScript = `
    (function() {
      try {
        var saved = localStorage.getItem('darkMode');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (saved === 'true' || (saved === null && prefersDark)) {
          document.documentElement.classList.add('dark');
        }
      } catch(e) {}
    })();
  `

  return (
    <html
      lang="en"
      className={`scroll-smooth ${jakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {umamiWebsiteId && umamiScriptSrc ? (
          <Script async defer src={umamiScriptSrc} data-website-id={umamiWebsiteId} />
        ) : null}
      </head>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
        />
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  )
}
