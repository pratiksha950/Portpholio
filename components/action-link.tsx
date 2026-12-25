'use client'

import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrambleLabel, useScramble } from '@/components/scramble-text'

type Variant = 'ember' | 'ghost-dark' | 'solid' | 'outline'

const variants: Record<Variant, string> = {
  ember: 'bg-ember text-ink hover:bg-paper',
  'ghost-dark': 'border border-paper/25 text-paper hover:border-paper/70 hover:bg-paper/5',
  solid: 'bg-foreground text-paper hover:bg-ember hover:text-ink',
  outline: 'border border-foreground/25 text-foreground hover:border-foreground hover:bg-foreground/5',
}

type Props = {
  label: string
  href?: string
  variant?: Variant
  external?: boolean
  className?: string
  /** Disabled placeholder links render as a non-interactive pill. */
  disabledLabel?: string
  /** Suggested filename; makes the link download the file instead of navigating. */
  download?: string
}

export function ActionLink({ label, href, variant = 'outline', external, className, disabledLabel, download }: Props) {
  const { display, scramble } = useScramble(label)
  const base =
    'group inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300'

  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={disabledLabel ?? 'Link coming soon'}
        className={cn(base, 'cursor-not-allowed border border-dashed border-current opacity-45', className)}
      >
        {label}
        <span className="sr-only">{` (${disabledLabel ?? 'coming soon'})`}</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      onMouseEnter={scramble}
      onFocus={scramble}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download } : {})}
      className={cn(base, variants[variant], className)}
    >
      <ScrambleLabel text={label} display={display} />
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
