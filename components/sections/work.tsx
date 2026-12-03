import { projects, type Project } from '@/content/profile'
import { Medallion } from '@/components/fx/medallion'
import { FanoutRace } from '@/components/fx/fanout-race'
import { cn } from '@/lib/utils'
import { Section } from './section'

const figures: Record<Project['id'], { el: React.ReactNode; caption: string }> = {
  dcgone: { el: <Medallion />, caption: 'Medallion layers in DCGONE.' },
  tlscentral: { el: <FanoutRace />, caption: 'Reporting in TLSCentral, before and after.' },
}

export function Work() {
  return (
    <Section
      id="work"
      label="Selected work"
      title={['Two client platforms I helped', { em: 'design and build.' }]}
      intro="Both are client systems at Grazitti Interactive, so the code isn't public. Here's what each one does and the parts I worked on."
    >
      <div className="mt-16 grid gap-20 sm:gap-28">
        {projects.map((p, i) => (
          <article key={p.id} aria-labelledby={`${p.id}-title`} className="grid gap-10 border-t border-foreground pt-10 xl:grid-cols-12 xl:gap-12">
            <figure className={cn('wipe figure-card min-w-0 p-5 sm:p-8 xl:col-span-7', i % 2 === 1 && 'xl:order-2')}>
              {figures[p.id].el}
              <figcaption className="sr-only">{`Fig. ${i + 1}. ${figures[p.id].caption}`}</figcaption>
            </figure>
            <div className={cn('wipe min-w-0 xl:col-span-5', i % 2 === 1 && 'xl:order-1')}>
              <p className="label text-accent!">
                Fig. {i + 1} · {p.kind}
              </p>
              <h3 id={`${p.id}-title`} className="mt-3 text-[clamp(1.9rem,1.5rem+1.4vw,2.7rem)] leading-[1.08] tracking-[-0.02em]">
                {p.name}
              </h3>
              <ul className="mt-7 grid">
                {p.points.map((pt) => (
                  <li key={pt} className="border-t border-line py-4 text-[0.97rem] leading-relaxed text-muted-foreground">
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="border-t border-line pt-4 text-sm font-medium">{p.stack.join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
