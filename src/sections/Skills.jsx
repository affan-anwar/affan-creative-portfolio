import { skills } from '../data/content'
import { Heading, Reveal, tilt, untilt } from '../components/ui'
export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <Heading n="02" label="Technical skills">My Technical <em>Arsenal.</em></Heading>
      <div className="marquee" aria-hidden="true"><div>{[0, 1].map((k) => <span key={k}>HTML5 — CSS3 — JavaScript — React — Django — Figma — Photopea — </span>)}</div></div>
      <div className="skill-grid">
        {skills.map(([title, list], i) => (
          <Reveal key={title} delay={(i % 3) * 0.08}>
            <div className="skill tilt" onPointerMove={tilt} onPointerLeave={untilt}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
