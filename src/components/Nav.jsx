import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'
import { nav } from '../data/content'
import { go } from './ui'
export default function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  return (
    <header className="nav">
      <motion.span className="progress" style={{ scaleX: scrollYProgress }} />
      <a href="#top" className="logo" onClick={(e) => go(e, 'top')}>Affan<i>.</i></a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''} aria-label="Main">
        {nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={(e) => { go(e, id); setOpen(false) }}>{l}</a>)}
      </nav>
    </header>
  )
}
