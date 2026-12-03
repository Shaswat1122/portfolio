import { SplitText, type Run } from '@/components/ui/split-text'
import { cn } from '@/lib/utils'

/**
 * Section scaffold: a narrow label column (sticky on desktop) and a content column, ruled
 * above. `aside` renders under the label, e.g. a scroll rule.
 */
export function Section({
  id,
  label,
  title,
  intro,
  aside,
  children,
  className,
}: {
  id: string
  label: string
  title: Run[]
  intro?: React.ReactNode
  aside?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('page scroll-mt-16', className)}>
      <div className="grid gap-8 border-t border-line py-20 sm:py-28 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 lg:py-36">
        <div className="relative lg:self-stretch">
          <div className="lg:sticky lg:top-28">
            <p className="label">{label}</p>
            {aside}
          </div>
        </div>
        <div className="min-w-0">
          <SplitText id={`${id}-title`} runs={title} play="view" className="text-heading max-w-[19ch]" />
          {intro && <div className="wipe mt-6 max-w-[60ch] text-lede text-muted-foreground">{intro}</div>}
          {children}
        </div>
      </div>
    </section>
  )
}
