import { Fragment } from 'react'
import { cn } from '@/lib/utils'

/** A run of text; `em` runs render in the accent italic. */
export type Run = string | { em: string }

/**
 * Server-rendered word masks. Each word sits in its own clip and rises into place: on load
 * (`play="load"`, the hero) or as it scrolls into view (`play="view"`, CSS scroll timeline).
 * The words are real text in the HTML, so crawlers and no-JS readers see the full heading.
 */
export function SplitText({
  runs,
  play,
  className,
  as: Tag = 'h2',
  id,
}: {
  runs: Run[]
  play: 'load' | 'view'
  className?: string
  as?: 'h1' | 'h2' | 'p'
  id?: string
}) {
  let i = 0
  return (
    <Tag id={id} className={cn('split', play === 'load' ? 'split-load' : 'split-view', className)}>
      {runs.map((run, r) => {
        const em = typeof run !== 'string'
        const words = (em ? run.em : run).split(/\s+/).filter(Boolean)
        return (
          <Fragment key={r}>
            {words.map((word, k) => (
              <Fragment key={k}>
                <span className="w">
                  <span style={{ '--w': i++ } as React.CSSProperties} className={em ? 'text-accent italic' : undefined}>
                    {word}
                  </span>
                </span>{' '}
              </Fragment>
            ))}
          </Fragment>
        )
      })}
    </Tag>
  )
}
