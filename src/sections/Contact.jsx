import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { nav, profile } from '../data/content'
import { Heading, Reveal, go } from '../components/ui'
export default function Contact() {
  const rows = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['Phone', profile.phone, `tel:${profile.tel}`],
    ['Location', 'Bengaluru | Hyderabad, India'],
    ['LinkedIn', 'linkedin.com/in/mdaffananwar', profile.linkedin],
    ['GitHub', 'github.com/affan-anwar', profile.github],
  ]
  return (
    <>
      <section id="contact" className="section contact">
        <Heading n="08" label="Contact">Have an Idea? Let's Create Something <em>Extraordinary.</em></Heading>
        <Reveal className="contact-list">
          {rows.map(([k, v, href]) => href
            ? <a key={k} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><small>{k}</small><span>{v}</span><ArrowUpRight /></a>
            : <div key={k}><small>{k}</small><span>{v}</span></div>
          )}
        </Reveal>
        <div className="actions">
          <a className="btn solid" href={`mailto:${profile.email}`}><Mail size={18} /> Email me</a>
          <a className="btn" href={`tel:${profile.tel}`}><Phone size={18} /> Call me</a>
        </div>
      </section>
      <footer>
        <div><p className="foot-name">MD AFFAN ANWAR</p><p>Creative Developer Trainee | Software Developer | Frontend Developer | Full Stack Developer | Data Engineer | Data Analytics</p><p className="muted">"Building meaningful digital experiences through creativity and technology."</p></div>
        <nav aria-label="Footer">{nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={(e) => go(e, id)}>{l}</a>)}</nav>
        <p className="muted">© {new Date().getFullYear()} Md Affan Anwar · <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
      </footer>
    </>
  )
}
