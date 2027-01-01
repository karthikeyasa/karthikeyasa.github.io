import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'
import { portfolio } from './data/portfolio'
import { useResumeAvailable } from './hooks/useResumeAvailable'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()
  const resumeAvailable = useResumeAvailable(portfolio.resume.path)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <a
          href="#main-content"
          className="focus-ring sr-only fixed left-4 top-4 z-[200] rounded-full accent-gradient-bg px-4 py-2 text-sm font-semibold text-white focus:not-sr-only"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          resumeAvailable={resumeAvailable}
        />

        <main id="main-content">
          <Hero theme={theme} resumeAvailable={resumeAvailable} />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
