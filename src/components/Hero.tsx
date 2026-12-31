import { motion } from 'framer-motion'
import { ArrowRight, ArrowDownToLine, Mail, MapPin, GraduationCap } from 'lucide-react'
import heroOrbImg from '../assets/hero-orb.jpg'
import { PERSONAL_INFO } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const easeCurve = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center pt-28 pb-16 sm:pt-32 lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left editorial introduction */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeCurve }}
              className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5 text-sky-300/90">
                <GraduationCap className="h-3.5 w-3.5" />
                KL University · CSE &rsquo;27
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                Guntur, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: easeCurve }}
              className="text-4xl font-bold tracking-[-0.04em] text-slate-50 sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
            >
              Hi, I&rsquo;m{' '}
              <span className="text-gradient">{PERSONAL_INFO.firstName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: easeCurve }}
              className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-slate-200 sm:text-xl md:text-2xl"
            >
              {PERSONAL_INFO.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: easeCurve }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[1.06rem]"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary CTA Trio */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: easeCurve }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                id="hero-view-projects-btn"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('projects')
                }}
                className="btn-primary-glow group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Garigapati_Sai_Naga_Sathvik_Resume.pdf"
                id="hero-download-resume-btn"
                className="glass-panel glass-panel-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-100 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ArrowDownToLine className="h-4 w-4 text-sky-400" />
                Download Resume
              </a>

              <a
                href="#contact"
                id="hero-contact-btn"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('contact')
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-300 transition-all duration-200 hover:border-violet-400/35 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Mail className="h-4 w-4 text-violet-400" />
                Contact Me
              </a>
            </motion.div>

            {/* Quick social & identity line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: easeCurve }}
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6"
            >
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github-link"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
              >
                <GithubIcon className="h-4 w-4" />
                <span className="font-mono text-xs">{PERSONAL_INFO.githubUsername}</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-link"
                title="Placeholder LinkedIn URL — update in src/data/portfolio.ts"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span className="font-mono text-xs">LinkedIn</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                id="hero-email-link"
                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
              >
                <Mail className="h-4 w-4" />
                <span className="font-mono text-xs break-all">{PERSONAL_INFO.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right sculpted visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease: easeCurve }}
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[430px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-square w-full">
              {/* Soft backlight behind sculpture */}
              <div
                aria-hidden="true"
                className="absolute inset-[14%] rounded-full blur-[65px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(139, 92, 246, 0.28) 55%, transparent 80%)',
                }}
              />

              {/* Subtle orbital ring */}
              <div
                aria-hidden="true"
                className="absolute inset-[4%] rounded-full border border-white/[0.06]"
              />

              <img
                src={heroOrbImg}
                alt="Abstract dark glass and titanium 3D sculpture reflecting electric blue and violet light"
                className="animate-float-slow hero-orb-mask relative z-10 h-full w-full rounded-full object-cover select-none"
                loading="eager"
              />

              {/* Floating minimal glass facts anchored neatly around sculpture */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.52, ease: easeCurve }}
                className="glass-panel absolute bottom-8 left-0 z-20 hidden rounded-2xl px-4 py-3 sm:block lg:-left-2"
              >
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400">
                  Academic Standing
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-white">
                  {PERSONAL_INFO.cgpa}{' '}
                  <span className="font-mono text-xs font-normal text-sky-400">CGPA</span>
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.62, ease: easeCurve }}
                className="glass-panel absolute top-10 right-0 z-20 hidden rounded-2xl px-4 py-3 sm:block"
              >
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-slate-400">
                  Cloud Certified
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-slate-100">
                  AWS Practitioner
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll down subtle cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 hidden justify-center lg:mt-6 lg:flex"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('about')
            }}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-sky-300"
          >
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
            <span className="h-8 w-px bg-gradient-to-b from-sky-400/70 to-transparent transition-all duration-300 group-hover:h-10" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
