import { asset, myVideos } from '../data/content'
import { Heading, Reveal } from '../components/ui'
export default function Motion() {
  return (
    <section id="motion" className="section">
      <Heading n="05" label="Video editing and motion graphics">Bringing Ideas <em>to Motion.</em></Heading>
      <Reveal className="reel">
        <video controls muted playsInline loop preload="none" poster={asset('videos/poster.webp')}>
          <source src={asset('videos/showreel.mp4')} type="video/mp4" />
        </video>
        <p><strong>Project showreel</strong> · 14 seconds <span className="tag">AI-assisted concept</span></p>
        <p className="muted">A code-driven motion piece using screenshots of my projects: title animation, wipe transitions and 3D perspective moves.</p>
      </Reveal>
      <h3 className="sub">My edits</h3>
      {myVideos.length
        ? <div className="gallery">{myVideos.map((v) => <figure key={v.src}><video controls preload="metadata" src={asset(v.src)} /><figcaption>{v.title}</figcaption></figure>)}</div>
        : <p className="soon">Placeholder: my own edited videos will be added here.</p>}
    </section>
  )
}
