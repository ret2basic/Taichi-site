'use client'

import React, { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useDarkMode } from '../lib/DarkModeContext'

export default function DarkModeToggle() {
  const [mounted, setMounted] = useState(false)
  const { isDarkMode, toggleDarkMode } = useDarkMode()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <button
      type="button"
      onClick={mounted ? toggleDarkMode : undefined}
      className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
      aria-label={mounted ? `Switch to ${isDarkMode ? 'light' : 'dark'} mode` : 'Toggle color theme'}
    >
      {mounted && isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  )
}
