import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio'

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home')
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [mobileOpen, setMobileOpen] = useState<boolean>(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const observers: IntersectionObserver[] = []

    const visibilityMap = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio)
        })

        let bestId = activeId
        let maxRatio = 0
        for (const id of sectionIds) {
          const ratio = visibilityMap.get(id) ?? 0
          if (ratio > maxRatio) {
            maxRatio = ratio
            bestId = id
          }
        }
        if (maxRatio > 0) {
          setActiveId(bestId)
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.9],
      },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    observers.push(observer)
    return () => observers.forEach((obs) => obs.disconnect())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(id)
    }
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Subtle scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'glass-panel border-slate-400/20 bg-[#080d1d]/80 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.85)]'
              : 'border border-transparent bg-[#060913]/40 backdrop-blur-md'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            id="nav-brand-link"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('home')
            }}
            className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-violet-500/25 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
              <span className="font-display text-base font-bold text-gradient">S</span>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-semibold tracking-[-0.02em] text-slate-100">
                {PERSONAL_INFO.firstName}
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400 sm:block">
                Developer
              </span>
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    id={`nav-link-${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white/[0.08] ring-1 ring-white/12"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Garigapati_Sai_Naga_Sathvik_Resume.pdf"
              id="nav-resume-btn"
              className="hidden items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-200 transition-all duration-200 hover:border-sky-400/50 hover:bg-sky-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mt-2 overflow-hidden rounded-2xl p-3 lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        id={`mobile-nav-link-${item.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToSection(item.id)
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-sky-500/20 to-violet-500/15 text-white ring-1 ring-sky-400/25'
                            : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-3 border-t border-white/10 pt-3">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Garigapati_Sai_Naga_Sathvik_Resume.pdf"
                  id="mobile-resume-btn"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
