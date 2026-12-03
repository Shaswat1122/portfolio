'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * DCGONE's medallion lake. Four file sources feed Bronze → Silver → Gold. Hover or focus a layer
 * to read what happens there. Strokes draw in on a CSS view timeline (progressive: fully drawn
 * without support); records travel the wires.
 */

const SOURCES = ['Shipments', 'Jobs', 'Customers', 'Payments'] as const
const SRC_Y = [56, 126, 196, 266]
const TOP = 30
const H = 270
const W = 100
const MID = TOP + H / 2

const LAYERS = [
  { id: 'bronze', x: 196, name: 'Bronze', note: 'Raw shipment, job, customer and payment files land as they arrive.' },
  { id: 'silver', x: 326, name: 'Silver', note: 'Records are validated and cleansed, with schema drift handled on the way in.' },
  { id: 'gold', x: 456, name: 'Gold', note: 'Modelled for analytics with Parquet and DuckDB, then loaded into Azure SQL.' },
] as const
type LayerId = (typeof LAYERS)[number]['id']
const FILL: Record<LayerId, string> = { bronze: 'fill-bronze', silver: 'fill-silver', gold: 'fill-gold' }

const scatter = Array.from({ length: 28 }, (_, i) => ({ x: 206 + ((i * 5) % 9) * 9, y: 46 + ((i * 53) % 238), o: 0.35 + (i % 3) * 0.22 }))
const grid = Array.from({ length: 20 }, (_, i) => ({ x: 343 + (i % 4) * 18, y: 70 + Math.floor(i / 4) * 44 }))
const bars = [118, 176, 92, 214, 150]
const wirePath = (y: number) => `M128 ${y} C 162 ${y}, 162 ${MID}, 196 ${MID}`

export function Medallion() {
  const [active, setActive] = useState<LayerId | null>(null)
  const current = LAYERS.find((l) => l.id === active)

  return (
    <div className="fig-timeline">
      <svg viewBox="0 0 572 340" role="group" aria-labelledby="medallion-title" className="h-auto w-full overflow-visible">
        <title id="medallion-title">Four file sources flow into Bronze, Silver and Gold layers.</title>

        {SOURCES.map((s, i) => (
          <g key={s} className="fig-pop" style={{ '--k': i } as React.CSSProperties}>
            <path
              d={`M16 ${SRC_Y[i]! - 18}h20l8 8v28h-28Z M36 ${SRC_Y[i]! - 18}v8h8`}
              className="fill-surface stroke-muted-foreground"
              strokeWidth={1}
            />
            <text x={54} y={SRC_Y[i]! + 4} className="fill-muted-foreground text-[12px]">
              {s}
            </text>
          </g>
        ))}

        {SRC_Y.map((y) => (
          <path key={y} d={wirePath(y)} pathLength={1} className="fig-draw fill-none stroke-subtle" strokeWidth={1} />
        ))}
        {LAYERS.slice(0, 2).map((l, i) => (
          <path key={l.id} d={`M${l.x + W} ${MID} H ${LAYERS[i + 1]!.x}`} pathLength={1} className="fig-draw fill-none stroke-subtle" strokeWidth={1} />
        ))}

        {LAYERS.map((l, i) => {
          const dim = active && active !== l.id
          return (
            <g
              key={l.id}
              tabIndex={0}
              role="button"
              aria-pressed={active === l.id}
              aria-label={`${l.name} layer: ${l.note}`}
              onPointerEnter={() => setActive(l.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(l.id)}
              onBlur={() => setActive(null)}
              className={cn('cursor-default outline-none transition-opacity duration-300', dim && 'opacity-35')}
            >
              <rect x={l.x - 6} y={TOP - 6} width={W + 12} height={H + 40} fill="transparent" />
              <rect
                x={l.x}
                y={TOP}
                width={W}
                height={H}
                rx={3}
                pathLength={1}
                className={cn('fig-draw fill-none transition-colors', active === l.id ? 'stroke-foreground' : 'stroke-line-strong')}
                strokeWidth={1}
              />
              <rect x={l.x} y={TOP} width={W} height={3} className={cn('fig-pop', FILL[l.id])} style={{ '--k': 4 + i } as React.CSSProperties} />
              <text x={l.x} y={TOP + H + 24} className="fig-pop fill-foreground font-serif text-[15px]" style={{ '--k': 4 + i } as React.CSSProperties}>
                {l.name}
              </text>
            </g>
          )
        })}

        <g className={cn('pointer-events-none transition-opacity duration-300', active && active !== 'bronze' && 'opacity-35')}>
          {scatter.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={7} height={7} className="fig-pop fill-bronze" fillOpacity={p.o} style={{ '--k': 6 + (i % 6) } as React.CSSProperties} />
          ))}
        </g>
        <g className={cn('pointer-events-none transition-opacity duration-300', active && active !== 'silver' && 'opacity-35')}>
          {grid.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={9} height={9} className="fig-pop fill-silver" style={{ '--k': 8 + Math.floor(i / 4) } as React.CSSProperties} />
          ))}
        </g>
        <g className={cn('pointer-events-none transition-opacity duration-300', active && active !== 'gold' && 'opacity-35')}>
          {bars.map((h, i) => (
            <rect key={i} x={469 + i * 16} y={TOP + H - 16 - h} width={10} height={h} className="fig-pop fill-gold" style={{ '--k': 10 + i } as React.CSSProperties} />
          ))}
        </g>

        {[0, 3].map((s, i) => (
          <circle key={s} r={3} className="fig-packet fill-accent">
            <animateMotion
              dur="2.8s"
              begin={`${i * 1.4}s`}
              repeatCount="indefinite"
              path={`${wirePath(SRC_Y[s]!)} H ${LAYERS[0].x + W} M${LAYERS[0].x + W} ${MID} H ${LAYERS[1].x} M${LAYERS[1].x + W} ${MID} H ${LAYERS[2].x}`}
            />
          </circle>
        ))}
      </svg>

      <p className="mt-5 min-h-[3rem] border-t border-line pt-3 text-sm text-muted-foreground" aria-live="polite">
        {current ? (
          <>
            <span className="font-medium text-foreground">{current.name}.</span> {current.note}
          </>
        ) : (
          <span className="text-subtle">Hover or tab through the layers to see what each one does.</span>
        )}
      </p>
    </div>
  )
}
