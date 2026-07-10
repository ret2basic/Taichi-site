import React from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter'
import solidity from 'react-syntax-highlighter/dist/cjs/languages/prism/solidity'
import rust from 'react-syntax-highlighter/dist/cjs/languages/prism/rust'
import json from 'react-syntax-highlighter/dist/cjs/languages/prism/json'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism'
import ZoomableImage from './ZoomableImage'
import MetaMorphoQueueAnimation from './MetaMorphoQueueAnimation'
import { uniqueHeadingId } from '@/lib/headings'

// Register only the languages used in blog posts
SyntaxHighlighter.registerLanguage('solidity', solidity)
SyntaxHighlighter.registerLanguage('rust', rust)
SyntaxHighlighter.registerLanguage('json', json)

// Import KaTeX CSS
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
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={{
          // Custom code block renderer
          code({ inline, className, children, ...props }: CodeProps) {
            const match = /language-(\w+)/.exec(className || '')
            const language = match ? match[1] : ''
            
            if (!inline && language) {
              // Clean up the code content more aggressively
              const codeContent = String(children)
                .split('\n')                                    // Split into lines
                .map(line => line.replace(/\s+$/, ''))          // Remove trailing spaces from each line
                .filter((line, index, array) => {              // Remove unnecessary blank lines
                  // Keep the line if it's not empty
                  if (line.trim() !== '') return true;
                  
                  // For empty lines, only keep if:
                  // - It's not at the start or end
                  // - The previous and next lines are not also empty
                  const prevLine = array[index - 1];
                  const nextLine = array[index + 1];
                  
                  return index > 0 && 
                         index < array.length - 1 && 
                         prevLine && prevLine.trim() !== '' && 
                         nextLine && nextLine.trim() !== '';
                })
                .join('\n')
                .replace(/^\n+/, '')                            // Remove leading newlines
                .replace(/\n+$/, '');                           // Remove trailing newlines
              
              return (
                <div className="relative">
                  <div className="absolute right-2 top-2 rounded border border-white/10 bg-black/40 px-2 py-1 font-mono text-[0.68rem] uppercase text-white/65 backdrop-blur-sm">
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
                      borderRadius: '0.5rem',
                      fontSize: '0.875rem',
                      lineHeight: '1.5',
                      border: 'none',
                      outline: 'none',
                      textDecoration: 'none',
                      backgroundImage: 'none',
                      boxShadow: 'none',
                    }}
                    codeTagProps={{
                      style: {
                        textDecoration: 'none',
                        border: 'none',
                        outline: 'none',
                        backgroundImage: 'none',
                        boxShadow: 'none',
                      }
                    }}
                    {...props}
                  >
                    {codeContent}
                  </SyntaxHighlighter>
                </div>
              )
            }
            
            return (
              <code {...props}>
                {children}
              </code>
            )
          },

          // SyntaxHighlighter already emits the single semantic <pre>.
          // Removing ReactMarkdown's wrapper avoids invalid nested pre elements.
          pre({ children }: React.ComponentPropsWithoutRef<'pre'>) {
            return <>{children}</>
          },
          
          // Custom image renderer with Next.js Image
          img({ src, alt, title }: ImageProps) {
            if (!src) return null
            
            // Return the ZoomableImage component directly
            // The paragraph renderer will handle wrapping appropriately
            return (
              <ZoomableImage
                src={src}
                alt={alt || ''}
                title={title}
              />
            )
          },
          
          // Custom heading renderer with anchor links
          h1({ children, ...props }: React.ComponentPropsWithoutRef<'h1'>) {
            const id = getHeadingId(children)
            return (
              <h1 id={id} className="scroll-mt-16 group" {...props}>
                <a href={`#${id}`} className="no-underline">
                  {children}
                  <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">#</span>
                </a>
              </h1>
            )
          },
          
          h2({ children, ...props }: React.ComponentPropsWithoutRef<'h2'>) {
            const id = getHeadingId(children)
            return (
              <h2 id={id} className="scroll-mt-16 group" {...props}>
                <a href={`#${id}`} className="no-underline">
                  {children}
                  <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">#</span>
                </a>
              </h2>
            )
          },
          
          h3({ children, ...props }: React.ComponentPropsWithoutRef<'h3'>) {
            const id = getHeadingId(children)
            return (
              <h3 id={id} className="scroll-mt-16 group" {...props}>
                <a href={`#${id}`} className="no-underline">
                  {children}
                  <span className="ml-2 text-[var(--color-accent)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">#</span>
                </a>
              </h3>
            )
          },
          
          // Custom blockquote renderer
          blockquote({ children, ...props }: React.ComponentPropsWithoutRef<'blockquote'>) {
            return (
              <blockquote {...props}>
                {children}
              </blockquote>
            )
          },
          
          // Custom table renderer
          table({ children, ...props }: React.ComponentPropsWithoutRef<'table'>) {
            return (
              <div className="my-6 overflow-x-auto" role="region" aria-label="Scrollable data table" tabIndex={0}>
                <table {...props}>
                  {children}
                </table>
              </div>
            )
          },
          
          // Custom paragraph renderer to handle images properly
          p({ children, ...props }: React.ComponentPropsWithoutRef<'p'>) {
            // Check if children contains an img element or a block-level custom component
            const childrenArray = React.Children.toArray(children)
            const hasBlockElement = childrenArray.some((child) => {
              if (!React.isValidElement<{ src?: unknown }>(child)) return false

              return (
                child.type === 'img' ||
                child.props.src !== undefined ||
                child.type === MetaMorphoQueueAnimation
              )
            })

            // If paragraph contains a block element, render as div to avoid invalid HTML
            if (hasBlockElement) {
              return <div className="my-4" {...props}>{children}</div>
            }

            // Normal paragraph
            return <p {...props}>{children}</p>
          },
          
          // Custom animation embeds
          'metamorpho-queue-animation'() {
            return <MetaMorphoQueueAnimation />
          },

          // Custom link renderer
          a({ href, children, ...props }: React.ComponentPropsWithoutRef<'a'>) {
            // External links
            if (href?.startsWith('http')) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...props}
                >
                  {children}
                </a>
              )
            }
            
            // Internal links
            return (
              <a
                href={href}
                {...props}
              >
                {children}
              </a>
            )
          },
        } as unknown as Components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
