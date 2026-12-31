import { motion } from 'framer-motion'
import { Award, Layers, ShieldCheck, Terminal, Wrench, Bot, Cloud } from 'lucide-react'
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type AchievementItem,
  type CertificationItem,
} from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const easeCurve = [0.22, 1, 0.36, 1] as const

function AchievementIcon({ name }: { name: AchievementItem['iconName'] }) {
  switch (name) {
    case 'terminal':
      return <Terminal className="h-5 w-5 text-sky-300" />
    case 'layers':
      return <Layers className="h-5 w-5 text-indigo-300" />
    case 'wrench':
      return <Wrench className="h-5 w-5 text-violet-300" />
  }
}

function CertIcon({ id }: { id: CertificationItem['id'] }) {
  if (id === 'aws-ccp') return <Cloud className="h-5 w-5 text-sky-300" />
  if (id === 'ethical-hacking') return <ShieldCheck className="h-5 w-5 text-violet-300" />
  return <Bot className="h-5 w-5 text-indigo-300" />
}

const CERT_ACCENTS: Record<CertificationItem['accent'], { ring: string; badge: string; glow: string }> = {
  sky: {
    ring: 'bg-sky-500/12 ring-sky-400/25',
    badge: 'border-sky-400/25 bg-sky-500/10 text-sky-200',
    glow: 'rgba(56, 189, 248, 0.22)',
  },
  violet: {
    ring: 'bg-violet-500/14 ring-violet-400/25',
    badge: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
    glow: 'rgba(139, 92, 246, 0.22)',
  },
  indigo: {
    ring: 'bg-indigo-500/14 ring-indigo-400/25',
    badge: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-200',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
}

export function AchievementsAndCerts() {
  return (
    <section
      id="achievements"
      aria-label="Achievements and Certifications"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Achievements */}
        <SectionHeading
          index="05"
          eyebrow="Achievements"
          title="Hands-on progress &"
          highlight="milestones"
          description="Practical problem-solving and engineering output built across coding platforms, web apps, and embedded hardware."
        />

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: easeCurve }}
              className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] ring-1 ring-white/12 transition-transform duration-300 group-hover:scale-105">
                  <AchievementIcon name={item.iconName} />
                </div>
                <span className="font-display text-3xl font-bold tracking-[-0.03em] text-gradient">
                  {item.stat}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-slate-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Certifications & Virtual Internships */}
        <div id="certifications" className="mt-20 pt-4 sm:mt-24">
          <SectionHeading
            index="06"
            eyebrow="Certifications & Internships"
            title="Verified credentials &"
            highlight="learning"
            description="Industry-aligned certifications and virtual internship training in cloud, cybersecurity, and automation."
          />

          <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
            {CERTIFICATIONS.map((cert, idx) => {
              const style = CERT_ACCENTS[cert.accent]
              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: easeCurve }}
                  className="glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: style.glow }}
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 ${style.ring}`}
                    >
                      <CertIcon id={cert.id} />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] uppercase ${style.badge}`}
                    >
                      {cert.badgeCode}
                    </span>
                  </div>

                  <p className="relative mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                    <Award className="h-3.5 w-3.5 text-sky-400/80" />
                    {cert.type}
                  </p>

                  <h3 className="relative mt-2 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-slate-50">
                    {cert.title}
                  </h3>

                  <p className="relative mt-1 text-xs font-medium text-sky-300/90">
                    {cert.issuer}
                  </p>

                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {cert.detail}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
