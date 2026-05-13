import { useState } from 'react'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import ScrollProgressBar from './components/ScrollProgressBar'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'

function App() {
  const [loaderDone, setLoaderDone] = useState(false)

  return (
    <>
      <CustomCursor />
      <ScrollProgressBar />
      <ParticleBackground />
      <Loader onDone={() => setLoaderDone(true)} />

      {loaderDone && (
        <>
          <Navbar />
          <main style={{ position: 'relative', zIndex: 1 }}>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
        </>
      )}
    </>
  )
}

export default App
