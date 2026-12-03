'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Copies the address; falls back to a mailto link if the clipboard is unavailable. */
export function CopyEmail({ email, className, children }: { email: string; className?: string; children?: React.ReactNode }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        } catch {
          window.location.href = `mailto:${email}`
        }
      }}
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
    >
      {children ?? <span>{email}</span>}
      <span className="relative inline-flex size-4 items-center justify-center" aria-hidden="true">
        <Copy className={cn('absolute size-4 transition-all duration-300', copied ? 'scale-50 opacity-0' : 'opacity-60 group-hover:opacity-100')} />
        <Check className={cn('absolute size-4 text-accent transition-all duration-300', copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0')} />
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
