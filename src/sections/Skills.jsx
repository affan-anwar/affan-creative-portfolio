import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { skills } from '../data/content'
import { Heading, Reveal, calm } from '../components/ui'

export default function Skills() {
  const row = useRef(), tween = useRef()
  useLayoutEffect(() => {
    if (calm()) return
    // The list is rendered twice, so moving by half of the row loops without a jump.
    tween.current = gsap.to(row.current, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
    return () => { tween.current.kill(); gsap.set(row.current, { clearProps: 'transform' }) }
  }, [])
  const speed = (v) => tween.current && gsap.to(tween.current, { timeScale: v, duration: 0.4 })
  return (
    <section id="skills" className="section alt">
      <Heading n="02" label="My tech stack">Technical <em>Skills.</em></Heading>
      <Reveal>
        <div className="skill-scroll" onPointerEnter={(e) => e.pointerType === 'mouse' && speed(0)} onPointerLeave={() => speed(1)}>
          <div className="skill-row" ref={row}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {skills.map(([short, name]) => <li key={name}><b>{short}</b><span>{name}</span></li>)}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
