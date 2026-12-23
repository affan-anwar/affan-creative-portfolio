import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { asset, projects } from '../data/content'
import { Heading, Reveal, tilt, untilt } from '../components/ui'
import Lightbox from '../components/Lightbox'

function Project({ p, i, zoom }) {
  const [shot, setShot] = useState(0)
  return (
    <article className="project">
      <div className="visual">
        <button className="shot tilt" onPointerMove={tilt} onPointerLeave={untilt} onClick={() => zoom({ src: asset(p.shots[shot]), title: p.name })} aria-label={`Enlarge ${p.name} screenshot`}>
          <motion.img key={shot} src={asset(p.shots[shot])} alt={`${p.name} screenshot`} loading="lazy" width="1280" height="800"
            initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} />
        </button>
        {p.shots.length > 1 && <div className="dots">{p.shots.map((s, k) => <button key={s} className={k === shot ? 'on' : ''} onClick={() => setShot(k)} aria-label={`Screenshot ${k + 1}`} />)}</div>}
        {p.note && <small className="muted">{p.note}</small>}
      </div>
      <Reveal className="info">
        <p className="eyebrow">0{i + 1} · {p.kind}</p>
        <h3>{p.name}</h3>
        <p>{p.about}</p>
        <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <dl><dt>Problem</dt><dd>{p.problem}</dd><dt>Solution</dt><dd>{p.solution}</dd></dl>
        <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="actions">
          <a className="btn solid" href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
          {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer"><Code2 size={17} /> Source</a>}
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(null)
  return (
    <section id="projects" className="section alt">
      <Heading n="06" label="Projects">Selected Digital <em>Experiences.</em></Heading>
      {projects.map((p, i) => <Project key={p.name} p={p} i={i} zoom={setOpen} />)}
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
