export interface ParsedHeading {
  id: string
  text: string
  level: number
}

export function headingTextFromMarkdown(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\\([\\`*_[\]{}()#+\-.!])/g, '$1')
    .replace(/\s+#+\s*$/, '')
    .trim()
}

export function slugifyHeading(value: string): string {
  return headingTextFromMarkdown(value)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9\s\u00c0-\u024f\u3400-\u9fff-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'section'
}

export function uniqueHeadingId(value: string, seen: Map<string, number>): string {
  const base = slugifyHeading(value)
  const count = seen.get(base) ?? 0
  seen.set(base, count + 1)
  return count === 0 ? base : `${base}-${count}`
}

export function extractMarkdownHeadings(markdown: string): ParsedHeading[] {
  const headings: ParsedHeading[] = []
  const seen = new Map<string, number>()
  let fence: string | null = null

  for (const line of markdown.split('\n')) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/)
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0]
      else if (fence === fenceMatch[1][0]) fence = null
      continue
    }
    if (fence) continue

    const match = line.match(/^(#{1,3})\s+(.+?)\s*$/)
    if (!match) continue

    const text = headingTextFromMarkdown(match[2])
    const id = uniqueHeadingId(text, seen)
    if (match[1].length >= 2) {
      headings.push({ id, text, level: match[1].length })
    }
  }

  return headings
}
