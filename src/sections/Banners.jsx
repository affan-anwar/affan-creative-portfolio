import { useEffect, useRef, useState } from 'react'
import { RotateCcw, ExternalLink } from 'lucide-react'
import { asset, campaigns, sizes } from '../data/content'
import { Heading, Reveal } from '../components/ui'

function Campaign({ folder, brand, about }) {
  const box = useRef()
  const [size, setSize] = useState(0)
  const [width, setWidth] = useState(300)
  const [run, setRun] = useState(0)
  const [w, h] = sizes[size]
  const scale = Math.min(1, width / w)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  // Restart the animation when the banner scrolls into view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun((r) => r + 1), { threshold: 0.2 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  const src = asset(`banners/${folder}/${w}x${h}/index.html`)
  return (
    <article className="banner">
      <h3>{brand}</h3>
      <p className="muted">{about}</p>
      <div className="sizes" role="group" aria-label={`${brand} banner size`}>
        {sizes.map(([a, b], i) => <button key={a + 'x' + b} aria-pressed={i === size} onClick={() => setSize(i)}>{a}×{b}</button>)}
      </div>
      <div ref={box} className="banner-box">
        <div style={{ height: h * scale }}>
          <iframe key={`${size}-${run}`} src={src} title={`${brand} ${w} by ${h} banner`} width={w} height={h} scrolling="no" style={{ transform: `translateX(-50%) scale(${scale})` }} />
        </div>
      </div>
      <div className="links">
        <button onClick={() => setRun(run + 1)}><RotateCcw size={15} /> Replay</button>
        <a href={src} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Open banner</a>
      </div>
    </article>
  )
}

const Flow = ({ title, steps }) => (
  <Reveal className="flow"><p className="eyebrow">{title}</p><ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol></Reveal>
)

export default function Banners() {
  return (
    <section id="banners" className="section alt">
      <Heading n="04" label="HTML5 banners and advertising" note="Two animated banner sets, each in five standard ad sizes, built with HTML, CSS, JavaScript and GSAP timelines. Pick a size to play it.">
        Design. Animate. <em>Engage.</em>
      </Heading>
      <div className="banner-grid">{campaigns.map((c) => <Campaign key={c.folder} {...c} />)}</div>
      <Flow title="Creative process" steps={['Concept', 'Design', 'Animation', 'Development', 'Preview']} />
      <Flow title="Bonzai Reach Media · currently learning" steps={['Create', 'Design', 'Publish', 'Track', 'Analyse']} />
    </section>
  )
}
