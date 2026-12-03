import Lenis from 'lenis'

let lenis: Lenis | null = null

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Inertial scrolling for mouse and trackpad only; touch keeps native momentum. Returns cleanup. */
export function startSmoothScroll() {
  if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return () => {}
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -72 } })
  let id = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    id = requestAnimationFrame(loop)
  }
  id = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -72 })
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

export function pauseScroll(paused: boolean) {
  if (paused) lenis?.stop()
  else lenis?.start()
}
