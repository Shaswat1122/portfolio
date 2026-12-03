'use client'

import { ArrowUp } from 'lucide-react'
import { scrollToTop } from '@/lib/motion'

export function BackToTop() {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault()
        scrollToTop()
      }}
      className="group inline-flex h-10 items-center gap-1.5 transition-colors hover:text-background dark:hover:text-foreground"
    >
      Back to top
      <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
    </a>
  )
}
