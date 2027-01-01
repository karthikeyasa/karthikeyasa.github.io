import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { portfolio } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { useWebGLSupport } from '../hooks/useWebGLSupport'
import { CanvasErrorBoundary } from './CanvasErrorBoundary'
import { MagneticWrapper } from './MagneticButton'
import { MonogramFallback } from './MonogramFallback'

const HeroScene3D = lazy(() => import('./HeroScene3D'))

interface HeroProps {
  theme: Theme
  resumeAvailable: boolean
}

export function Hero({ theme, resumeAvailable }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotionPref()
  const { supported: webglSupported, setSupported: setWebglSupported, checkSupport } = useWebGLSupport()
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mount3D, setMount3D] = useState(false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Lazy-load the 3D scene so initial paint stays instant and mobile TBT stays minimal.
  // - Desktop: checks WebGL and mounts after idle callback.
  // - Mobile / Save-Data: checks WebGL and mounts on first user interaction (scroll, tap, touch, key).
  useEffect(() => {
    if (prefersReduced || !webglSupported || mount3D) return

    const tryMount = () => {
      if (checkSupport()) {
        setMount3D(true)
      }
    }

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const deferUntilInteraction = isMobile || Boolean(conn?.saveData)

    if (deferUntilInteraction) {
      const events: (keyof WindowEventMap)[] = ['scroll', 'touchstart', 'pointerdown', 'keydown']
      events.forEach((ev) => window.addEventListener(ev, tryMount, { passive: true, once: true }))
      return () => {
        events.forEach((ev) => window.removeEventListener(ev, tryMount))
      }
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(tryMount, { timeout: 1400 })
      return () => win.cancelIdleCallback?.(idleId)
    }
    const timer = window.setTimeout(tryMount, 600)
    return () => window.clearTimeout(timer)
  }, [prefersReduced, webglSupported, isMobile, mount3D, checkSupport])

  useEffect(() => {
    if (prefersReduced) return
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = Math.max(rect.height, 1)
      const progress = Math.min(Math.max(-rect.top / total, 0), 1)
      setScrollProgress(progress)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [prefersReduced])

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !webglSupported || isMobile) return
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    setPointer({ x: nx, y: ny })
  }

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 })
  }

  const show3D = mount3D && webglSupported && !prefersReduced

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hero-grid-bg relative overflow-hidden border-b border-line"
    >
      {/* Subtle ambient background glows — pure radial gradients (zero blur filter cost) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ contain: 'layout paint' }}
        aria-hidden="true"
      >
        <div
          className="absolute -left-36 -top-32 h-[32rem] w-[32rem] rounded-full opacity-25 dark:opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.55) 0%, rgba(34, 211, 238, 0.14) 38%, transparent 70%)' }}
        />
        <div
          className="absolute -right-28 top-[220px] h-[32rem] w-[32rem] rounded-full opacity-22 dark:opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, rgba(139, 92, 246, 0.14) 38%, transparent 70%)' }}
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8 lg:py-16">
        {/* Left: immediate, crystal-clear recruiter overview */}
        <div className="relative z-10 min-h-[380px] max-w-2xl sm:min-h-0">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/85 px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" aria-hidden="true" />
            <span>{portfolio.institution}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-6xl">
            {portfolio.name}
          </h1>

          <p className="mt-3 font-display text-lg font-semibold sm:text-xl lg:text-2xl">
            <span className="accent-gradient-text">{portfolio.headline}</span>
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            {portfolio.heroSummary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrapper>
              <a
                href="#projects"
                className="focus-ring accent-gradient-bg inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition hover:brightness-110"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href="#contact"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-primary transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                Contact Me
              </a>
            </MagneticWrapper>

            {resumeAvailable && (
              <MagneticWrapper>
                <a
                  href={portfolio.resume.path}
                  download={portfolio.resume.downloadName}
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--accent-violet)]/45 bg-[var(--accent-violet-soft)] px-5 py-3 text-sm font-semibold text-primary transition hover:border-[var(--accent-violet)]"
                >
                  <Download className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
                  {portfolio.resume.label}
                </a>
              </MagneticWrapper>
            )}
          </div>

          {/* Quick recruiter links */}
          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-muted">
            <a
              href={`mailto:${portfolio.contact.email}`}
              className="focus-ring inline-flex items-center gap-1.5 rounded-md py-1 transition hover:text-[var(--accent-cyan)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{portfolio.contact.email}</span>
            </a>
            <span className="hidden text-soft sm:inline" aria-hidden="true">
              •
            </span>
            <div className="flex items-center gap-3">
              <a
                href={portfolio.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-md py-1 transition hover:text-[var(--accent-cyan)]"
                aria-label="GitHub profile"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={portfolio.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded-md py-1 transition hover:text-[var(--accent-cyan)]"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: subtle dedicated 3D stage (keeps text legible at all widths) */}
        <div
          className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center sm:h-80 sm:max-w-md lg:h-[430px] lg:max-w-none"
          style={{ contain: 'layout' }}
        >
          <div className="h-full w-full opacity-95">
            {show3D ? (
              <CanvasErrorBoundary
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <MonogramFallback compact={isMobile} />
                  </div>
                }
                onError={() => setWebglSupported(false)}
              >
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <MonogramFallback compact={isMobile} />
                    </div>
                  }
                >
                  <HeroScene3D
                    theme={theme}
                    isMobile={isMobile}
                    scrollProgress={scrollProgress}
                    pointer={pointer}
                    monogram={portfolio.monogram}
                    onContextLost={() => setWebglSupported(false)}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <MonogramFallback compact={isMobile} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div className="relative hidden justify-center pb-6 lg:flex">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="focus-ring inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-soft transition hover:text-primary"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
