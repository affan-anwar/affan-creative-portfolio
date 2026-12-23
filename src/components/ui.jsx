import { motion } from 'framer-motion'

export function go(e, id) {
  e.preventDefault()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
}

export function Reveal({ children, delay = 0, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</M>
  )
}

export function Heading({ n, label, children, note }) {
  return (
    <Reveal className="heading">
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
