'use client'

import { MotionConfig } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react'

type MotionContextValue = {
  /** True only when the user has motion on AND the OS doesn't request reduced motion. */
  motionEnabled: boolean
  userMotion: boolean
  prefersReduced: boolean
  toggleMotion: () => void
}

const MotionContext = createContext<MotionContextValue | null>(null)

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribeReduced(callback: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
  const [userMotion, setUserMotion] = useState(true)
  const motionEnabled = userMotion && !prefersReduced

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off'
  }, [motionEnabled])

  const toggleMotion = useCallback(() => setUserMotion((v) => !v), [])

  return (
    <MotionContext.Provider value={{ motionEnabled, userMotion, prefersReduced, toggleMotion }}>
      <MotionConfig reducedMotion={motionEnabled ? 'never' : 'always'}>{children}</MotionConfig>
    </MotionContext.Provider>
  )
}

export function useMotionPref() {
  const ctx = useContext(MotionContext)
  if (!ctx) throw new Error('useMotionPref must be used within MotionProvider')
  return ctx
}
