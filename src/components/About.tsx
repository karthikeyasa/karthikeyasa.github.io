import { motion } from 'framer-motion'
import { Code2, GraduationCap, Layers, Sparkles } from 'lucide-react'
import { portfolio, withBase } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

const factIcons = [GraduationCap, Sparkles, Code2, Layers]

export function About() {
  const prefersReduced = useReducedMotionPref()

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            01 / About
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Building practical software through coursework and hackathons.
          </h2>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* Monogram card — automatically swaps to a photo when portfolio.photoUrl is set */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            {portfolio.photoUrl ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-subtle">
                <img
                  src={withBase(portfolio.photoUrl)}
                  alt={portfolio.photoAlt}
                  width={600}
                  height={600}
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-line bg-subtle/60 p-8 text-center">
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full opacity-40"
                  style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.55) 0%, transparent 70%)' }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-14 -left-14 h-48 w-48 rounded-full opacity-40"
                  style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.55) 0%, transparent 70%)' }}
                  aria-hidden="true"
                />
                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-line bg-surface shadow-xl sm:h-32 sm:w-32">
                  <span className="font-display accent-gradient-text text-4xl font-bold tracking-wider sm:text-5xl">
                    {portfolio.monogram}
                  </span>
                </div>
                <p className="relative mt-5 font-display text-lg font-semibold text-primary">
                  {portfolio.name}
                </p>
                <p className="relative mt-1 text-xs font-medium text-soft">
                  {portfolio.institution}
                </p>
              </div>
            )}
          </motion.div>

          {/* Bio + quick facts */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="space-y-4 text-base leading-relaxed text-muted sm:text-[17px]">
              {portfolio.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {portfolio.quickFacts.map((fact, index) => {
                const Icon = factIcons[index % factIcons.length]
                return (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-line bg-surface/75 p-4 transition hover:border-[var(--accent-violet)]/45"
                  >
                    <div className="mb-2 flex items-center gap-2 text-[var(--accent-cyan)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-soft">
                        {fact.label}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-primary">{fact.value}</p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
