'use client'

import { useLayoutEffect, useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'

/** A vertical rule that fills as its enclosing section scrolls past. Decorative. */
export function ScrollRule() {
  const ref = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement | null>(null)
  // Declared before useScroll so the target is set before motion reads it.
  useLayoutEffect(() => {
    section.current = ref.current?.closest('section') ?? null
  }, [])
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 60%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })
  return (
    <div ref={ref} aria-hidden="true" className="relative mt-8 hidden h-64 w-px bg-line lg:block">
      <motion.div className="absolute inset-0 origin-top bg-accent" style={{ scaleY: fill }} />
    </div>
  )
}
