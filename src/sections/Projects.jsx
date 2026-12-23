import { useState } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { asset, projects } from '../data/content'
import { Heading, Reveal } from '../components/ui'
import Carousel from '../components/Carousel'
import Lightbox from '../components/Lightbox'

export default function Projects() {
  const [open, setOpen] = useState(null)
  return (
    <section id="projects" className="section alt">
      <Heading n="06" label="Projects">Selected <em>Work.</em></Heading>
      <Reveal>
        <Carousel label="Projects" className="work-slider">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div>
                <button className="shot" onClick={() => setOpen({ src: asset(p.shots[0]), title: p.name })} aria-label={`Enlarge ${p.name} screenshot`}>
                  <img src={asset(p.shots[0])} alt={`${p.name} screenshot`} loading="lazy" width="1280" height="800" />
                </button>
                {p.note && <small className="muted">{p.note}</small>}
              </div>
              <div className="info">
                <p className="eyebrow">{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.about}</p>
                <dl><dt>Problem</dt><dd>{p.problem}</dd><dt>Solution</dt><dd>{p.solution}</dd></dl>
                <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="actions">
                  <a className="btn solid" href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={17} /></a>
                  {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer"><Code2 size={17} /> Source</a>}
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </Reveal>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </section>
  )
}
