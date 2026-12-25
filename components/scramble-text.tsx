'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionPref } from '@/components/motion-provider'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/<>_*#'

export function useScramble(text: string) {
  const { motionEnabled } = useMotionPref()
  const [display, setDisplay] = useState(text)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    setDisplay(text)
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [text])

  const scramble = useCallback(() => {
    if (!motionEnabled) return
    if (frame.current) cancelAnimationFrame(frame.current)
    const start = performance.now()
    const duration = 420
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const revealed = Math.floor(progress * text.length)
      setDisplay(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (progress < 1) frame.current = requestAnimationFrame(tick)
      else setDisplay(text)
    }
    frame.current = requestAnimationFrame(tick)
  }, [motionEnabled, text])

  return { display, scramble }
}

/** Renders text that scrambles when `trigger` changes; readers always get the real text. */
export function ScrambleLabel({ text, display }: { text: string; display: string }) {
  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {display}
      </span>
    </span>
  )
}
