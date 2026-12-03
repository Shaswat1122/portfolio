'use client'

import { useCallback, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '@/lib/utils'

export type Theme = 'light' | 'dark'
const KEY = 'theme'

/**
 * Inlined in <head>: sets the theme before first paint (stored choice, else the OS setting), and
 * handles taps on `[data-theme-toggle]` until React hydrates it, so the toggle works without JS.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-theme-toggle]');if(!b||b.dataset.ready)return;var n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('${KEY}',n)}catch(_){}})})()`

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'light' as Theme)

  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* storage blocked: the theme still applies for this visit */
      }
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) return apply()
    document.startViewTransition(() => flushSync(apply))
  }, [])

  return { theme, toggle }
}

/** A labelled switch: "Paper" / "Ink", with a sliding knob. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      data-theme-toggle
      ref={(el) => {
        if (el) el.dataset.ready = '1'
      }}
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      className={cn(
        'group relative inline-flex h-10 items-center gap-2.5 px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground',
        className,
      )}
    >
      <span className="relative inline-flex h-[18px] w-8 items-center rounded-full border border-line-strong transition-colors group-hover:border-foreground/50">
        <span className="absolute left-[3px] size-2.5 rounded-full bg-foreground transition-transform duration-500 ease-[var(--ease-out-quint)] dark:translate-x-[13px] dark:bg-accent" />
      </span>
      <span className="relative hidden w-9 overflow-hidden text-left sm:inline-block" aria-hidden="true">
        <span className="block transition-transform duration-500 ease-[var(--ease-out-quint)] dark:-translate-y-full">Paper</span>
        <span className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[var(--ease-out-quint)] dark:-translate-y-full">
          Ink
        </span>
      </span>
    </button>
  )
}
