import { motion, useScroll, useTransform } from 'framer-motion'
import { Award, Cpu, Trophy } from 'lucide-react'
import { useRef } from 'react'
import { portfolio } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotionPref()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="certificates" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            04 / Hackathons &amp; Certificates
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Hackathons, workshops and certificates
          </h2>
          <p className="mt-3 text-base text-muted">
            Hands-on learning outside the classroom through hackathons and technical workshops.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative mx-auto max-w-3xl pl-9 sm:pl-12">
          {/* Base track */}
          <div
            className="absolute bottom-2 left-3.5 top-2 w-[2px] rounded-full bg-slate-400/25 sm:left-4"
            aria-hidden="true"
          />
          {/* Animated gradient fill line */}
          <motion.div
            className="absolute bottom-2 left-3.5 top-2 w-[2px] origin-top rounded-full sm:left-4"
            style={{
              scaleY: prefersReduced ? 1 : lineScaleY,
              background: 'linear-gradient(180deg, #22d3ee 0%, #8b5cf6 100%)',
            }}
            aria-hidden="true"
          />

          <ol className="space-y-6">
            {portfolio.certificates.map((cert, index) => {
              const isHackathon = cert.category === 'Hackathon'
              const Icon = isHackathon ? Trophy : cert.type === 'Certificate of Completion' ? Award : Cpu

              return (
                <motion.li
                  key={cert.id}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    className={`absolute -left-9 top-6 flex h-7 w-7 items-center justify-center rounded-full border sm:-left-12 sm:h-8 sm:w-8 ${
                      isHackathon
                        ? 'border-[var(--accent-cyan)]/50 bg-[var(--bg-elevated)] text-[var(--accent-cyan)]'
                        : 'border-[var(--accent-violet)]/50 bg-[var(--bg-elevated)] text-[var(--accent-violet)]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>

                  <article className="card-surface rounded-2xl p-5 transition hover:border-[var(--accent-cyan)]/40 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            isHackathon
                              ? 'bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                              : 'bg-[var(--accent-violet-soft)] text-[var(--accent-violet)]'
                          }`}
                        >
                          {cert.category}
                        </span>
                        <span className="font-mono text-[11px] text-soft">{cert.type}</span>
                      </div>
                      <time className="font-mono text-[11px] font-medium text-soft">
                        {cert.date}
                      </time>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold text-primary sm:text-xl">
                      {cert.title}
                    </h3>
                  </article>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
