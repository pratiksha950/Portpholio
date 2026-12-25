import { Braces, Database, MonitorSmartphone, Server, Wrench } from 'lucide-react'
import { Reveal, SectionLabel } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { type SkillGroup, skills } from '@/lib/portfolio-data'

const iconMap: Record<SkillGroup['icon'], typeof Server> = {
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  programming: Braces,
  tools: Wrench,
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Reveal>
              <SectionLabel>03 / Skills</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="skills-title" className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
                A growing <em className="italic">toolkit.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              The languages, frameworks and tools I reach for when turning an idea into something that works.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon]
            return (
              <Reveal
                as="li"
                key={group.name}
                delay={i * 0.06}
                className={cn(i < 2 ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'sm:col-span-2 lg:col-span-2')}
              >
                <article className="group flex h-full flex-col justify-between gap-10 rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_24px_60px_-30px_rgba(18,17,16,0.35)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-3xl">{group.name}</h3>
                    <span className="flex size-11 items-center justify-center rounded-full border border-border transition-colors duration-500 group-hover:border-ember group-hover:bg-ember">
                      <Icon aria-hidden="true" className="size-5 transition-colors group-hover:text-ink" strokeWidth={1.5} />
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label={`${group.name} skills`}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
