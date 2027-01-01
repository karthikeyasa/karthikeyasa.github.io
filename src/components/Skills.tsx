import { motion } from 'framer-motion'
import { Code, Database, Globe, Server, Wrench } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

const categoryIcons: Record<string, typeof Code> = {
  Languages: Code,
  Web: Globe,
  'Frameworks and APIs': Server,
  Database: Database,
  Tools: Wrench,
}

export function Skills() {
  const prefersReduced = useReducedMotionPref()

  return (
    <section id="skills" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
            02 / Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Technical toolkit
          </h2>
          <p className="mt-3 text-base text-muted">
            Grouped by area across the languages, web technologies, APIs, databases, and tools I use in projects and coursework.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, index) => {
            const Icon = categoryIcons[group.category] ?? Code
            return (
              <motion.article
                key={group.category}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.24) }}
                className="card-surface group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-cyan)]/45"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-[var(--accent-violet-soft)] text-[var(--accent-violet)] transition group-hover:bg-[var(--accent-cyan-soft)] group-hover:text-[var(--accent-cyan)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-subtle/80 px-3 py-1.5 font-mono text-xs font-medium text-primary transition hover:border-[var(--accent-cyan)]/55 hover:text-[var(--accent-cyan)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
