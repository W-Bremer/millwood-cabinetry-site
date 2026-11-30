'use client'

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Calls `fn` on scroll/resize, throttled to one call per animation frame. */
export function useScrollFrame(fn: () => void) {
  const fnRef = useRef(fn)
  fnRef.current = fn
  useEffect(() => {
    if (prefersReducedMotion()) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        fnRef.current()
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}

/** Fades and slides its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  from = 'up',
  className = '',
}: {
  children: ReactNode
  delay?: number
  from?: 'up' | 'left' | 'right' | 'zoom'
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal reveal-${from} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/**
 * Moves its children vertically as the page scrolls.
 * speed > 0 lags behind the scroll (background feel); speed < 0 moves ahead.
 */
export function Parallax({
  children,
  speed = 0.15,
  className = '',
  style,
}: {
  children: ReactNode
  speed?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const el = ref.current
    if (!el) return
    const rect = el.parentElement!.getBoundingClientRect()
    const offset = rect.top + rect.height / 2 - window.innerHeight / 2
    el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`
  })
  return (
    <div ref={ref} className={`will-change-transform ${className}`} style={style}>
      {children}
    </div>
  )
}

/** A line of text that slides sideways as you scroll; direction flips with `reverse`. */
export function ScrollMarquee({ words, reverse = false, className = '' }: { words: string[]; reverse?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
    const shift = (progress - 0.5) * 600 * (reverse ? -1 : 1)
    el.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`
  })
  const line = [...words, ...words, ...words]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={ref} className="inline-flex gap-10 will-change-transform -ml-[25%]">
        {line.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {w}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
