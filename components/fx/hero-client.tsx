'use client'

import dynamic from 'next/dynamic'

// Pure decoration: load after hydration so it never competes with the LCP heading.
export const HeroCanvas = dynamic(() => import('./pipeline-canvas').then((m) => m.PipelineCanvas), { ssr: false })
