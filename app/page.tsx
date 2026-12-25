import { Hero } from '@/components/hero/hero'
import { Navbar } from '@/components/navbar'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Certifications, Education, Resume } from '@/components/sections/education-certs'
import { Journey } from '@/components/sections/journey'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { CursorFollower, MotionToggle, ScrollProgress } from '@/components/site-chrome'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-ember px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Education />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <MotionToggle />
      <CursorFollower />
    </>
  )
}
