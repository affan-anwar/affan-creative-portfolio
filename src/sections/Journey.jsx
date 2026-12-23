import { motion } from 'framer-motion'
import { journey } from '../data/content'
import { Heading, Reveal } from '../components/ui'
export default function Journey() {
  return (
    <section id="journey" className="section">
      <Heading n="07" label="My creative journey">Always Learning. <em>Always Creating.</em></Heading>
      <div className="timeline">
        <motion.span className="rail" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.8 }} />
        {journey.map(([t, d]) => <Reveal key={t} className="stop"><h3>{t}</h3><p>{d}</p></Reveal>)}
      </div>
    </section>
  )
}
