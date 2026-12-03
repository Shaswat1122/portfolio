'use client'

import { useEffect, useRef } from 'react'
import { reducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

/**
 * A data pipeline, drawn live: dozens of scattered sources converge through three gates
 * (ingest → validate → serve) into one clean stream. Records travel the curves; some fail
 * validation and drop out. The cursor is an inspection lens: records near it slow down,
 * grow, and show the file type they came from.
 */

type Curve = { y0: number; y1: number; c: number }
type Rec = { k: number; t: number; v: number; bad: boolean; kind: number }

const GATES = [
  { x: 0.3, label: 'Ingest' },
  { x: 0.58, label: 'Validate' },
  { x: 0.84, label: 'Serve' },
] as const
const KINDS = ['CSV', 'JSON', 'XML', 'Parquet'] as const
const N = 44
const LENS = 90

const readVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export function PipelineCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = reducedMotion()
    let w = 0
    let h = 0
    let frame = 0
    let running = false
    let c = { fg: '', accent: '', reject: '', bg: '' }
    const family = getComputedStyle(document.body).fontFamily
    const pointer = { x: -1e4, y: -1e4, on: false }

    const curves: Curve[] = Array.from({ length: N }, (_, i) => {
      const f = i / (N - 1)
      return { y0: 0.07 + 0.86 * f + Math.sin(i * 12.9898) * 0.012, y1: 0.5 + (f - 0.5) * 0.075, c: 0.32 + ((i * 7) % 11) / 55 }
    })
    const spawn = (t = 0): Rec => ({
      k: Math.floor(Math.random() * N),
      t,
      v: 0.0012 + Math.random() * 0.0013,
      bad: Math.random() < 0.13,
      kind: Math.floor(Math.random() * KINDS.length),
    })
    const recs: Rec[] = Array.from({ length: 96 }, () => spawn(Math.random()))

    // Cubic with control points sharing the start/end y, so the curves leave and arrive flat.
    const at = (cv: Curve, t: number) => {
      const mt = 1 - t
      const x1 = w * cv.c
      const x2 = w * (cv.c + 0.2)
      const y0 = cv.y0 * h
      const y3 = cv.y1 * h
      return {
        x: 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t ** 3 * w,
        y: mt ** 3 * y0 + 3 * mt * mt * t * y0 + 3 * mt * t * t * y3 + t ** 3 * y3,
      }
    }

    const loadColors = () => {
      c = { fg: readVar('--fg'), accent: readVar('--accent'), reject: readVar('--reject'), bg: readVar('--bg') }
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawField = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.font = `600 10px ${family}`
      ctx.textAlign = 'center'
      for (const g of GATES) {
        const x = g.x * w
        ctx.strokeStyle = `oklch(${c.fg} / 0.14)`
        ctx.setLineDash([2, 5])
        ctx.beginPath()
        ctx.moveTo(x, 26)
        ctx.lineTo(x, h - 6)
        ctx.stroke()
        ctx.setLineDash([])
        ctx.fillStyle = `oklch(${c.fg} / 0.5)`
        ctx.fillText(g.label.toUpperCase(), x, 12)
      }
      for (const cv of curves) {
        const g = ctx.createLinearGradient(0, 0, w, 0)
        g.addColorStop(0, `oklch(${c.fg} / 0.05)`)
        g.addColorStop(0.62, `oklch(${c.fg} / 0.13)`)
        g.addColorStop(1, `oklch(${c.accent} / 0.42)`)
        ctx.strokeStyle = g
        ctx.lineWidth = 1
        ctx.beginPath()
        for (let s = 0; s <= 56; s++) {
          const p = at(cv, s / 56)
          if (s) ctx.lineTo(p.x, p.y)
          else ctx.moveTo(p.x, p.y)
        }
        ctx.stroke()
      }
    }

    const draw = () => {
      drawField()
      const gate = GATES[1].x
      const lensed: { x: number; y: number; r: Rec }[] = []

      for (const r of recs) {
        const cv = curves[r.k]!
        const here = at(cv, r.t)
        const d = pointer.on ? Math.hypot(pointer.x - here.x, pointer.y - here.y) : Infinity
        const near = d < LENS
        if (!reduced) r.t += near ? r.v * 0.25 : r.v
        if (r.t >= 1 || (r.bad && r.t > gate + 0.06)) Object.assign(r, spawn())

        const p = at(cv, r.t)
        let a = Math.min(1, r.t * 9)
        let size = near ? 2.6 : 1.6
        const failing = r.bad && r.t > gate - 0.01
        if (failing && r.t > gate) {
          const k = (r.t - gate) / 0.06
          a *= 1 - k
          size += k * 3
        }
        const col = failing ? c.reject : r.t > 0.84 || near ? c.accent : c.fg
        ctx.fillStyle = `oklch(${col} / ${a * (col === c.fg ? 0.55 : 0.92)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fill()
        if (near) lensed.push({ ...p, r })
      }

      if (pointer.on) {
        ctx.strokeStyle = `oklch(${c.accent} / 0.35)`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, LENS, 0, Math.PI * 2)
        ctx.stroke()
        ctx.font = `500 10px ${family}`
        ctx.textAlign = 'left'
        for (const { x, y, r } of lensed.slice(0, 7)) {
          const label = r.bad && r.t > gate - 0.02 ? 'rejected' : KINDS[r.kind]!
          const tw = ctx.measureText(label).width
          ctx.fillStyle = `oklch(${c.bg} / 0.9)`
          ctx.fillRect(x + 6, y - 15, tw + 8, 14)
          ctx.fillStyle = r.bad && r.t > gate - 0.02 ? `oklch(${c.reject})` : `oklch(${c.fg} / 0.85)`
          ctx.fillText(label, x + 10, y - 5)
        }
      }

      if (running && !reduced) frame = requestAnimationFrame(draw)
    }

    const start = () => {
      if (running || reduced) return
      running = true
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.on = e.pointerType === 'mouse' && pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height
      if (reduced) draw()
    }

    loadColors()
    resize()
    draw()

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting && !document.hidden ? start() : stop()))
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const mo = new MutationObserver(() => {
      loadColors()
      if (reduced) draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={cn('block h-full w-full', className)} />
}
