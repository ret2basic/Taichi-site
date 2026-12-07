# Taichi Audit Group

Public website and security research archive for Taichi Audit Group.

## Design principles

Start from first principles and intuition. Pick a real task, such as checking a finding or requesting an audit. Identify the facts the visitor needs, follow the path they would naturally take, and try it with real content on a phone and a desktop. For this site, a protocol team should be able to identify the review scope, inspect a published finding and contact the researchers. The vault example lets readers test the same reasoning against a deposit with a known outcome.

## What is included

- A published audit excerpt, links to the team’s reports, and a working vault accounting example
- Dedicated service, selected-work, and audit-intake pages that keep the commercial journey on-domain
- Searchable research index with category filters and shareable query parameters
- Markdown research articles with math, syntax highlighting, stable heading anchors, table of contents, reading progress, image lightboxes, and series navigation
- Dedicated Morpho Internals and Solana Security series indexes
- Light and dark themes, responsive navigation, keyboard support, RSS, sitemap, robots metadata, Open Graph imagery, and JSON-LD

## Stack

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS
- Markdown via `react-markdown`, GFM, KaTeX, and Prism syntax highlighting

## Local development

```bash
npm ci
npm run dev
```

The development server runs at `http://localhost:8080`.

Production verification:

```bash
npx tsc --noEmit
npm run build
npm start
```

## Content

Research articles live in `content/blog/*.md`. Each filename must match its frontmatter `slug`.

Required frontmatter:

```yaml
title: "Article title"
slug: "article-slug"
excerpt: "Concise article summary"
author: "Author name"
date: "2026-01-01"
readTime: "15 min read"
category: "Security"
tags: ["Tag one", "Tag two"]
featured: false
image: "/images/blog/cover.jpg"
```

Shared links and team figures are maintained in `src/lib/constants.ts`. The homepage and work page share the per-report findings in `src/lib/reports.ts`. Check figures against the [team portfolio](https://github.com/TaiChiAuditGroup/Portfolio).

## Environment

Copy `env.example` to `.env.local` when analytics are required. Umami is enabled only when both `NEXT_PUBLIC_UMAMI_URL` and `NEXT_PUBLIC_UMAMI_WEBSITE_ID` are present.

## Deployment

`next.config.js` emits a standalone Next.js build. The included PM2 configuration runs the production server on port 8080.
