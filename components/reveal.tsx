'use client'

import { motion } from 'framer-motion'
import { useMotionPref } from '@/components/motion-provider'

type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'article'
}

export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: Props) {
  const { motionEnabled } = useMotionPref()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={motionEnabled ? { opacity: 0, y } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`label-mono flex items-center gap-3 text-muted-foreground ${className ?? ''}`}>
      <span aria-hidden="true" className="h-px w-8 bg-ember" />
      {children}
    </p>
  )
}
