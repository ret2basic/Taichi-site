import React from 'react'
import { Shield } from 'lucide-react'
import BrandMark from './BrandMark'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  className?: string
}

export default function LoadingSpinner({ 
  size = 'md', 
  text = 'Loading...', 
  className = '' 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative">
        <div className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-[var(--color-line)] border-t-[var(--color-accent)]`} />
        <Shield className={`absolute inset-0 ${sizeClasses[size]} text-[var(--color-accent)] opacity-50`} />
      </div>
      {text && (
        <p className={`mt-2 text-[var(--color-muted)] ${textSizeClasses[size]}`}>
          {text}
        </p>
      )}
    </div>
  )
}

// Full page loading component
export function FullPageLoading({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-canvas)]">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <BrandMark className="mr-3 h-12 w-12 text-[var(--color-ink)]" />
          <span className="text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-ink)]">Taichi Audit</span>
        </div>
        <LoadingSpinner size="lg" text={text} />
      </div>
    </div>
  )
}

// Button loading state
export function ButtonLoading({ 
  loading, 
  children, 
  className = '', 
  ...props 
}: { 
  loading: boolean
  children: React.ReactNode
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button 
      className={`relative ${className} ${loading ? 'cursor-not-allowed opacity-70' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <span className={loading ? 'opacity-0' : 'opacity-100'}>
        {children}
      </span>
    </button>
  )
}
