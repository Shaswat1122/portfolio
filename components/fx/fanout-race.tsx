'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { RotateCcw } from 'lucide-react'
import { useHydrated } from '@/lib/use-hydrated'

/**
 * TLSCentral's reporting, before and after, as a race on one time axis. The Windows Scheduler
 * runs six jobs back to back; Durable Functions fans them out, runs them together and fans the
 * results back in. Plays when scrolled into view; the server renders the finished state.
 * Scale follows the résumé's 95% runtime cut (the "after" lane ends at 5% of the axis).
 */

const W = 560
const JOBS = 6
const GAP = 4
const SEQ = (W - GAP * (JOBS - 1)) / JOBS
const ORCH = 4
const PAR = W * 0.05 - ORCH * 2 - 4 // fan-out + activities + fan-in = 5% of the axis
const PAR_X = ORCH + 2
const AFTER_END = W * 0.05
const DURATION = 4.2

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function FanoutRace() {
  const ref = useRef<HTMLDivElement>(null)
  const hydrated = useHydrated()
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [t, setT] = useState(1)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!hydrated || reduced || !inView) return
    const c = animate(0, 1, { duration: DURATION, ease: 'linear', onUpdate: setT })
    return () => c.stop()
  }, [hydrated, reduced, inView, run])

  const x = t * W
  const afterDone = x >= AFTER_END
  const beforeDone = t >= 1

  return (
    <div ref={ref}>
      <svg viewBox={`0 0 ${W} 300`} role="img" aria-labelledby="race-title" className="h-auto w-full overflow-visible">
        <title id="race-title">
          Six reporting jobs run one after another on Windows Scheduler, and in parallel on Durable Functions, finishing in 5% of the time.
        </title>

        {/* Before */}
        <text x={0} y={14} className="fill-subtle text-[10.5px] font-semibold tracking-[0.08em]">
          BEFORE · WINDOWS SCHEDULER
        </text>
        {Array.from({ length: JOBS }, (_, i) => {
          const start = i * (SEQ + GAP)
          const fill = clamp(x - start, 0, SEQ)
          return (
            <g key={i}>
              <rect x={start} y={26} width={SEQ} height={30} rx={2} className="fill-muted stroke-line-strong" strokeWidth={1} />
              <rect x={start} y={26} width={fill} height={30} rx={2} className="fill-foreground/80" />
              <text x={start + 10} y={45} className={fill > 30 ? 'fill-background text-[11px]' : 'fill-muted-foreground text-[11px]'}>
                Job {i + 1}
              </text>
            </g>
          )
        })}
        <text x={W} y={76} textAnchor="end" className={beforeDone ? 'fill-foreground text-[11px] font-medium' : 'fill-transparent text-[11px]'}>
          Done
        </text>

        {/* After */}
        <text x={0} y={112} className="fill-subtle text-[10.5px] font-semibold tracking-[0.08em]">
          AFTER · DURABLE FUNCTIONS, FAN-OUT / FAN-IN
        </text>
        <rect x={0} y={124} width={ORCH} height={140} rx={1} className="fill-foreground" />
        {Array.from({ length: JOBS }, (_, i) => {
          const y = 126 + i * 23
          const fill = clamp(x - PAR_X, 0, PAR)
          return (
            <g key={i}>
              <path d={`M${ORCH} 194 C ${PAR_X} 194, ${ORCH} ${y + 8}, ${PAR_X} ${y + 8}`} className="fill-none stroke-subtle" strokeWidth={0.75} />
              <rect x={PAR_X} y={y} width={PAR} height={16} rx={1.5} className="fill-accent/20" />
              <rect x={PAR_X} y={y} width={fill} height={16} rx={1.5} className="fill-accent" />
            </g>
          )
        })}
        <rect x={PAR_X + PAR + 2} y={124} width={ORCH} height={140} rx={1} className="fill-foreground" />
        <g className={afterDone ? 'opacity-100 transition-opacity duration-500' : 'opacity-0'}>
          <path d={`M${AFTER_END + 6} 194 H ${AFTER_END + 26}`} className="stroke-accent" strokeWidth={1} />
          <text x={AFTER_END + 32} y={190} className="fill-accent font-serif text-[16px] italic">
            Done, in 5% of the time
          </text>
          <text x={AFTER_END + 32} y={208} className="fill-subtle text-[11px]">
            the same six jobs, run together
          </text>
        </g>

        {/* Time axis + cursor */}
        <path d={`M0 286 H ${W}`} className="stroke-foreground" strokeWidth={1} />
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <path key={p} d={`M${p * W} 282 V 290`} className="stroke-foreground" strokeWidth={1} />
        ))}
        <text x={W} y={300} textAnchor="end" className="fill-subtle text-[10.5px]">
          time →
        </text>
        {t < 1 && <path d={`M${x} 20 V 290`} className="stroke-accent" strokeWidth={1} strokeDasharray="2 3" />}
      </svg>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-3 text-sm">
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">−95%</span> runtime after the move to Durable Functions.
        </p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          disabled={!hydrated || !!reduced}
          className="group inline-flex h-10 shrink-0 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
        >
          <RotateCcw className="size-3.5 transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true" />
          Replay
        </button>
      </div>
    </div>
  )
}
