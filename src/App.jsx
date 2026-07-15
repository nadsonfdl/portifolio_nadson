import { useState, useCallback } from 'react'
import Loader from './components/Loader'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import IntroSection from './components/IntroSection'
import NeuralSection from './components/NeuralSection'
import ExperienceSection from './components/ExperienceSection'
import TestimonialsSection from './components/TestimonialsSection'
import ProjectsSection from './components/ProjectsSection'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const handleLoaderComplete = useCallback(() => setLoaded(true), [])

  return (
    <div className="relative noise">
      {/* Loader overlay */}
      <Loader onComplete={handleLoaderComplete} />

      {/* Main site */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
          pointerEvents: loaded ? 'auto' : 'none',
        }}
      >
        <Header />
        <main>
          <HeroSection />
          <IntroSection />
          <NeuralSection />
          <ExperienceSection />
          <TestimonialsSection />
          <ProjectsSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}
