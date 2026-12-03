import { skills } from '@/content/profile'
import { Section } from './section'

export function Skills() {
  return (
    <Section id="skills" label="Skills" title={['C# and .NET at the core,', { em: 'Azure around it.' }]}>
      <dl className="mt-14 border-t border-foreground">
        {skills.map((s) => (
          <div
            key={s.name}
            className="wipe group relative grid gap-3 border-b border-line py-7 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:scale-x-100"
            />
            <dt>
              <span className="block font-serif text-[1.55rem] leading-tight transition-colors group-hover:text-accent">{s.name}</span>
              <span className="mt-0.5 block text-sm text-subtle">{s.lead}</span>
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1.5">
                {s.items.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[0.98rem] text-muted-foreground">
                    <span aria-hidden="true" className="size-1 bg-line-strong transition-colors duration-500 group-hover:bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
