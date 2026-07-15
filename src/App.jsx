import { useState, useCallback } from 'react'
import Loader from './components/Loader'
import Header from './components/Header'
import Hero from './components/hero/Hero'
import About from './components/about/About'
import ActuationMap from './components/about/ActuationMap'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import CaseStudy from './components/CaseStudy'
import TestimonialsSection from './components/TestimonialsSection'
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
          <Hero />
          <About />
          <ActuationMap />
          <ExperienceSection />
          <ProjectsSection />
          <CaseStudy />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>
    </div>
  )
}
