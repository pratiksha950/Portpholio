'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, SectionLabel } from '@/components/reveal'
import { journey } from '@/lib/portfolio-data'

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
        <div className="flex flex-col gap-6 md:sticky md:top-32 md:col-span-5 md:self-start">
          <Reveal>
            <SectionLabel>05 / Journey</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="journey-title" className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
              Still learning. <em className="italic text-ember">Always building.</em>
            </h2>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative flex flex-col gap-16 pl-10 md:col-span-6 md:col-start-7 md:pl-14">
          <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[11px]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-ember md:left-[11px]"
          />
          {journey.map((item) => (
            <Reveal as="li" key={item.step} className="relative flex flex-col gap-3">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1.5 size-[15px] rounded-full border border-foreground/30 bg-background md:-left-14 md:size-[23px]"
              >
                <span className="absolute inset-1 rounded-full bg-ember md:inset-1.5" />
              </span>
              <p className="label-mono text-muted-foreground">{item.step}</p>
              <h3 className="font-serif text-3xl md:text-4xl">{item.title}</h3>
              <p className="max-w-md leading-relaxed text-foreground/75">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
