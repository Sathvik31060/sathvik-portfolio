import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { PERSONAL_INFO, QUICK_METRICS, SOFT_SKILLS } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const easeCurve = [0.22, 1, 0.36, 1] as const

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building reliable software from"
          highlight="logic to cloud"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: easeCurve }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <h3 id="about-heading" className="sr-only">
              About {PERSONAL_INFO.fullName}
            </h3>

            <div className="space-y-5 text-[1.02rem] leading-[1.78] text-slate-300">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Soft Skills from resume */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-slate-400">
                Core Strengths &amp; Soft Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {SOFT_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/35 hover:bg-sky-500/10"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-5">
            {QUICK_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: easeCurve,
                }}
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-5 sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      idx % 2 === 0
                        ? 'rgba(56, 189, 248, 0.25)'
                        : 'rgba(139, 92, 246, 0.25)',
                  }}
                />
                <p className="font-display text-3xl font-bold tracking-[-0.03em] text-gradient sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 font-display text-sm font-semibold text-slate-100 sm:text-[0.96rem]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {metric.detail}
                </p>
              </motion.div>
            ))}

            {/* Academic snapshot strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.34, ease: easeCurve }}
              className="glass-panel col-span-2 rounded-3xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-sky-400/90">
                    Education Snapshot
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-slate-100">
                    {PERSONAL_INFO.college}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {PERSONAL_INFO.degree}
                  </p>
                </div>
                <span className="rounded-xl border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-200">
                  Class of {PERSONAL_INFO.graduation.split(' ')[1]}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
