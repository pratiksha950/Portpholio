'use client'

import { useEffect, useRef } from 'react'
import { useMotionPref } from '@/components/motion-provider'

/** Faint field of dots drifting in a slow wave. Pauses off screen and freezes when motion is off. */
export function DottedWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { motionEnabled } = useMotionPref()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let visible = false
    const start = performance.now()

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }

    const draw = (now: number) => {
      const t = (now - start) / 1000
      ctx.clearRect(0, 0, w, h)
      const gap = w < 768 ? 22 : 18
      const rows = Math.ceil(h / gap) + 2
      const cols = Math.ceil(w / gap) + 2
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * gap
          const baseY = r * gap
          const wave = Math.sin(x * 0.009 + t * 0.6 + r * 0.25) * 10 + Math.cos(x * 0.004 - t * 0.35) * 14
          const y = baseY + wave
          const crest = (Math.sin(x * 0.009 + t * 0.6 + r * 0.25) + 1) / 2
          ctx.fillStyle = `rgba(18,17,16,${0.05 + crest * 0.12})`
          ctx.beginPath()
          ctx.arc(x, y, 1 + crest * 0.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (visible && motionEnabled) raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && motionEnabled) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [motionEnabled])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
