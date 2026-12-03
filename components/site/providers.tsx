'use client'

import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { startSmoothScroll } from '@/lib/motion'

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => startSmoothScroll(), [])
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
