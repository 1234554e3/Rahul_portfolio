import { useState, useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2200)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Main Content */}
      {!isLoading && (
        <>
          {/* Particle Background - only on hero */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <ParticleBackground />
          </div>

          <Navbar />

          <main>
            <Hero />
            <About />
            <Projects />
            <Services />
            <Skills />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </>
  )
}

export default App
