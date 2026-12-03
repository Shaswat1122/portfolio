import { certifications, education } from '@/content/profile'
import { Section } from './section'

export function Credentials() {
  const rows = [
    ...certifications.map((c) => ({ key: c.code, big: c.code, title: c.name, meta: c.issuer })),
    {
      key: 'edu',
      big: education.degree,
      title: `${education.field}, ${education.school}`,
      meta: `${education.score} · ${education.location} · ${education.year}`,
    },
  ]
  return (
    <Section id="credentials" label="Credentials" title={['Certified by Microsoft,', { em: 'trained in computer science.' }]}>
      <ul className="mt-14 border-t border-foreground">
        {rows.map((r) => (
          <li key={r.key} className="wipe group grid items-baseline gap-3 border-b border-line py-8 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8">
            <span className="font-serif text-[clamp(2.2rem,1.7rem+1.6vw,3.1rem)] leading-none tracking-[-0.025em] text-accent transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:translate-x-1.5">
              {r.big}
            </span>
            <div>
              <p className="font-serif text-[1.4rem] leading-snug">{r.title}</p>
              <p className="mt-1 text-sm text-subtle">{r.meta}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
