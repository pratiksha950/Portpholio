import { Award, FileText, GraduationCap } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { Reveal, SectionLabel } from '@/components/reveal'
import { education, profile, resume } from '@/lib/portfolio-data'

const pending = 'To be added'

export function Education() {
  const rows = [
    { label: 'Degree', value: education.degree },
    { label: 'Branch', value: education.branch },
    { label: 'Academic Year', value: education.academicYear },
  ]
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>06 / Education</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="education-title" className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
              Where it <em className="italic">began.</em>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-14">
          <article className="grid gap-10 rounded-3xl border border-border bg-card p-8 md:grid-cols-12 md:p-12">
            <div className="flex flex-col gap-4 md:col-span-7">
              <GraduationCap aria-hidden="true" className="size-7 text-ember" strokeWidth={1.5} />
              <h3 className="font-serif text-4xl leading-tight md:text-5xl text-balance">{education.institution}</h3>
              <p className="label-mono text-muted-foreground">{education.place}</p>
            </div>
            <dl className="flex flex-col md:col-span-5">
              {rows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-border py-4 last:border-b-0">
                  <dt className="label-mono text-muted-foreground">{row.label}</dt>
                  <dd className={row.value ? 'text-right font-medium' : 'text-right italic text-muted-foreground'}>
                    {row.value || pending}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

export function Certifications() {
  const certificates = [
    {
      title: 'Internship Cohort Program 12.0',
      issuer: 'Road To Code',
      period: 'April 2025 - February 2026',
      image: '/road-to-code-certificate.png',
      description: 'Completed hands-on training in HTML, CSS, JavaScript, React, Node.js, Express.js and MongoDB.',
    },
    {
      title: 'Alpha (DSA with Java)',
      issuer: 'Apna College',
      period: 'Course completion certificate',
      image: '/apna-college-java-certificate.png',
      description: 'Completed the course on data structures and algorithms using Java.',
    },
  ]

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>07 / Certifications</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="certifications-title" className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
              Proof of <em className="italic text-ember">progress.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.title} delay={0.12 + index * 0.08}>
              <article className="group overflow-hidden rounded-3xl border border-border bg-card">
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${certificate.title} certificate in a new tab`}
                  className="block overflow-hidden border-b border-border bg-white"
                >
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate from ${certificate.issuer}`}
                    className="aspect-[4/3] w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </a>
                <div className="flex flex-col gap-4 p-7 md:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <Award aria-hidden="true" className="size-7 shrink-0 text-ember" strokeWidth={1.5} />
                    <p className="label-mono text-right text-muted-foreground">{certificate.period}</p>
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl leading-tight md:text-4xl">{certificate.title}</h3>
                    <p className="mt-2 label-mono text-ember">{certificate.issuer}</p>
                  </div>
                  <p className="leading-relaxed text-foreground/70">{certificate.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>08 / Resume</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="resume-title" className="font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
              The whole story, <em className="italic text-ember">on one page.</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid items-center gap-12 md:grid-cols-12">
          <Reveal delay={0.1} className="md:col-span-5">
            <a
              href={resume.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block"
              aria-label="Open resume PDF in a new tab"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-sm border border-border bg-muted transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
              />
              <article className="relative flex aspect-[1/1.414] flex-col gap-5 overflow-hidden rounded-sm border border-border bg-card p-7 shadow-sm transition-transform duration-500 group-hover:-translate-y-1 md:p-9">
                <header className="flex flex-col gap-1 border-b border-border pb-4">
                  <p className="font-serif text-2xl leading-tight md:text-3xl">
                    {profile.displayFirst} {profile.displayLast}
                  </p>
                  <p className="label-mono text-[10px] text-ember">Full Stack Developer · Belapur, India</p>
                </header>
                <div className="flex flex-col gap-2">
                  <p className="label-mono text-[9px] text-muted-foreground">Summary</p>
                  <p className="text-[13px] leading-relaxed text-foreground/75">{resume.summary}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="label-mono text-[9px] text-muted-foreground">Experience</p>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium">{resume.experience.role}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">{resume.experience.period}</p>
                  </div>
                  <p className="text-[13px] text-foreground/70">{resume.experience.company}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="label-mono text-[9px] text-muted-foreground">Stack</p>
                  <p className="font-mono text-[11px] leading-relaxed text-foreground/70">{resume.stack.join(' · ')}</p>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-auto flex flex-col gap-2 opacity-40"
                >
                  <span className="h-1.5 w-11/12 rounded-full bg-foreground/15" />
                  <span className="h-1.5 w-3/4 rounded-full bg-foreground/15" />
                  <span className="h-1.5 w-5/6 rounded-full bg-foreground/15" />
                </div>
              </article>
            </a>
          </Reveal>

          <Reveal delay={0.18} className="flex flex-col gap-8 md:col-span-6 md:col-start-7">
            <FileText aria-hidden="true" className="size-7 text-ember" strokeWidth={1.5} />
            <p className="text-pretty text-lg leading-relaxed text-foreground/75 md:text-xl">
              Education, internship, projects, skills and achievements, all in one place. Open it in your browser or
              save a copy for later.
            </p>
            <ul className="flex flex-col">
              {resume.highlights.map((item) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-border py-4 last:border-b-0">
                  <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-ember" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <ActionLink label="Download Resume" href={resume.file} download={resume.downloadName} variant="solid" />
              <ActionLink label="View PDF" href={resume.file} external variant="outline" />
            </div>
            <p className="label-mono text-muted-foreground">PDF · Updated {resume.updated}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
