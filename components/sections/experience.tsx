import { experience } from '@/content/profile'
import { ScrollRule } from '@/components/fx/scroll-rule'
import { Section } from './section'

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title={['Production Azure work, for', { em: 'enterprise clients.' }]}
      aside={<ScrollRule />}
    >
      <div className="wipe mt-14 flex flex-wrap items-end justify-between gap-4 border-b border-foreground pb-5">
        <div>
          <h3 className="text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] leading-tight">{experience.company}</h3>
          <p className="mt-1 text-muted-foreground">{experience.title}</p>
        </div>
        <p className="text-sm sm:text-right">
          <time dateTime={experience.start} className="font-medium tabular-nums">
            {experience.period}
          </time>
          <span className="block text-subtle">{experience.location}</span>
        </p>
      </div>

      <ol className="grid md:grid-cols-2 md:gap-x-12">
        {experience.groups.map((g, i) => (
          <li key={g.theme} className="wipe group border-b border-line py-8">
            <h4 className="flex items-baseline gap-3 text-[1.4rem] leading-tight">
              <span className="font-sans text-xs font-semibold text-subtle tabular-nums transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              {g.theme}
            </h4>
            <ul className="mt-4 grid gap-3">
              {g.items.map((t) => (
                <li key={t} className="relative pl-5 text-[0.97rem] leading-relaxed text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.8em] left-0 h-px w-2.5 bg-line-strong transition-[width,background-color] duration-500 group-hover:w-3.5 group-hover:bg-accent"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
