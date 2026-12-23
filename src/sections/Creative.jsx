import { useState } from 'react'
import { asset, creatives, myDesigns } from '../data/content'
import { Heading, Reveal } from '../components/ui'
import Carousel from '../components/Carousel'
import Lightbox from '../components/Lightbox'
export default function Creative() {
  const [open, setOpen] = useState(null)
  return (
    <section id="creative" className="section">
      <Heading n="03" label="Creative design" note="Concept designs for my own projects, made with AI assistance. Tap one to view it.">
        Creativity Has <em>No Limits.</em>
      </Heading>
      <Reveal>
        <Carousel label="Creative designs" className="designs">
          {[...myDesigns, ...creatives].map((c) => (
            <button key={c.img} className="art" onClick={() => setOpen({ src: asset(c.img), title: c.title })}>
              <span className="frame"><img src={asset(c.img)} alt={c.title} loading="lazy" /></span>
              <strong>{c.title}</strong><small>{c.type}</small>
            </button>
          ))}
        </Carousel>
      </Reveal>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
