import { useState } from 'react'
import { Mail, Phone, MapPin, Send, ArrowUpRight, Link2, Code2 } from 'lucide-react'
import { profile, mailHref, mailProps } from '../data/content'
import { Heading, Reveal } from '../components/ui'

function Form() {
  const [status, setStatus] = useState('idle')
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(profile.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return (
    <form className="form" onSubmit={send} action={profile.formspree} method="POST">
      <div className="two">
        <label>Your name<input name="name" required autoComplete="name" placeholder="Enter your name" /></label>
        <label>Your email<input name="email" type="email" required autoComplete="email" placeholder="Enter your email" /></label>
      </div>
      <label>Subject<input name="_subject" required placeholder="Enter subject" /></label>
      <label>Message<textarea name="message" rows="5" required placeholder="Write your message" /></label>
      <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="trap" aria-hidden="true" />
      <button className="btn solid" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} /></button>
      <p role="status" className={`status ${status}`}>
        {status === 'sent' && 'Thank you. Your message has been sent.'}
        {status === 'error' && <>Message not sent. Please <a href={mailHref} {...mailProps}>email me directly</a>.</>}
      </p>
    </form>
  )
}

export default function Contact() {
  const cards = [
    [Mail, 'Email', profile.email, mailHref, mailProps],
    [Phone, 'Phone', profile.phone, `tel:${profile.tel}`, {}],
    [Link2, 'LinkedIn', 'mdaffananwar', profile.linkedin, { target: '_blank', rel: 'noreferrer' }],
    [Code2, 'GitHub', 'affan-anwar', profile.github, { target: '_blank', rel: 'noreferrer' }],
  ]
  return (
    <>
      <section id="contact" className="section contact">
        <Heading n="07" label="Contact">Let's Create Something <em>Together.</em></Heading>
        <div className="contact-grid">
          <Reveal className="cards" each x={-50} y={0}>
            {cards.map(([Icon, label, value, href, props]) => (
              <a key={label} className="card" href={href} {...props}>
                <span className="icon"><Icon size={20} /></span>
                <span><small>{label}</small>{value}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
            <div className="card">
              <span className="icon"><MapPin size={20} /></span>
              <span><small>Location</small>Bengaluru | Hyderabad, India</span>
            </div>
          </Reveal>
          <Reveal x={50} y={0}><Form /></Reveal>
        </div>
      </section>
      <footer>
        <Reveal className="foot" each>
          <p className="foot-name">MD AFFAN ANWAR</p>
          <p>Creative Developer Trainee</p>
          <nav aria-label="Social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={mailHref} {...mailProps}>Email</a>
          </nav>
          <p className="muted">© {new Date().getFullYear()} Md Affan Anwar</p>
        </Reveal>
      </footer>
    </>
  )
}
