import { motion } from 'framer-motion'
import { Download, ExternalLink, FileText } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'

const easeCurve = [0.22, 1, 0.36, 1] as const

export function ResumeBand() {
  return (
    <section
      id="resume"
      aria-label="Resume Download"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          {/* Ambient electric-blue to violet corner sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(139, 92, 246, 0.22) 55%, transparent 78%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, transparent 75%)',
            }}
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-sky-300">
                <FileText className="h-4 w-4" />
                Curriculum Vitae · PDF
              </div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-slate-50 sm:text-3xl lg:text-[2.15rem]">
                Ready to review the full{' '}
                <span className="text-gradient">resume?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Download the latest copy of {PERSONAL_INFO.fullName}&rsquo;s resume covering academic
                credentials, technical skills, projects, achievements, and certifications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:shrink-0">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Garigapati_Sai_Naga_Sathvik_Resume.pdf"
                id="resume-band-download-btn"
                className="btn-primary-glow inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                id="resume-band-preview-btn"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                View PDF
                <ExternalLink className="h-4 w-4 text-sky-400" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
