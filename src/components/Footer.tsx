import { ArrowUp, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-primary">
            {portfolio.name}
          </p>
          <p className="mt-0.5 text-xs text-soft">
            © {CURRENT_YEAR} · {portfolio.institution}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${portfolio.contact.email}`}
            aria-label="Email Karthikeya S Arun"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={portfolio.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={portfolio.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
          >
            <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="focus-ring ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:border-[var(--accent-violet)] hover:text-[var(--accent-violet)]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
