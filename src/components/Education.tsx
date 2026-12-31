import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const easeCurve = [0.22, 1, 0.36, 1] as const

export function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Academic foundation &"
          highlight="milestones"
          description="Consistent academic performance across secondary, intermediate, and undergraduate computer science engineering."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical gradient rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-sky-400 via-indigo-500/60 to-violet-500/20 sm:left-[11px]"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: easeCurve,
                }}
                className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full sm:-left-[34px] sm:h-5 sm:w-5 ${
                    idx === 0
                      ? 'bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.8)]'
                      : 'border border-sky-400/50 bg-[#080d1d]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0 ? 'bg-[#05070d]' : 'bg-violet-400'
                    }`}
                  />
                </span>

                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/12 text-sky-300 ring-1 ring-sky-400/20">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-slate-50">
                        {item.institution}
                      </h3>
                      {item.status && (
                        <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase text-sky-200">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <p className="text-base font-medium text-slate-200">{item.degree}</p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-sky-400/80" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-violet-400/80" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* CGPA display */}
                  <div className="self-start rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left md:text-right">
                    <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-slate-400">
                      {item.scoreLabel}
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold tracking-[-0.03em] text-gradient">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400">
                  {item.summary}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
