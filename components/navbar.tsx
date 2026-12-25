'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { navLinks, profile } from '@/lib/portfolio-data'

export function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [onDark, setOnDark] = useState(true)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    if (!open) setHidden(y > prev && y > 160)
    setOnDark(y < window.innerHeight - 60)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const dark = onDark || open

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto max-w-5xl rounded-3xl border backdrop-blur-xl transition-colors duration-500',
          dark ? 'border-paper/12 bg-ink/55 text-paper' : 'border-foreground/10 bg-cream/70 text-foreground',
        )}
      >
        <div className="flex items-center justify-between gap-4 py-2 pl-2 pr-2 md:pl-3">
          <a href="#top" className="flex items-center gap-3 rounded-full" onClick={() => setOpen(false)}>
            <span
              className={cn(
                'flex size-9 items-center justify-center rounded-full font-serif text-base italic',
                dark ? 'bg-paper text-ink' : 'bg-foreground text-paper',
              )}
            >
              {profile.initials}
            </span>
            <span className="text-sm font-medium">
              {profile.displayFirst} {profile.displayLast}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    'rounded-full px-3 py-2 text-sm transition-colors',
                    dark ? 'text-paper/70 hover:text-paper' : 'text-foreground/65 hover:text-foreground',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="ml-2 rounded-full bg-ember px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-paper"
              >
                {"Let's Talk"}
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col overflow-hidden px-4 md:hidden"
            >
              {[...navLinks, { label: "Let's Talk", href: '#contact' }].map((link) => (
                <li key={link.href} className="border-t border-paper/10">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-serif text-2xl text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li aria-hidden="true" className="h-2" />
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
