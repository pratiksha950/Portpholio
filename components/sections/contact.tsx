'use client'

import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { contact, profile } from '@/lib/portfolio-data'

const field =
  'w-full rounded-xl border border-paper/15 bg-paper/5 px-4 py-3.5 text-paper placeholder:text-paper/35 transition-colors focus:border-ember focus:outline-none'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = `Portfolio enquiry from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const details = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: `${profile.college}, ${profile.location}` },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="label-mono flex items-center gap-3 text-paper/55">
            <span aria-hidden="true" className="h-px w-8 bg-ember" />
            08 / Contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="contact-title"
            className="mt-6 max-w-5xl font-serif text-5xl leading-[0.92] tracking-tight text-balance md:text-8xl"
          >
            Have an idea? <em className="italic text-ember">{"Let's build something together."}</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">
          <Reveal delay={0.12} className="flex flex-col gap-10 md:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-paper/70">{contact.body}</p>
            <ul className="flex flex-col gap-4">
              {details.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ember" strokeWidth={1.5} />
                  {href ? (
                    <a href={href} className="break-all text-paper/85 underline-offset-4 transition-colors hover:text-ember hover:underline">
                      {label}
                    </a>
                  ) : (
                    <span className="text-paper/85">{label}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="flex size-12 items-center justify-center rounded-full border border-paper/15 transition-colors hover:border-ember hover:bg-ember hover:text-ink"
              >
                <GithubIcon className="size-5" />
              </a>
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="flex size-12 items-center justify-center rounded-full border border-paper/15 transition-colors hover:border-ember hover:bg-ember hover:text-ink"
                >
                  <LinkedinIcon className="size-5" />
                </a>
              ) : (
                <span
                  title="LinkedIn link coming soon"
                  className="flex size-12 items-center justify-center rounded-full border border-dashed border-paper/15 text-paper/30"
                >
                  <LinkedinIcon className="size-5" />
                  <span className="sr-only">LinkedIn (link coming soon)</span>
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.18} className="md:col-span-6 md:col-start-7">
            <form onSubmit={onSubmit} className="flex flex-col gap-5" aria-describedby="contact-note">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="label-mono text-paper/60">
                    Name
                  </label>
                  <input id="name" name="name" required maxLength={80} autoComplete="name" className={field} placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="label-mono text-paper/60">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    className={field}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="label-mono text-paper/60">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={6}
                  className={`${field} resize-none leading-relaxed`}
                  placeholder="Tell me a little about your idea..."
                />
              </div>
              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-between gap-4 self-start rounded-full bg-ember py-2 pl-6 pr-2 font-medium text-ink transition-colors hover:bg-paper"
              >
                Send Message
                <span className="flex size-10 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </span>
              </button>
              <p id="contact-note" className="text-sm text-paper/45" aria-live="polite">
                {sent ? 'Your email app should open with the message ready to send.' : 'Sending opens your email app with the message pre-filled.'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>

      <footer className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-paper/50 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <p className="label-mono">Designed & built with curiosity</p>
          <a href="#top" className="label-mono transition-colors hover:text-ember">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  )
}
