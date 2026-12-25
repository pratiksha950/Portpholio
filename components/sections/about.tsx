import { Hammer, HeartHandshake, Sparkles } from 'lucide-react'
import { DottedWave } from '@/components/dotted-wave'
import { Reveal, SectionLabel } from '@/components/reveal'
import { about } from '@/lib/portfolio-data'

const icons = [Sparkles, Hammer, HeartHandshake]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-background">
      <DottedWave className="absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex flex-col gap-6 md:col-span-5">
            <Reveal>
              <SectionLabel>02 / {about.label}</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="about-title" className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
                The best ideas start with <em className="italic text-ember">curiosity.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="md:col-span-6 md:col-start-7 md:pt-12">
            <p className="text-lg leading-relaxed text-foreground/80 md:text-xl text-pretty">{about.body}</p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-28 md:grid-cols-3">
          {about.highlights.map((item, i) => {
            const Icon = icons[i]
            return (
              <Reveal as="li" key={item.title} delay={i * 0.08} className="flex flex-col gap-6 bg-card/90 p-8 backdrop-blur-sm md:p-10">
                <Icon aria-hidden="true" className="size-6 text-ember" strokeWidth={1.5} />
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-3xl">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
