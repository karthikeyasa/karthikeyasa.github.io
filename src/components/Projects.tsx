import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Maximize2,
  Users,
  X,
} from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { useCallback, useEffect, useRef, useState } from 'react'
import { portfolio, type ProjectItem, type ProjectScreenshot } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { MagneticWrapper } from './MagneticButton'

interface LightboxState {
  projectTitle: string
  screenshots: ProjectScreenshot[]
  index: number
}

function ProjectCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: ProjectItem
  index: number
  onOpenLightbox: (project: ProjectItem, startIndex: number) => void
}) {
  const prefersReduced = useReducedMotionPref()
  const cardRef = useRef<HTMLElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [activeSlide, setActiveSlide] = useState(0)
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({})

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !cardRef.current) return
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - py) * 5,
      rotateY: (px - 0.5) * 6,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  const currentShot = project.screenshots[activeSlide]
  const shotBroken = !currentShot || brokenImages[currentShot.src]

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? project.screenshots.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === project.screenshots.length - 1 ? 0 : prev + 1))
  }

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      style={{ perspective: '1200px' }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 180ms ease-out',
              }
        }
        className={`card-surface overflow-hidden rounded-3xl ${
          project.featured ? 'ring-1 ring-[var(--accent-cyan)]/25' : ''
        }`}
      >
        <div className="grid gap-0 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Media gallery */}
          <div className="relative flex flex-col justify-center border-b border-line bg-subtle/60 p-4 sm:p-6 lg:border-b-0 lg:border-r">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-surface">
              {!shotBroken ? (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(project, activeSlide)}
                  className="focus-ring relative block h-full w-full cursor-pointer text-left"
                  aria-label={`Expand screenshot: ${currentShot.caption}`}
                >
                  <img
                    src={currentShot.src}
                    alt={currentShot.alt}
                    width={1280}
                    height={800}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [currentShot.src]: true }))
                    }
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-white opacity-90 backdrop-blur transition group-hover:scale-105 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                /* Designed fallback only if image fails to load */
                <div className="flex h-full w-full flex-col items-center justify-center bg-subtle p-6 text-center">
                  <span className="font-display accent-gradient-text text-2xl font-bold">
                    {project.title}
                  </span>
                  <span className="mt-2 text-xs text-muted">{project.subtitle}</span>
                </div>
              )}

              {project.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous screenshot"
                    className="focus-ring absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-slate-950 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next screenshot"
                    className="focus-ring absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-slate-950 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + slide selector */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs font-medium text-muted">
                {currentShot?.caption ?? project.subtitle}
              </p>
              <span className="font-mono text-[11px] text-soft">
                {activeSlide + 1} / {project.screenshots.length}
              </span>
            </div>

            {/* Thumbnail strip */}
            {project.screenshots.length > 1 && (
              <div
                className="mt-3 grid grid-cols-4 gap-2"
                role="tablist"
                aria-label={`${project.title} screenshots`}
              >
                {project.screenshots.map((shot, shotIndex) => {
                  const isActive = shotIndex === activeSlide
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View screenshot ${shotIndex + 1}: ${shot.caption}`}
                      onClick={() => setActiveSlide(shotIndex)}
                      className={`focus-ring relative aspect-[16/10] overflow-hidden rounded-lg border transition cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent-cyan)] ring-2 ring-[var(--accent-cyan)]/30 opacity-100'
                          : 'border-line opacity-65 hover:opacity-100 hover:border-[var(--accent-violet)]/50'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt=""
                        width={320}
                        height={200}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                    project.featured
                      ? 'border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                      : 'border border-[var(--accent-violet)]/40 bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]'
                  }`}
                >
                  {!project.featured && <Users className="h-3.5 w-3.5" aria-hidden="true" />}
                  {project.badge}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent-cyan)]">
                {project.subtitle}
              </p>

              {project.attributionNote && (
                <p className="mt-3 rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                  {project.attributionNote}
                </p>
              )}

              {project.role && (
                <p className="mt-3 text-sm leading-relaxed text-primary/90">
                  {project.role}
                </p>
              )}

              <div className="mt-5 space-y-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-soft">
                  Problem Solved
                </h4>
                <p className="text-sm leading-relaxed text-muted">{project.problemSolved}</p>
              </div>

              <div className="mt-5">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-soft">
                  Key Features
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label={`${project.title} tech stack`}
              >
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-subtle/75 px-2.5 py-1 font-mono text-[11px] font-medium text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action buttons + Render wake-up note */}
            <div className="mt-7 border-t border-line pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticWrapper>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring accent-gradient-bg inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                  >
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    View Code
                  </a>
                </MagneticWrapper>
              </div>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-soft">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{project.demoNote}</span>
              </p>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}

export function Projects() {
  const prefersReduced = useReducedMotionPref()
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const prevLightbox = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null
      return {
        ...prev,
        index: prev.index === 0 ? prev.screenshots.length - 1 : prev.index - 1,
      }
    })
  }, [])

  const nextLightbox = useCallback(() => {
    setLightbox((prev) => {
      if (!prev) return null
      return {
        ...prev,
        index: prev.index === prev.screenshots.length - 1 ? 0 : prev.index + 1,
      }
    })
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') prevLightbox()
      if (event.key === 'ArrowRight') nextLightbox()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox, closeLightbox, prevLightbox, nextLightbox])

  return (
    <section id="projects" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            03 / Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Featured work
          </h2>
          <p className="mt-3 text-base text-muted">
            Full-stack and AI-integrated applications verified directly against their repositories. Click any screenshot to inspect it closely.
          </p>
        </motion.div>

        <div className="space-y-8">
          {portfolio.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenLightbox={(selected, startIndex) =>
                setLightbox({
                  projectTitle: selected.title,
                  screenshots: selected.screenshots,
                  index: startIndex,
                })
              }
            />
          ))}
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.projectTitle} screenshot viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/88 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReduced ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-slate-950 p-3 shadow-2xl sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {lightbox.projectTitle}
                  </p>
                  <p className="text-xs text-slate-300">
                    {lightbox.screenshots[lightbox.index].caption} ({lightbox.index + 1}/
                    {lightbox.screenshots.length})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close screenshot viewer"
                  className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                <img
                  src={lightbox.screenshots[lightbox.index].src}
                  alt={lightbox.screenshots[lightbox.index].alt}
                  className="max-h-[72vh] w-full object-contain"
                />

                {lightbox.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevLightbox}
                      aria-label="Previous screenshot"
                      className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-white hover:bg-slate-950 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      aria-label="Next screenshot"
                      className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 text-white hover:bg-slate-950 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
