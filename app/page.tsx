import { Hero } from '@/components/sections/hero'
import { Experience } from '@/components/sections/experience'
import { Work } from '@/components/sections/work'
import { Skills } from '@/components/sections/skills'
import { Credentials } from '@/components/sections/credentials'

// Guarantee: this route is fully prerendered, with no request-time rendering.
export const ensureStatic = 'navigation'

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <Skills />
      <Credentials />
    </>
  )
}
