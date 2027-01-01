import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import type { Theme } from '../hooks/useTheme'
import { ThemeToggle } from './ThemeToggle'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
  resumeAvailable: boolean
}

export function Navbar({ theme, onToggleTheme, resumeAvailable }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReduced = useReducedMotionPref()

  const handleMobileNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setMenuOpen(false)
    const delay = prefersReduced ? 0 : 220
    window.setTimeout(() => {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
        window.history.replaceState(null, '', href)
      }
    }, delay)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-glass shadow-sm'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2.5 rounded-lg py-1"
          aria-label="KSA — Karthikeya S Arun Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface font-display text-sm font-bold tracking-tight text-primary">
            <span className="accent-gradient-text">{portfolio.monogram}</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-primary sm:inline">
            {portfolio.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {portfolio.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-3.5 py-2 text-sm font-medium text-muted transition hover:bg-subtle hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {resumeAvailable && (
            <a
              href={portfolio.resume.path}
              download={portfolio.resume.downloadName}
              className="focus-ring hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          )}

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-primary md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-line bg-glass md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {portfolio.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileNavClick(event, link.href)}
                  className="focus-ring rounded-xl px-4 py-3 text-base font-medium text-primary transition hover:bg-subtle"
                >
                  {link.label}
                </a>
              ))}
              {resumeAvailable && (
                <a
                  href={portfolio.resume.path}
                  download={portfolio.resume.downloadName}
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-xl accent-gradient-bg px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {portfolio.resume.label}
                </a>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
