import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  ExternalLink,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { PERSONAL_INFO } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const easeCurve = [0.22, 1, 0.36, 1] as const

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [copied, setCopied] = useState(false)
  const [submittedDraftUrl, setSubmittedDraftUrl] = useState<string | null>(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback copy method for restricted clipboard environments
      const textarea = document.createElement('textarea')
      textarea.value = PERSONAL_INFO.email
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const subjectText =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    const bodyText = `Hi Sathvik,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subjectText,
    )}&body=${encodeURIComponent(bodyText)}`

    setSubmittedDraftUrl(mailtoUrl)
    window.location.href = mailtoUrl
  }

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Get in Touch"
          title="Let&rsquo;s build something"
          highlight="meaningful"
          description="Open to software engineering internships, collaborative projects, and conversations around AI and cloud technologies."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email card */}
            <div className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-300 ring-1 ring-sky-400/25">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-slate-100 transition-colors hover:text-sky-300 sm:text-[0.95rem]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              {copied && (
                <p className="mt-2 font-mono text-[11px] text-emerald-300">
                  Copied email to clipboard.
                </p>
              )}
            </div>

            {/* Phone & Location card */}
            <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/12 text-indigo-300 ring-1 ring-indigo-400/25">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-1 block text-sm font-semibold text-slate-100 transition-colors hover:text-sky-300"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-4 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/12 text-violet-300 ring-1 ring-violet-400/25">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social profiles */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-github-link"
                className="glass-panel glass-panel-hover flex items-center justify-between gap-3 rounded-2xl px-4 py-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon className="h-5 w-5 shrink-0 text-slate-100" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-100">GitHub</p>
                    <p className="truncate font-mono text-[11px] text-slate-400">
                      @{PERSONAL_INFO.githubUsername}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-link"
                title="Placeholder LinkedIn URL — replace in src/data/portfolio.ts"
                className="glass-panel glass-panel-hover flex items-center justify-between gap-3 rounded-2xl px-4 py-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedinIcon className="h-5 w-5 shrink-0 text-sky-400" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-100">LinkedIn</p>
                    <p className="truncate font-mono text-[11px] text-slate-400">
                      linkedin.com/in/sathvik-garigapati-a99b30295
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              </a>
            </div>
          </motion.div>

          {/* Right interactive contact form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: easeCurve }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-slate-50">
              Send a message
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Submitting prepares a pre-addressed email draft to{' '}
              <span className="font-mono text-xs text-sky-300">{PERSONAL_INFO.email}</span>{' '}
              in your default mail app.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                    }}
                    placeholder="Alex Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/12 bg-[#060a16]/75 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/12 bg-[#060a16]/75 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300"
                >
                  Subject <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full rounded-xl border border-white/12 bg-[#060a16]/75 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                  }}
                  placeholder="Tell me about the role, idea, or project you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#060a16]/75 px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>

                {submittedDraftUrl && (
                  <a
                    href={submittedDraftUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                  >
                    <Check className="h-4 w-4" />
                    Draft ready — click if your mail app didn&rsquo;t open
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
