import { asset, myVideos } from '../data/content'
import { Heading, Reveal } from '../components/ui'
export default function Motion() {
  return (
    <section id="motion" className="section">
      <Heading n="05" label="Video and motion">Bringing Ideas <em>to Motion.</em></Heading>
      <Reveal className="reel">
        <video controls muted playsInline loop preload="none" poster={asset('videos/poster.webp')}>
          <source src={asset('videos/showreel.mp4')} type="video/mp4" />
        </video>
        <p><strong>Project showreel</strong> <span className="tag">AI-assisted concept</span></p>
      </Reveal>
      {myVideos.map((v) => <Reveal key={v.src} className="reel"><video controls preload="metadata" src={asset(v.src)} /><p>{v.title}</p></Reveal>)}
    </section>
  )
}
