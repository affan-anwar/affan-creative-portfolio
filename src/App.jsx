import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Backdrop from './components/Backdrop'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Creative from './sections/Creative'
import Banners from './sections/Banners'
import Motion from './sections/Motion'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  // Recalculate scroll animation positions whenever the page height changes.
  useEffect(() => {
    let timer
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 200) })
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1500); return () => clearTimeout(t) }, [])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader key="pre" />}</AnimatePresence>
      <a className="skip" href="#about">Skip to content</a>
      <Backdrop />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <About /><Skills /><Creative /><Banners /><Motion /><Projects /><Contact />
      </main>
    </MotionConfig>
  )
}
