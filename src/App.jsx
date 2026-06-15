import { useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import SkillBalls from './components/SkillBalls'
import Work from './components/Work'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EasterEggs from './components/EasterEggs'
import useLenis from './hooks/useLenis'
import useCursor from './hooks/useCursor'
import useReveal from './hooks/useReveal'

export default function App() {
  const [started, setStarted] = useState(false)
  const [breach, setBreach] = useState(false)

  useLenis()
  useCursor()
  useReveal()

  return (
    <>
      {/* Cursors */}
      <div id="c-dot"/>
      <div id="c-ring"/>

      {/* Preloader */}
      <Preloader onDone={() => setStarted(true)} />

      {/* Breach mode */}
      {breach && (
        <style>{`
          :root {
            --neon: #ff2244 !important;
            --cream: #ffcccc !important;
            --border: rgba(255,34,68,0.15) !important;
            --neon-dim: rgba(255,34,68,0.1) !important;
          }
          h1 { animation: glitchName .18s ease infinite alternate !important; }
          @keyframes glitchName {
            0%  { text-shadow: 3px 0 #ff2244, -3px 0 #00ffaa; }
            100%{ text-shadow: -3px 0 #ff2244,  3px 0 #00ffaa; }
          }
        `}</style>
      )}

      <Navbar />
      <Hero started={started} />
      <Marquee />
      <About />
      <SkillBalls />
      <Work />
      <Credentials />
      <Contact />
      <Footer />

      <EasterEggs breach={breach} setBreach={setBreach} />
    </>
  )
}
