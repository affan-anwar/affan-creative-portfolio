import { Children, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { calm } from './ui'

export default function Carousel({ children, label, className = '' }) {
  const track = useRef()
  const [index, setIndex] = useState(0)
  const [pages, setPages] = useState(1)
  const count = Children.count(children)
  const step = () => {
    const t = track.current
    return t.children[0].offsetWidth + parseFloat(getComputedStyle(t).columnGap || 0)
  }
  useEffect(() => {
    const ro = new ResizeObserver(() => setPages(Math.max(1, count - Math.round(track.current.clientWidth / step()) + 1)))
    ro.observe(track.current)
    return () => ro.disconnect()
  }, [count])
  const to = (i) => track.current.scrollTo({ left: ((i + pages) % pages) * step(), behavior: calm() ? 'auto' : 'smooth' })
  // Moves on by itself; waits while the visitor is using it or it is off screen.
  const paused = useRef(false)
  useEffect(() => {
    if (calm() || pages < 2) return
    const id = setInterval(() => {
      const r = track.current.getBoundingClientRect()
      if (paused.current || document.hidden || document.querySelector('dialog[open]') || r.bottom < 0 || r.top > window.innerHeight) return
      to((Math.round(track.current.scrollLeft / step()) + 1) % pages)
    }, 3500)
    return () => clearInterval(id)
  }, [pages])
  const hold = (v) => () => { paused.current = v }
  return (
    <div className={`carousel ${className}`} role="group" aria-roledescription="carousel" aria-label={label}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') paused.current = true }} onPointerLeave={hold(false)}
      onTouchStart={hold(true)} onTouchEnd={hold(false)} onTouchCancel={hold(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) paused.current = true }} onBlur={hold(false)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') to(index + 1); if (e.key === 'ArrowLeft') to(index - 1) }}>
      <div className="track" ref={track} onScroll={() => setIndex(Math.round(track.current.scrollLeft / step()))}>
        {Children.map(children, (c) => <div className="slide">{c}</div>)}
      </div>
      {pages > 1 && (
        <div className="controls">
          <button className="arrow" onClick={() => to(index - 1)} aria-label="Previous slide"><ChevronLeft /></button>
          <div className="pips">{Array.from({ length: pages }, (_, i) => <button key={i} className={i === index ? 'on' : ''} onClick={() => to(i)} aria-label={`Go to slide ${i + 1}`} />)}</div>
          <button className="arrow" onClick={() => to(index + 1)} aria-label="Next slide"><ChevronRight /></button>
        </div>
      )}
    </div>
  )
}
