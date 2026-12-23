import { useState } from 'react'
import { asset, creatives, myDesigns } from '../data/content'
import { Heading, Reveal } from '../components/ui'
import Lightbox from '../components/Lightbox'
export default function Creative() {
  const [open, setOpen] = useState(null)
  const Tile = ({ c, tag }) => (
    <button className="art" onClick={() => setOpen({ src: asset(c.img), title: c.title })}>
      <span className="frame"><img src={asset(c.img)} alt={c.title} loading="lazy" /></span>
      {tag && <span className="tag">{tag}</span>}
      <strong>{c.title}</strong><small>{c.type}</small>
    </button>
  )
  return (
    <section id="creative" className="section">
      <Heading n="03" label="Creative design" note="Concept creatives made with AI assistance to promote my own projects. They are design studies, not client work. Select one to view it full size.">
        Creativity Has <em>No Limits.</em>
      </Heading>
      <div className="gallery">{creatives.map((c, i) => <Reveal key={c.img} delay={i * 0.08}><Tile c={c} tag="Concept" /></Reveal>)}</div>
      <h3 className="sub">Photopea studio</h3>
      {myDesigns.length
        ? <div className="gallery">{myDesigns.map((c) => <Tile key={c.img} c={c} />)}</div>
        : <p className="soon">Placeholder: my own Photopea designs and image edits will be added here.</p>}
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
