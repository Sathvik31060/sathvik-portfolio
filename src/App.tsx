import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { AchievementsAndCerts } from './components/AchievementsAndCerts'
import { BackgroundEffects } from './components/BackgroundEffects'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeBand } from './components/ResumeBand'
import { Skills } from './components/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070d] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <BackgroundEffects />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <AchievementsAndCerts />
          <ResumeBand />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
