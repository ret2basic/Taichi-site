import type { Metadata } from 'next'

export const SITE_URL = 'https://taichiaudit.com'
export const SITE_NAME = 'Taichi Audit Group'
export const SITE_DESCRIPTION =
  'Independent multi-VM protocol security audits and source-level research across EVM, Move, Solana, CosmWasm, Rust and ZK.'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = title + ' — ' + SITE_NAME
  return {
    title,
    description,
    alternates: { canonical: path, types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: ['/og-image.png'],
    },
  }
}
