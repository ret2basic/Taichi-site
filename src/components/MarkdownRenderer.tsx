import React from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter'
import solidity from 'react-syntax-highlighter/dist/cjs/languages/prism/solidity'
import rust from 'react-syntax-highlighter/dist/cjs/languages/prism/rust'
import json from 'react-syntax-highlighter/dist/cjs/languages/prism/json'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import ZoomableImage from './ZoomableImage'
import MetaMorphoQueueAnimation from './MetaMorphoQueueAnimation'
import { uniqueHeadingId } from '@/lib/headings'

SyntaxHighlighter.registerLanguage('solidity', solidity)
SyntaxHighlighter.registerLanguage('rust', rust)
SyntaxHighlighter.registerLanguage('json', json)

import 'katex/dist/katex.min.css'

interface MarkdownRendererProps {
  content: string
  className?: string
}

interface CodeProps {
  inline?: boolean
  className?: string
  children?: React.ReactNode
}

interface ImageProps {
  src?: string
  alt?: string
  title?: string
}

const DESMOS_EMBED_RE = /^https:\/\/www\.desmos\.com\/calculator\/[a-zA-Z0-9]+\?embed$/

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  const headingIds = new Map<string, number>()

  const getText = (value: React.ReactNode): string => {
    if (typeof value === 'string' || typeof value === 'number') return String(value)
    if (Array.isArray(value)) return value.map(getText).join('')
    if (React.isValidElement<{ children?: React.ReactNode }>(value)) return getText(value.props.children)
    return ''
  }

  const getHeadingId = (children: React.ReactNode) => uniqueHeadingId(getText(children), headingIds)

  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={
          {
            code({ inline, className, children, ...props }: CodeProps) {
              const match = /language-([\w-]+)/.exec(className || '')
              const language = match ? match[1] : ''

              if (!inline && language === 'metamorpho-queue') {
                return <MetaMorphoQueueAnimation />
              }

              if (!inline && language) {
                const codeContent = String(children)
                  .split('\n')
                  .map((line) => line.replace(/\s+$/, ''))
                  .filter((line, index, array) => {
                    if (line.trim() !== '') return true
                    const prevLine = array[index - 1]
                    const nextLine = array[index + 1]
                    return (
                      index > 0 &&
                      index < array.length - 1 &&
                      Boolean(prevLine && prevLine.trim() !== '') &&
                      Boolean(nextLine && nextLine.trim() !== '')
                    )
                  })
                  .join('\n')
                  .replace(/^\n+/, '')
                  .replace(/\n+$/, '')

                return (
                  <div className="relative my-6">
                    <div className="absolute right-2.5 top-2.5 border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[0.66rem] uppercase tracking-wider text-white/70">
                      {language}
                    </div>
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={language}
                      PreTag="pre"
                      tabIndex={0}
                      aria-label={`${language} code example`}
                      customStyle={{
                        margin: 0,
                        borderRadius: '2px',
                        fontSize: '0.84rem',
                        lineHeight: '1.6',
                        border: 'none',
                        outline: 'none',
                        backgroundImage: 'none',
                        boxShadow: 'none',
                      }}
                      codeTagProps={{
                        style: {
                          border: 'none',
                          outline: 'none',
                          backgroundImage: 'none',
                          boxShadow: 'none',
                        },
                      }}
                      {...props}
                    >
                      {codeContent}
                    </SyntaxHighlighter>
                  </div>
                )
              }

              return <code {...props}>{children}</code>
            },

            pre({ children }: React.ComponentPropsWithoutRef<'pre'>) {
              return <>{children}</>
            },

            img({ src, alt, title }: ImageProps) {
              if (!src) return null
              return <ZoomableImage src={src} alt={alt || ''} title={title} />
            },

            h1({ children, ...props }: React.ComponentPropsWithoutRef<'h1'>) {
              const id = getHeadingId(children)
              return (
                <h1 id={id} className="scroll-mt-24 group" {...props}>
                  <a href={`#${id}`} className="no-underline">
                    {children}
                    <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                      #
                    </span>
                  </a>
                </h1>
              )
            },

            h2({ children, ...props }: React.ComponentPropsWithoutRef<'h2'>) {
              const id = getHeadingId(children)
              return (
                <h2 id={id} className="scroll-mt-24 group" {...props}>
                  <a href={`#${id}`} className="no-underline">
                    {children}
                    <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                      #
                    </span>
                  </a>
                </h2>
              )
            },

            h3({ children, ...props }: React.ComponentPropsWithoutRef<'h3'>) {
              const id = getHeadingId(children)
              return (
                <h3 id={id} className="scroll-mt-24 group" {...props}>
                  <a href={`#${id}`} className="no-underline">
                    {children}
                    <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                      #
                    </span>
                  </a>
                </h3>
              )
            },

            blockquote({ children, ...props }: React.ComponentPropsWithoutRef<'blockquote'>) {
              return <blockquote {...props}>{children}</blockquote>
            },

            table({ children, ...props }: React.ComponentPropsWithoutRef<'table'>) {
              return (
                <div className="my-6 overflow-x-auto" role="region" aria-label="Scrollable data table" tabIndex={0}>
                  <table {...props}>{children}</table>
                </div>
              )
            },

            p({ children, ...props }: React.ComponentPropsWithoutRef<'p'>) {
              const childrenArray = React.Children.toArray(children)
              const hasBlockElement = childrenArray.some((child) => {
                if (!React.isValidElement<{ src?: unknown; href?: unknown }>(child)) return false
                const href = typeof child.props.href === 'string' ? child.props.href : ''
                return (
                  child.type === 'img' ||
                  child.props.src !== undefined ||
                  child.type === MetaMorphoQueueAnimation ||
                  DESMOS_EMBED_RE.test(href)
                )
              })

              if (hasBlockElement) {
                return (
                  <div className="my-5" {...props}>
                    {children}
                  </div>
                )
              }

              return <p {...props}>{children}</p>
            },

            a({ href, children, ...props }: React.ComponentPropsWithoutRef<'a'>) {
              if (href && DESMOS_EMBED_RE.test(href)) {
                return (
                  <figure className="my-6 border border-[var(--color-line)] bg-[var(--color-canvas)] p-3">
                    <iframe
                      src={href}
                      title={getText(children) || 'Interactive Desmos graph'}
                      className="mx-auto block h-[460px] w-full max-w-[540px] border border-[var(--color-line)] bg-white"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                    />
                    <figcaption className="mt-2 text-center font-mono text-xs text-[var(--color-faint)]">
                      {children}
                    </figcaption>
                  </figure>
                )
              }

              if (href?.startsWith('http')) {
                return (
                  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                    {children}
                  </a>
                )
              }

              return (
                <a href={href} {...props}>
                  {children}
                </a>
              )
            },
          } as unknown as Components
        }
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
