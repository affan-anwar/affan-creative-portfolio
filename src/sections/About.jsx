import { asset } from '../data/content'
import { Heading, Reveal, tilt, untilt } from '../components/ui'
export default function About() {
  return (
    <section id="about" className="section">
      <Heading n="01" label="About me">Beyond Code. <em>Into Creativity.</em></Heading>
      <div className="about">
        <Reveal>
          <figure className="about-photo tilt" onPointerMove={tilt} onPointerLeave={untilt}>
            <img src={asset('images/affan.webp')} alt="Portrait of Md Affan Anwar" loading="lazy" width="1022" height="823" />
          </figure>
        </Reveal>
        <Reveal delay={0.1} className="prose">
          <p className="big">I am Md Affan Anwar, a Software Developer passionate about combining technology, creativity and design to build meaningful digital experiences.</p>
          <p>My interests include front-end development, interactive interfaces, creative design, digital advertising and modern web technologies.</p>
          <p>I enjoy exploring new tools, learning through practical projects and continuously improving my ability to turn ideas into functional and visually engaging experiences.</p>
          <h3>How I approach a problem</h3>
          <ol className="steps"><li>Understand the need</li><li>Sketch the layout</li><li>Build in small parts</li><li>Test and refine</li></ol>
        </Reveal>
      </div>
      <div className="work-grid">
        <Reveal className="work">
          <p className="eyebrow">Now</p>
          <h3>Creative Developer Trainee</h3>
          <p>Practising Photopea, exploring Bonzai Reach Media, building HTML5 banner sets and this portfolio.</p>
        </Reveal>
        <Reveal delay={0.1} className="work">
          <p className="eyebrow">Internship · June 2025 – June 2026</p>
          <h3>Software Development Intern, Middlebox Solutions Pvt Ltd</h3>
          <p>Worked on TripNest: a responsive React interface, booking flows, live tracking with maps, and a Python REST API with role-based access.</p>
        </Reveal>
        <Reveal delay={0.2} className="work">
          <p className="eyebrow">Education · 2021 – 2025</p>
          <h3>B.E. Computer Science and Engineering</h3>
          <p>Khaja Banda Nawaz University, Kalaburagi.</p>
        </Reveal>
      </div>
    </section>
  )
}
