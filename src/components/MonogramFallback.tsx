import { portfolio } from '../data/portfolio'

interface MonogramFallbackProps {
  compact?: boolean
}

export function MonogramFallback({ compact = false }: MonogramFallbackProps) {
  return (
    <div
      className={`relative flex items-center justify-center ${
        compact ? 'h-56 w-56 sm:h-64 sm:w-64' : 'h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96'
      }`}
      style={{ contain: 'layout' }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(34,211,238,0.42), transparent 56%), radial-gradient(circle at 70% 70%, rgba(139,92,246,0.42), transparent 56%)',
        }}
      />
      <div className="animate-float-slow absolute inset-6 rounded-full border border-[var(--accent-cyan)]/35 border-dashed" />
      <div className="absolute inset-12 rotate-12 rounded-3xl border border-[var(--accent-violet)]/35 bg-surface/40" />
      <div className="absolute right-6 top-10 h-6 w-6 rotate-45 rounded-md border border-[var(--accent-cyan)]/60 bg-[var(--accent-cyan-soft)]" />
      <div className="absolute bottom-12 left-8 h-5 w-5 rounded-full border border-[var(--accent-violet)]/60 bg-[var(--accent-violet-soft)]" />
      <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-line bg-surface/90 shadow-2xl sm:h-44 sm:w-44">
        <span className="font-display accent-gradient-text text-5xl font-bold tracking-wider sm:text-6xl">
          {portfolio.monogram}
        </span>
      </div>
    </div>
  )
}
