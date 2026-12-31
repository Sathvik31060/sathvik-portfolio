import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Info, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { GithubIcon } from './SocialIcons'

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack Web', 'Embedded Systems']
const easeCurve = [0.22, 1, 0.36, 1] as const

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  useEffect(() => {
    if (!selectedProject) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Featured Work"
            title="Selected software &"
            highlight="embedded projects"
            description="Full-stack web platforms and real-time hardware systems built through practical engineering."
          />

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="glass-panel mb-12 inline-flex flex-wrap gap-1 self-start rounded-2xl p-1.5 lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`project-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-[0.8rem] ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500/30 via-indigo-500/30 to-violet-500/30 ring-1 ring-sky-400/35"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: easeCurve }}
                className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              >
                {/* Media header */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/9] w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                  aria-label={`Inspect details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#070b17] via-[#070b17]/25 to-transparent"
                  />
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#05070d]/65 px-3 py-1 font-mono text-[11px] font-medium text-sky-200 backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#05070d]/65 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                      {project.index}
                    </span>
                  </div>
                </button>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-slate-50 transition-colors group-hover:text-sky-200">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-sky-300/80">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      id={`project-details-btn-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-200 transition-colors hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                    >
                      Project Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`project-github-btn-${project.id}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-all duration-200 hover:border-sky-400/50 hover:bg-sky-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        {project.githubLabel}
                      </a>
                    ) : (
                      <span
                        title="Repository link placeholder — add your GitHub repo URL in src/data/portfolio.ts"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-medium text-slate-400"
                      >
                        <Info className="h-3.5 w-3.5 text-violet-400" />
                        {project.githubLabel}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#03050a]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: easeCurve }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-slate-400/20 bg-[#080d1d]/95"
            >
              <button
                type="button"
                id="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#05070d]/75 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080d1d] via-[#080d1d]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-6 flex items-center gap-2">
                  <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 font-mono text-[11px] font-medium text-sky-200 backdrop-blur-md">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-[-0.03em] text-slate-50 sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-sky-300">
                  {selectedProject.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <p className="mb-3 font-mono text-[11px] tracking-[0.16em] uppercase text-slate-400">
                    Key Highlights (From Resume)
                  </p>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-slate-400">
                    Technologies &amp; Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08]"
                  >
                    Close
                  </button>

                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Open GitHub Repository
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-4 py-2.5 text-xs font-medium text-violet-200">
                      <Info className="h-4 w-4" />
                      Repository link placeholder
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
