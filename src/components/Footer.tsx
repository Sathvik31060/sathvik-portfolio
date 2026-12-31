import { ArrowUp, Mail } from 'lucide-react'
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative border-t border-white/[0.08] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('home')
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-violet-500/25 ring-1 ring-white/15">
                <span className="font-display text-sm font-bold text-gradient">S</span>
              </span>
              <span className="font-display text-sm font-semibold text-slate-100">
                {PERSONAL_INFO.fullName}
              </span>
            </a>
            <p className="mt-2 font-mono text-xs text-slate-500">
              {PERSONAL_INFO.role} · {PERSONAL_INFO.college}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.id)
                  }}
                  className="transition-colors hover:text-sky-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile placeholder"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Sathvik"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-sky-400/35 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              id="back-to-top-btn"
              onClick={() => scrollTo('home')}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-300 transition-colors hover:border-sky-400/50 hover:bg-sky-500/20 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
