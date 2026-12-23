import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function go(e, id) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
}

// GSAP scroll animation: the element (or each of its children) rises in when it scrolls into view.
export function Reveal({ children, className, delay = 0, each = false, x = 0, y = 46 }) {
  const ref = useRef()
  useLayoutEffect(() => {
    if (calm()) return
    const ctx = gsap.context(() => {
      gsap.from(each ? ref.current.children : ref.current, {
        autoAlpha: 0, x, y, delay, duration: 0.9, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      })
    })
    return () => ctx.revert()
  }, [delay, each, x, y])
  return <div ref={ref} className={className}>{children}</div>
}

export function Heading({ n, label, children, note }) {
  return (
    <Reveal className="heading" each>
      <p className="eyebrow">{n} / {label}</p>
      <h2>{children}</h2>
      {note && <p className="lead">{note}</p>}
    </Reveal>
  )
}

export function tilt(e) {
  if (e.pointerType === 'touch') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`)
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`)
}
export function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}
