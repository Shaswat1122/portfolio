'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { useHydrated } from '@/lib/use-hydrated'

/**
 * A number that counts up once it scrolls into view. The server renders the final value, so the
 * real figure is in the HTML; the count starts from zero only after hydration.
 */
export function CountUp({ to, prefix = '', suffix = '', duration = 1.6 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const hydrated = useHydrated()
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const [value, setValue] = useState<number | null>(null)

  useEffect(() => {
    if (!hydrated || reduced || !inView) return
    const controls = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [hydrated, reduced, inView, to, duration])

  const shown = hydrated && !reduced ? (value ?? 0) : to
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">
        {prefix}
        {to}
        {suffix}
      </span>
      <span aria-hidden="true">
        {prefix}
        {shown}
        {suffix}
      </span>
    </span>
  )
}
