import { useEffect, useRef } from 'react'

/**
 * Restrained ambient backdrop blending deep obsidian, drifting electric-blue
 * and violet aurora fields, subtle cursor light tracking, and fine starlight dust.
 */
export function BackgroundEffects() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!mediaQuery.matches) return

    let rafId = 0
    const handleMove = (event: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (!glowRef.current) return
        glowRef.current.style.setProperty('--mx', `${event.clientX}px`)
        glowRef.current.style.setProperty('--my', `${event.clientY}px`)
      })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base deep obsidian-to-navy vertical wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(30, 58, 138, 0.28), transparent 65%), linear-gradient(180deg, #05070d 0%, #070b16 48%, #05070d 100%)',
        }}
      />

      {/* Drifting electric blue orb */}
      <div
        className="animate-aurora-one absolute -top-44 -left-32 h-[38rem] w-[38rem] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(37, 99, 235, 0.14) 42%, transparent 72%)',
        }}
      />

      {/* Drifting violet orb */}
      <div
        className="animate-aurora-two absolute top-[22%] -right-40 h-[42rem] w-[42rem] rounded-full blur-[135px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.22) 0%, rgba(79, 70, 229, 0.12) 45%, transparent 74%)',
        }}
      />

      {/* Deep footer glow */}
      <div
        className="absolute -bottom-52 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(124, 58, 237, 0.12) 45%, transparent 74%)',
        }}
      />

      {/* Pointer-following subtle light pool (desktop only) */}
      <div
        ref={glowRef}
        className="absolute inset-0 hidden opacity-60 transition-opacity duration-500 lg:block"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 50%) var(--my, 30%), rgba(56, 189, 248, 0.065), transparent 60%)',
        }}
      />

      {/* Subtle architectural vignette and film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(226, 232, 240, 0.9) 0.6px, transparent 0.6px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  )
}
