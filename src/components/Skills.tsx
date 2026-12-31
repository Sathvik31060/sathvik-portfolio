import { motion } from 'framer-motion'
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react'
import { SKILL_CATEGORIES, type SkillAccent, type SkillCategory } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

const easeCurve = [0.22, 1, 0.36, 1] as const

function CategoryIcon({ name, className }: { name: SkillCategory['iconName']; className: string }) {
  switch (name) {
    case 'code':
      return <Code2 className={className} />
    case 'layout':
      return <Layout className={className} />
    case 'server':
      return <Server className={className} />
    case 'database':
      return <Database className={className} />
    case 'cloud':
      return <Cloud className={className} />
    case 'sparkles':
      return <Sparkles className={className} />
    case 'cpu':
      return <Cpu className={className} />
  }
}

const ACCENT_STYLES: Record<
  SkillAccent,
  { iconWrap: string; iconColor: string; glow: string; tagHover: string }
> = {
  sky: {
    iconWrap: 'bg-sky-500/12 ring-sky-400/25',
    iconColor: 'text-sky-300',
    glow: 'rgba(56, 189, 248, 0.2)',
    tagHover: 'hover:border-sky-400/40 hover:bg-sky-500/12 hover:text-sky-100',
  },
  cyan: {
    iconWrap: 'bg-cyan-500/12 ring-cyan-400/25',
    iconColor: 'text-cyan-300',
    glow: 'rgba(34, 211, 238, 0.18)',
    tagHover: 'hover:border-cyan-400/40 hover:bg-cyan-500/12 hover:text-cyan-100',
  },
  indigo: {
    iconWrap: 'bg-indigo-500/14 ring-indigo-400/25',
    iconColor: 'text-indigo-300',
    glow: 'rgba(99, 102, 241, 0.22)',
    tagHover: 'hover:border-indigo-400/40 hover:bg-indigo-500/14 hover:text-indigo-100',
  },
  violet: {
    iconWrap: 'bg-violet-500/14 ring-violet-400/25',
    iconColor: 'text-violet-300',
    glow: 'rgba(139, 92, 246, 0.22)',
    tagHover: 'hover:border-violet-400/40 hover:bg-violet-500/14 hover:text-violet-100',
  },
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools & technologies I"
          highlight="build with"
          description="A structured overview of the programming languages, frameworks, cloud platforms, AI domains, and computer science fundamentals I work with."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const accent = ACCENT_STYLES[category.accent]
            const isLastOdd =
              idx === SKILL_CATEGORIES.length - 1 && SKILL_CATEGORIES.length % 3 === 1

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: easeCurve,
                }}
                className={`glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-3xl p-6 ${
                  isLastOdd ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                {/* Hover ambient glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: accent.glow }}
                />

                <div className="relative flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 ${accent.iconWrap}`}
                  >
                    <CategoryIcon name={category.iconName} className={`h-5 w-5 ${accent.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition-all duration-200 ${accent.tagHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
