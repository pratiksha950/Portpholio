'use client'

import { motion } from 'framer-motion'
import { ActionLink } from '@/components/action-link'
import { GithubIcon, GmailIcon, LinkedinIcon } from '@/components/brand-icons'
import { useMotionPref } from '@/components/motion-provider'
import { ParticlePortrait } from '@/components/hero/particle-portrait'
import { profile } from '@/lib/portfolio-data'

export function Hero() {
  const { motionEnabled } = useMotionPref()

  const rise = (delay: number) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        }
      : { initial: false as const }

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85%] bg-[radial-gradient(ellipse_32%_45%_at_58%_34%,rgba(232,112,74,0.16),transparent_70%)]"
      />
      <ParticlePortrait src={profile.photo} alt={`Portrait of ${profile.fullName}`} />

      <div className="pointer-events-none absolute inset-x-0 top-24 z-10 mx-auto flex max-w-7xl items-start justify-between px-6 md:px-10">
        <p className="label-mono text-paper/60">01 / Presence</p>
        <p className="label-mono hidden text-paper/60 md:block">
          {profile.role} <span className="text-ember">|</span> {profile.location}
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-7xl flex-col px-6 pb-10 pt-[100vw] md:px-10 md:pb-12 md:pt-0">
        <motion.h1
          {...rise(1.1)}
          className="text-center font-serif text-[clamp(3.6rem,13.5vw,13.5rem)] leading-[0.82] tracking-[-0.02em] text-balance"
        >
          {profile.displayFirst} <em className="text-ember/95 italic">{profile.displayLast}</em>
        </motion.h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
          <motion.div {...rise(1.35)} className="flex max-w-md flex-col gap-4">
            <p className="label-mono text-ember">
              {profile.role} | {profile.location}
            </p>
            <p className="font-serif text-2xl leading-snug text-paper md:text-3xl text-pretty">{profile.tagline}</p>
            <p className="text-sm leading-relaxed text-paper/65 md:text-base">{profile.intro}</p>
          </motion.div>

          <motion.div {...rise(1.5)} className="flex flex-col gap-5 md:items-end">
            <div className="flex flex-wrap gap-3">
              <ActionLink label="View My Work" href="#work" variant="ember" />
              <ActionLink label="Contact Me" href="#contact" variant="ghost-dark" />
            </div>
            <ul className="flex items-center gap-5" aria-label="Social profiles">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="label-mono flex items-center gap-2 text-paper/70 transition-colors hover:text-ember"
                >
                  <GmailIcon className="size-4" />
                  Gmail
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono flex items-center gap-2 text-paper/70 transition-colors hover:text-ember"
                >
                  <GithubIcon className="size-4 text-[#f0f6fc]" />
                  GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-mono flex items-center gap-2 text-paper/70 transition-colors hover:text-ember"
                  >
                    <LinkedinIcon className="size-4 text-[#0a66c2]" />
                    LinkedIn
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span
                    className="label-mono flex items-center gap-2 text-paper/35"
                    title="LinkedIn link coming soon"
                  >
                    <LinkedinIcon className="size-4 text-[#0a66c2]" />
                    LinkedIn
                    <span className="sr-only"> (link coming soon)</span>
                  </span>
                )}
              </li>
            </ul>
          </motion.div>
        </div>

        <a
          href="#about"
          className="label-mono mx-auto mt-10 flex items-center gap-3 text-paper/50 transition-colors hover:text-paper"
        >
          <span aria-hidden="true" className="relative h-8 w-px overflow-hidden bg-paper/20">
            <span className="absolute inset-x-0 top-0 h-3 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-ember motion-reduce:animate-none" />
          </span>
          Scroll to discover
        </a>
      </div>
    </section>
  )
}
