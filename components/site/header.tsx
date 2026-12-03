'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { outLinks, profile, sections } from '@/content/profile'
import { pauseScroll } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './theme'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const menuRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: the section crossing the upper third of the viewport is "current".
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive(null)
    window.addEventListener('scroll', top, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', top)
    }
  }, [])

  // The menu is a native popover (works before hydration); React only pauses smooth scroll.
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return
    const onToggle = (e: Event) => pauseScroll((e as ToggleEvent).newState === 'open')
    menu.addEventListener('toggle', onToggle)
    return () => menu.removeEventListener('toggle', onToggle)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-500',
          scrolled ? 'bg-background/88 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-md' : 'bg-transparent',
          'sheet-open:bg-background sheet-open:shadow-none',
        )}
      >
        <div className="page flex h-16 items-center justify-between gap-6">
          <a href="#top" className="group flex items-baseline gap-3">
            <span className="font-serif text-[1.35rem] leading-none tracking-[-0.02em]">{profile.name}</span>
            <span className="hidden text-xs text-subtle transition-colors group-hover:text-muted-foreground lg:inline">
              {profile.role}
            </span>
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {sections.map((s) => {
                const on = active === s.id
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={on ? 'location' : undefined}
                      className={cn(
                        'relative flex items-center gap-2 py-2 text-sm transition-colors',
                        on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-1.5 rounded-full bg-accent transition-[opacity,scale] duration-500 ease-[var(--ease-out-quint)]',
                          on ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                        )}
                      />
                      {s.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              popoverTarget="site-menu"
              className="relative inline-flex h-10 w-14 items-center justify-end overflow-hidden text-sm font-medium md:hidden"
              aria-label="Menu"
            >
              <span className="transition-transform duration-500 ease-[var(--ease-out-quint)] sheet-open:-translate-y-8">Menu</span>
              <span className="absolute right-0 translate-y-8 transition-transform duration-500 ease-[var(--ease-out-quint)] sheet-open:translate-y-0">
                Close
              </span>
            </button>
          </div>
        </div>

        {/* Reading progress: a hairline that fills across the header. */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
        />
      </header>

      {/* Outside <header>: its backdrop-filter would become the containing block and clip this. */}
      <nav ref={menuRef} id="site-menu" popover="auto" aria-label="Menu" className="site-menu md:hidden">
        <div className="page flex h-full flex-col justify-between pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="border-t border-line">
            {sections.map((s, i) => (
              <li key={s.id} style={{ '--i': i } as React.CSSProperties} className="border-b border-line">
                <a
                  href={`#${s.id}`}
                  onClick={() => menuRef.current?.hidePopover()}
                  className="flex items-center justify-between py-5 font-serif text-[2.6rem] leading-none tracking-[-0.025em]"
                >
                  {s.label}
                  <span aria-hidden="true" className="text-2xl text-subtle">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="grid gap-1 text-sm text-muted-foreground">
            <a href={`mailto:${profile.email}`} className="text-foreground">
              {profile.email}
            </a>
            {outLinks.length > 0 && (
              <span className="flex flex-wrap gap-x-5">
                {outLinks.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-foreground">
                    {l.label} ↗
                  </a>
                ))}
              </span>
            )}
            <span>{profile.location}</span>
          </div>
        </div>
      </nav>
    </>
  )
}
