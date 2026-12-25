import Image from 'next/image'
import { ActionLink } from '@/components/action-link'
import { Reveal, SectionLabel } from '@/components/reveal'
import { ProjectMockup } from '@/components/sections/project-mockup'
import { cn } from '@/lib/utils'
import { projects } from '@/lib/portfolio-data'

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>04 / Selected Work</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="work-title" className="font-serif text-5xl leading-[0.95] tracking-tight md:text-8xl">
              Ideas, made <em className="italic text-ember">real.</em>
            </h2>
          </Reveal>
        </div>

        <ol className="mt-16 flex flex-col gap-8 md:mt-24 md:gap-10">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id}>
              <article
                aria-labelledby={`${project.id}-title`}
                className="group grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2"
              >
                <div
                  className={cn(
                    'relative flex items-center bg-ink p-6 transition-colors duration-700 md:p-12',
                    i % 2 === 1 && 'lg:order-2',
                  )}
                >
                  <div className="w-full transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
                    {project.image ? (
                      <figure className="overflow-hidden rounded-xl border border-background/10 bg-background/5 shadow-2xl">
                        <div className="flex items-center gap-1.5 border-b border-background/10 px-4 py-3" aria-hidden="true">
                          <span className="size-2.5 rounded-full bg-background/25" />
                          <span className="size-2.5 rounded-full bg-background/25" />
                          <span className="size-2.5 rounded-full bg-background/25" />
                        </div>
                        <Image
                          src={project.image}
                          alt={`${project.name} homepage screenshot`}
                          width={1897}
                          height={900}
                          sizes="(min-width: 1024px) 560px, 100vw"
                          className="aspect-[1897/900] w-full object-cover object-top"
                        />
                      </figure>
                    ) : (
                      <ProjectMockup type={project.mockup} />
                    )}
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
                  <div className="flex flex-col gap-5">
                    <p className="label-mono text-muted-foreground">
                      {String(i + 1).padStart(2, '0')} — {project.kind}
                    </p>
                    <h3 id={`${project.id}-title`} className="font-serif text-4xl leading-none md:text-6xl">
                      {project.name}
                    </h3>
                    <p className="max-w-md text-lg leading-relaxed text-foreground/75">{project.description}</p>
                  </div>
                  <div className="flex flex-col gap-6">
                    {project.tech.length > 0 && (
                      <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                        {project.tech.map((t) => (
                          <li key={t} className="rounded-full bg-muted px-3 py-1.5 font-mono text-xs text-foreground/80">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-3">
                      <ActionLink
                        label="Live Demo"
                        href={project.liveUrl || undefined}
                        external
                        variant="solid"
                        disabledLabel="Live demo coming soon"
                      />
                      <ActionLink
                        label="GitHub"
                        href={project.githubUrl || undefined}
                        external
                        variant="outline"
                        disabledLabel="Repository link coming soon"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
