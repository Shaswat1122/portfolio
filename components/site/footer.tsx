import { ArrowUpRight } from 'lucide-react'
import { outLinks, profile, sections } from '@/content/profile'
import { CopyEmail } from '@/components/ui/copy-email'
import { SplitText } from '@/components/ui/split-text'
import { BackToTop } from './back-to-top'

export function Footer() {
  return (
    <footer className="mt-16 bg-foreground pb-[max(2rem,env(safe-area-inset-bottom))] text-background dark:bg-surface dark:text-foreground">
      <div className="page">
        <div className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label text-background/55! dark:text-subtle!">{profile.role}</p>
            <SplitText
              as="p"
              play="view"
              runs={[profile.name]}
              className="mt-6 font-serif text-[clamp(3.2rem,1rem+8.4vw,8.75rem)] leading-[0.92] tracking-[-0.04em]"
            />
          </div>
          <div className="grid gap-4 text-[0.95rem] lg:col-span-4 lg:justify-items-end">
            <CopyEmail email={profile.email} className="link-sweep font-medium" />
            {outLinks.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="link-sweep inline-flex items-center gap-1.5 font-medium">
                {l.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
            <p className="text-background/55 dark:text-subtle">{profile.location}</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-background/15 pt-6 text-sm text-background/55 sm:flex-row sm:items-center sm:justify-between dark:border-line dark:text-subtle">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="transition-colors hover:text-background dark:hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-6">
            <p>© {profile.lastUpdated.slice(0, 4)} {profile.name}</p>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  )
}
