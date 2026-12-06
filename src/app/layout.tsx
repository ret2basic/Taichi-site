import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import React from 'react'
import { Manrope, Fira_Code, Instrument_Serif } from 'next/font/google'
import './globals.css'
import './audit.css'
import { DarkModeProvider } from '../lib/DarkModeContext'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
})

const firaCode = Fira_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fira-code',
})

const editorial = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-editorial',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Smart Contract Security Audits & Research — Taichi Audit Group',
    template: '%s — Taichi Audit Group',
  },
  description: SITE_DESCRIPTION,
  keywords: ['DeFi', 'audit', 'security', 'smart contracts', 'Solidity', 'Move', 'Solana', 'CosmWasm', 'Cairo', 'ZK', 'exchange security', 'wallet security', 'web3'],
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
    title: 'Smart Contract Security Audits & Research — Taichi Audit Group',
    description: SITE_DESCRIPTION,
    url: 'https://taichiaudit.com',
    siteName: 'Taichi Audit Group',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Taichi Audit Group Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Contract Security Audits & Research — Taichi Audit Group',
    description: SITE_DESCRIPTION,
    images: ['/og-image.jpg'],
    site: '@TaichiAudit',
    creator: '@TaichiAudit',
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
    { media: '(prefers-color-scheme: light)', color: '#f3f1eb' },
    { media: '(prefers-color-scheme: dark)', color: '#11120f' },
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
    logo: `${SITE_URL}/taichi_logo.jpg`,
    email: 'contact@taichiaudit.com',
    sameAs: [
      'https://github.com/TaiChiAuditGroup',
      'https://x.com/taichiaudit',
    ],
  }

  // Inline script to prevent dark mode FOUC — runs before any paint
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
    <html lang="en" className={`scroll-smooth ${manrope.variable} ${firaCode.variable} ${editorial.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {umamiWebsiteId && umamiScriptSrc ? (
          <Script
            async
            defer
            src={umamiScriptSrc}
            data-website-id={umamiWebsiteId}
          />
        ) : null}
      </head>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
        />
        <DarkModeProvider>
          {children}
        </DarkModeProvider>
      </body>
    </html>
  )
}
