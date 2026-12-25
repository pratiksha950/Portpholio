'use client'

import { useEffect, useRef } from 'react'
import { useMotionPref } from '@/components/motion-provider'

type Props = { src: string; alt: string }

type Layout = {
  cw: number
  ch: number
  x: number
  y: number
  w: number
  h: number
  gap: number
}

type Field = {
  count: number
  tx: Float32Array
  ty: Float32Array
  sx: Float32Array
  sy: Float32Array
  delay: Float32Array
  phase: Float32Array
  // particles grouped by quantized color so each frame sets fillStyle once per bucket
  buckets: { color: string; idx: Uint32Array }[]
}

const ASSEMBLE_SPREAD = 0.5 // seconds of stagger across the wave
const TRAVEL = 1.0 // seconds each particle travels
const CROSSFADE = 0.65

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function computeLayout(cw: number, ch: number, aspect: number): Layout {
  const mobile = cw < 768
  let h: number
  let w: number
  if (mobile) {
    w = Math.min(cw * 1.08, 560)
    h = w / aspect
  } else {
    h = ch * 0.94
    w = h * aspect
    if (w > cw * 0.62) {
      w = cw * 0.62
      h = w / aspect
    }
  }
  const x = (cw - w) / 2
  const y = mobile ? 56 : ch * 0.03
  return { cw, ch, x, y, w, h, gap: mobile ? 6 : 4.5 }
}

/** Draws the photo with rim light and soft edge falloff into an offscreen canvas at CSS-pixel size. */
function buildSharp(img: HTMLImageElement, l: Layout, scale: number) {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(l.w * scale))
  c.height = Math.max(1, Math.round(l.h * scale))
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  const W = c.width
  const H = c.height
  ctx.drawImage(img, 0, 0, W, H)

  // Darken only the surroundings so the bright room recedes; the face sits inside the untouched white core.
  ctx.globalCompositeOperation = 'multiply'
  const vignette = ctx.createRadialGradient(W * 0.49, H * 0.4, W * 0.24, W * 0.49, H * 0.4, W * 0.78)
  vignette.addColorStop(0, 'rgb(255,255,255)')
  vignette.addColorStop(0.45, 'rgb(120,110,105)')
  vignette.addColorStop(1, 'rgb(10,9,9)')
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, W, H)

  ctx.globalCompositeOperation = 'destination-in'
  const vertical = ctx.createLinearGradient(0, 0, 0, H)
  vertical.addColorStop(0, 'rgba(0,0,0,1)')
  vertical.addColorStop(0.58, 'rgba(0,0,0,1)')
  vertical.addColorStop(0.96, 'rgba(0,0,0,0)')
  ctx.fillStyle = vertical
  ctx.fillRect(0, 0, W, H)
  const horizontal = ctx.createLinearGradient(0, 0, W, 0)
  horizontal.addColorStop(0, 'rgba(0,0,0,0)')
  horizontal.addColorStop(0.14, 'rgba(0,0,0,1)')
  horizontal.addColorStop(0.86, 'rgba(0,0,0,1)')
  horizontal.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = horizontal
  ctx.fillRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'source-over'
  return c
}

function buildField(sharp: HTMLCanvasElement, l: Layout, scale: number): Field {
  const ctx = sharp.getContext('2d', { willReadFrequently: true })!
  const data = ctx.getImageData(0, 0, sharp.width, sharp.height).data
  const tx: number[] = []
  const ty: number[] = []
  const colors: string[] = []
  const bucketMap = new Map<string, number[]>()

  for (let py = 0; py < l.h; py += l.gap) {
    for (let px = 0; px < l.w; px += l.gap) {
      const sx = Math.min(sharp.width - 1, Math.round((px + l.gap / 2) * scale))
      const sy = Math.min(sharp.height - 1, Math.round((py + l.gap / 2) * scale))
      const i = (sy * sharp.width + sx) * 4
      const a = data[i + 3] / 255
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
      if (a < 0.06 || lum * a < 9) continue
      const q = (v: number) => Math.min(255, Math.round(v / 12) * 12)
      const qa = Math.round(a * 8) / 8
      const key = `rgba(${q(r)},${q(g)},${q(b)},${qa})`
      const index = tx.length
      tx.push(l.x + px)
      ty.push(l.y + py)
      colors.push(key)
      let arr = bucketMap.get(key)
      if (!arr) bucketMap.set(key, (arr = []))
      arr.push(index)
    }
  }

  const count = tx.length
  const field: Field = {
    count,
    tx: Float32Array.from(tx),
    ty: Float32Array.from(ty),
    sx: new Float32Array(count),
    sy: new Float32Array(count),
    delay: new Float32Array(count),
    phase: new Float32Array(count),
    buckets: Array.from(bucketMap, ([color, idx]) => ({ color, idx: Uint32Array.from(idx) })),
  }
  seedWave(field, l)
  return field
}

/** Starting positions: a wide sine ribbon spread off the left side of the hero. */
function seedWave(f: Field, l: Layout) {
  for (let i = 0; i < f.count; i++) {
    const u = Math.random()
    const sx = -l.cw * 0.15 - u * l.cw * 0.55
    f.sx[i] = sx
    f.sy[i] = l.ch * 0.52 + Math.sin((sx / l.cw) * Math.PI * 3.2) * l.ch * 0.2 + (Math.random() - 0.5) * l.ch * 0.16
    f.delay[i] = ((f.tx[i] - l.x) / l.w) * ASSEMBLE_SPREAD * 0.75 + Math.random() * ASSEMBLE_SPREAD * 0.25
    f.phase[i] = Math.random() * Math.PI * 2
  }
}

export function ParticlePortrait({ src, alt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { motionEnabled } = useMotionPref()
  const motionRef = useRef(motionEnabled)
  motionRef.current = motionEnabled
  const api = useRef<{ play: () => void; showStatic: () => void } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let img: HTMLImageElement | null = null
    let layout: Layout | null = null
    let sharp: HTMLCanvasElement | null = null
    let field: Field | null = null
    let raf = 0
    let startTime = 0
    let playing = false
    let visible = true
    let hasLeft = false
    let disposed = false
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const setup = () => {
      if (!img) return
      const rect = canvas.getBoundingClientRect()
      const cw = Math.max(1, rect.width)
      const ch = Math.max(1, rect.height)
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layout = computeLayout(cw, ch, img.naturalWidth / img.naturalHeight)
      sharp = buildSharp(img, layout, dpr)
      field = buildField(sharp, layout, dpr)
    }

    const drawStatic = (alpha = 1) => {
      if (!layout || !sharp) return
      ctx.globalAlpha = alpha
      ctx.drawImage(sharp, layout.x, layout.y, layout.w, layout.h)
      ctx.globalAlpha = 1
    }

    const showStatic = () => {
      cancelAnimationFrame(raf)
      playing = false
      if (!layout) return
      ctx.clearRect(0, 0, layout.cw, layout.ch)
      drawStatic()
    }

    const frame = (now: number) => {
      if (!layout || !field || !sharp) return
      const t = (now - startTime) / 1000
      const f = field
      const size = layout.gap * 0.78
      ctx.clearRect(0, 0, layout.cw, layout.ch)

      const assembleEnd = ASSEMBLE_SPREAD + TRAVEL
      const fade = Math.min(1, Math.max(0, (t - assembleEnd) / CROSSFADE))
      const particleAlpha = 1 - fade

      if (particleAlpha > 0) {
        ctx.globalAlpha = particleAlpha
        for (const bucket of f.buckets) {
          ctx.fillStyle = bucket.color
          const idx = bucket.idx
          for (let k = 0; k < idx.length; k++) {
            const i = idx[k]
            const p = Math.min(1, Math.max(0, (t - f.delay[i]) / TRAVEL))
            const e = easeInOutCubic(p)
            const swell = Math.sin(p * Math.PI) * (1 - p)
            const x = f.sx[i] + (f.tx[i] - f.sx[i]) * e
            const y =
              f.sy[i] +
              (f.ty[i] - f.sy[i]) * e +
              Math.sin(x * 0.012 + t * 5 + f.phase[i] * 0.3) * layout.ch * 0.06 * swell
            ctx.fillRect(x, y, size, size)
          }
        }
        ctx.globalAlpha = 1
      }
      if (fade > 0) drawStatic(fade)

      if (fade < 1 && visible) {
        raf = requestAnimationFrame(frame)
      } else if (fade >= 1) {
        playing = false
      } else {
        // paused off screen: finish on the static image so it is never left half-assembled
        showStatic()
      }
    }

    const play = () => {
      if (!field || !layout) return
      if (!motionRef.current) return showStatic()
      cancelAnimationFrame(raf)
      seedWave(field, layout)
      playing = true
      startTime = performance.now()
      raf = requestAnimationFrame(frame)
    }

    api.current = { play, showStatic }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (!entry.isIntersecting || entry.intersectionRatio < 0.15) {
          hasLeft = true
          if (playing) showStatic()
        } else if (hasLeft && entry.intersectionRatio >= 0.35) {
          hasLeft = false
          play()
        }
      },
      { threshold: [0, 0.15, 0.35] },
    )

    let resizeTimer: ReturnType<typeof setTimeout>
    let lastWidth = canvas.getBoundingClientRect().width
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        const w = canvas.getBoundingClientRect().width
        // ignore mobile URL-bar height changes; only rebuild when width changes meaningfully
        if (Math.abs(w - lastWidth) < 2 && field) return
        lastWidth = w
        setup()
        showStatic()
      }, 180)
    }

    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.decoding = 'async'
    image.onload = () => {
      if (disposed) return
      img = image
      setup()
      observer.observe(canvas)
      window.addEventListener('resize', onResize)
      if (motionRef.current) play()
      else showStatic()
    }
    image.src = src

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      api.current = null
    }
  }, [src])

  useEffect(() => {
    if (!motionEnabled) api.current?.showStatic()
  }, [motionEnabled])

  return <canvas ref={canvasRef} role="img" aria-label={alt} className="absolute inset-0 h-full w-full" />
}
