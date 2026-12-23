import { Component, lazy, Suspense, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { asset } from '../data/content'
import { go, tilt, untilt } from '../components/ui'
const Scene = lazy(() => import('../components/Scene'))
gsap.registerPlugin(ScrollTrigger)

// If WebGL is unavailable the page still renders, just without the 3D layer.
class Safe extends Component { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? null : this.props.children } }

export default function Hero({ ready }) {
  const root = useRef()
  useLayoutEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.line > span', { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out' })
      gsap.from('.hero-fade', { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, delay: 0.5 })
      gsap.from('.portrait', { opacity: 0, scale: 0.9, rotateY: -25, duration: 1.4, ease: 'power3.out' })
      gsap.to('.hero-copy', { y: -70, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.portrait-wrap', { y: 60, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [ready])
  return (
    <section id="top" className="hero" ref={root}>
      <Safe><Suspense fallback={null}><Scene /></Suspense></Safe>
      <div className="hero-copy">
        <p className="eyebrow hero-fade">Creative Developer Trainee | Software Developer | Frontend Developer | Full Stack Developer | Data Engineer | Data Analytics</p>
        <h1>
          <span className="line"><span>Transforming</span></span>
          <span className="line"><span>Ideas Into</span></span>
          <span className="line"><span><em>Digital</em></span></span>
          <span className="line"><span><em>Experiences.</em></span></span>
        </h1>
        <p className="lead hero-fade">I combine creativity, technology and thoughtful design to build engaging digital experiences that make an impact.</p>
        <div className="actions hero-fade">
          <a className="btn solid" href="#projects" onClick={(e) => go(e, 'projects')}>Explore my work <ArrowUpRight size={18} /></a>
          <a className="btn" href="#contact" onClick={(e) => go(e, 'contact')}>Let's connect</a>
        </div>
      </div>
      <div className="portrait-wrap">
        <figure className="portrait" onPointerMove={tilt} onPointerLeave={untilt}>
          <span className="arch" />
          <img src={asset('images/affan.webp')} alt="Md Affan Anwar" width="1022" height="823" />
          <figcaption><strong>Md Affan Anwar</strong><span>Bengaluru | Hyderabad, India</span></figcaption>
        </figure>
      </div>
      <a className="scroll" href="#about" onClick={(e) => go(e, 'about')}><ArrowDown size={16} /> Scroll</a>
    </section>
  )
}
