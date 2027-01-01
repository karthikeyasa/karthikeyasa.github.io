import { motion } from 'framer-motion'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { MagneticWrapper } from './MagneticButton'

export function Contact() {
  const prefersReduced = useReducedMotionPref()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input')
      input.value = portfolio.contact.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="card-surface relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35"
            style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.5) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-35"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
              05 / Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Let&apos;s connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Open to internships, collaborative software projects, and opportunities to learn and contribute as a developer.
            </p>
          </div>

          <div className="relative mt-8 grid gap-4 md:grid-cols-3">
            {/* Email card with mailto + copy button */}
            <div className="rounded-2xl border border-line bg-subtle/60 p-5 md:col-span-1">
              <div className="flex items-center gap-2 text-[var(--accent-cyan)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-soft">
                  Email
                </span>
              </div>
              <p className="mt-3 break-all text-sm font-semibold text-primary">
                {portfolio.contact.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <MagneticWrapper strength={0.16}>
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="focus-ring accent-gradient-bg inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Send Email
                  </a>
                </MagneticWrapper>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`focus-ring inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    copied
                      ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-line bg-surface text-primary hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]'
                  }`}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            {/* GitHub card */}
            <a
              href={portfolio.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex flex-col justify-between rounded-2xl border border-line bg-subtle/60 p-5 transition hover:border-[var(--accent-cyan)]/50"
            >
              <div>
                <div className="flex items-center justify-between text-primary">
                  <div className="flex items-center gap-2 text-[var(--accent-violet)]">
                    <GithubIcon className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-soft">
                      GitHub
                    </span>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-soft transition group-hover:text-[var(--accent-cyan)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-primary">
                  {portfolio.contact.githubHandle}
                </p>
              </div>
              <p className="mt-4 text-xs text-muted">Browse source code &amp; repositories</p>
            </a>

            {/* LinkedIn card */}
            <a
              href={portfolio.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex flex-col justify-between rounded-2xl border border-line bg-subtle/60 p-5 transition hover:border-[var(--accent-cyan)]/50"
            >
              <div>
                <div className="flex items-center justify-between text-primary">
                  <div className="flex items-center gap-2 text-[var(--accent-cyan)]">
                    <LinkedinIcon className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-soft">
                      LinkedIn
                    </span>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-soft transition group-hover:text-[var(--accent-cyan)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-primary">
                  {portfolio.contact.linkedinHandle}
                </p>
              </div>
              <p className="mt-4 text-xs text-muted">Connect for internships &amp; placements</p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
