import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { certifications, experience, profile } from '@/content/profile'
import { HeroCanvas } from '@/components/fx/hero-client'
import { SplitText } from '@/components/ui/split-text'
import { CountUp } from '@/components/ui/count-up'
import { CopyEmail } from '@/components/ui/copy-email'

const d = (ms: number) => ({ '--d': ms }) as React.CSSProperties

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip pt-[calc(4rem+env(safe-area-inset-top))]">
      <div className="page">
        <div className="grid min-h-[calc(100svh-4rem)] grid-rows-[1fr_auto] gap-14 pt-12 sm:pt-16 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Copy */}
            <div className="lg:col-span-7">
              <p className="enter label flex flex-wrap items-center gap-x-4 gap-y-2" style={d(0)}>
                <span className="text-foreground">{profile.name}</span>
                <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
                <span>{profile.role}</span>
              </p>

              <SplitText
                as="h1"
                id="hero-title"
                play="load"
                className="mt-8 text-hero [font-variation-settings:'opsz'_60]"
                runs={['Data platforms and backend services, built on', { em: 'Microsoft Azure.' }]}
              />

              <p className="enter mt-8 max-w-[52ch] text-lede text-muted-foreground" style={d(150)}>
                {profile.summary}
              </p>

              <div className="enter mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(300)}>
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-3 rounded-[3px] bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Selected work
                  <ArrowRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-1" aria-hidden="true" />
                </a>
                {profile.links.resume && (
                  <a
                    href={profile.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-12 items-center gap-2 rounded-[3px] border border-line-strong px-5 text-sm font-medium transition-colors hover:border-foreground"
                  >
                    Résumé
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span className="sr-only">(PDF, opens in a new tab)</span>
                  </a>
                )}
                <CopyEmail email={profile.email} className="link-sweep text-sm font-medium" />
              </div>
            </div>

            {/* Live pipeline */}
            <figure className="enter lg:col-span-5" style={d(500)}>
              <div className="relative aspect-[1/0.95] w-full" aria-hidden="true" data-decorative="">
                <HeroCanvas />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-subtle">
                <span className="max-w-[38ch]">Many raw sources in, one clean stream out. Hover to inspect records.</span>
                <span className="flex items-center gap-4" aria-hidden="true">
                  <span className="flex items-center gap-1.5"><i className="size-1.5 rounded-full bg-foreground/60" />record</span>
                  <span className="flex items-center gap-1.5"><i className="size-1.5 rounded-full bg-reject" />rejected</span>
                  <span className="flex items-center gap-1.5"><i className="size-1.5 rounded-full bg-accent" />served</span>
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Figures */}
          <dl className="enter grid border-t border-foreground pb-10 sm:grid-cols-3" style={d(700)}>
            <Figure label="Reporting job runtime" before="Windows Scheduler" after="Durable Functions" afterWidth={5}>
              <CountUp prefix="−" to={95} suffix="%" />
            </Figure>
            <Figure label="Reporting query time" before="Before tuning" after="After tuning" afterWidth={9} note="Bar lengths are illustrative">
              Hours → minutes
            </Figure>
            <div className="border-line pt-6 sm:border-l sm:pl-8">
              <dt className="label">Microsoft certified</dt>
              <dd className="mt-5 grid gap-4">
                {certifications.map((c) => (
                  <p key={c.code}>
                    <span className="block font-serif text-[2rem] leading-none tracking-[-0.02em]">{c.code}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{c.name}</span>
                  </p>
                ))}
                <p className="text-xs text-subtle">
                  {experience.title}, {experience.company} · since {experience.period.split(' – ')[0]}
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

function Figure({
  label,
  before,
  after,
  afterWidth,
  note,
  children,
}: {
  label: string
  before: string
  after: string
  afterWidth: number
  note?: string
  children: React.ReactNode
}) {
  return (
    <div className="border-line pt-6 pr-8 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l sm:not-first:pl-8 max-sm:pb-8">
      <dt className="label">{label}</dt>
      <dd>
        <div className="mt-5 grid gap-3" aria-hidden="true">
          <div>
            <span className="text-xs text-subtle">{before}</span>
            <span className="mt-1.5 block h-2 bg-line-strong">
              <span className="grow block h-full w-full bg-line-strong" />
            </span>
          </div>
          <div>
            <span className="text-xs font-medium text-foreground">{after}</span>
            <span className="mt-1.5 block h-2">
              <span className="grow block h-full bg-accent" style={{ width: `${afterWidth}%` }} />
            </span>
          </div>
        </div>
        <p className="mt-5 font-serif text-[2rem] leading-tight tracking-[-0.02em]">{children}</p>
        {note && <p className="mt-1 text-xs text-subtle">{note}</p>}
      </dd>
    </div>
  )
}
