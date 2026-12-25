'use client'

import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useMotionPref } from '@/components/motion-provider'
import { cn } from '@/lib/utils'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-ember"
    />
  )
}

const FINE = '(hover: hover) and (pointer: fine)'
function subscribeFine(cb: () => void) {
  const mq = window.matchMedia(FINE)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function CursorFollower() {
  const { motionEnabled } = useMotionPref()
  const isFine = useSyncExternalStore(subscribeFine, () => window.matchMedia(FINE).matches, () => false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const active = isFine && motionEnabled

  useEffect(() => {
    if (!active) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target as Element | null
      setHovering(!!target?.closest('a, button, [role="button"], input, textarea, label'))
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [active, x, y])

  if (!active) return null

  return (
    <div aria-hidden="true" className={cn('pointer-events-none fixed inset-0 z-[80] mix-blend-difference', !visible && 'opacity-0')}>
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 -ml-1 -mt-1 size-2 rounded-full bg-paper"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.9 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="absolute left-0 top-0 -ml-4 -mt-4 size-8 rounded-full border border-paper/80"
      />
    </div>
  )
}

export function MotionToggle() {
  const { userMotion, prefersReduced, toggleMotion } = useMotionPref()
  const on = userMotion && !prefersReduced
  return (
    <button
      type="button"
      onClick={toggleMotion}
      disabled={prefersReduced}
      aria-pressed={on}
      title={prefersReduced ? 'Motion is reduced by your system settings' : undefined}
      className="label-mono fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-paper/15 bg-ink/80 px-4 py-2.5 text-paper backdrop-blur-md transition-colors hover:border-ember disabled:opacity-60"
    >
      <span aria-hidden="true" className={cn('size-2 rounded-full', on ? 'bg-ember' : 'bg-paper/30')} />
      Motion {on ? 'On' : 'Off'}
    </button>
  )
}
