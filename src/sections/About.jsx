import { asset } from '../data/content'
import { Heading, Reveal, tilt, untilt } from '../components/ui'
export default function About() {
  return (
    <section id="about" className="section">
      <Heading n="01" label="About me">Beyond Code. <em>Into Creativity.</em></Heading>
      <div className="about">
        <Reveal x={-60} y={0}>
          <figure className="about-photo tilt" onPointerMove={tilt} onPointerLeave={untilt}>
            <img src={asset('images/affan.webp')} alt="Portrait of Md Affan Anwar" loading="lazy" width="1022" height="823" />
          </figure>
        </Reveal>
        <Reveal className="prose" each>
          <p className="big">I am Md Affan Anwar, a Creative Developer Trainee who enjoys turning ideas into websites, banners and designs.</p>
          <p>I learn by building real things and keep improving with every project.</p>
          <ol className="steps"><li>Understand</li><li>Design</li><li>Build</li><li>Test</li></ol>
        </Reveal>
      </div>
      <Reveal className="work-grid" each>
        <div className="work"><p className="eyebrow">Now</p><h3>Creative Developer Trainee</h3><p>Photopea, HTML5 banners and this portfolio.</p></div>
        <div className="work"><p className="eyebrow">Internship · 2025 – 2026</p><h3>Middlebox Solutions</h3><p>Built TripNest, a travel booking platform.</p></div>
        <div className="work"><p className="eyebrow">Education · 2021 – 2025</p><h3>B.E. Computer Science</h3><p>Khaja Banda Nawaz University.</p></div>
      </Reveal>
    </section>
  )
}
