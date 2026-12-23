import { useEffect, useRef } from 'react'
import { calm } from './ui'

// Moving background: soft green glows, drifting linked particles and a few light streaks.
export default function Backdrop() {
  const ref = useRef()
  useEffect(() => {
    const canvas = ref.current, x = canvas.getContext('2d')
    let W, H, dots, frame
    const mouse = { x: -999, y: -999 }
    const rnd = (a, b) => a + Math.random() * (b - a)
    const streaks = Array.from({ length: 4 }, (_, i) => ({ delay: i * 2.3, y: Math.random() }))
    function size() {
      const ratio = Math.min(window.devicePixelRatio, 1.5)
      W = window.innerWidth; H = window.innerHeight
      canvas.width = W * ratio; canvas.height = H * ratio
      x.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots = Array.from({ length: Math.min(90, Math.round(W * H / 14000)) }, () => ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-.45, .45), vy: rnd(-.45, .45) }))
      if (calm()) draw(0)
    }
    function draw(ms) {
      const t = ms / 1000
      x.clearRect(0, 0, W, H)
      for (let i = 0; i < 3; i++) {
        const gx = W * (.5 + .42 * Math.sin(t * .17 + i * 2.1)), gy = H * (.5 + .38 * Math.cos(t * .13 + i * 1.7)), r = Math.max(W, H) * .38
        const g = x.createRadialGradient(gx, gy, 0, gx, gy, r)
        g.addColorStop(0, i === 1 ? 'rgba(40,150,170,.16)' : 'rgba(79,214,160,.15)'); g.addColorStop(1, 'rgba(0,0,0,0)')
        x.fillStyle = g; x.fillRect(0, 0, W, H)
      }
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + W) % W; d.y = (d.y + d.vy + H) % H
        const dm = Math.hypot(d.x - mouse.x, d.y - mouse.y)
        if (dm < 120 && dm > 0) { d.x += (d.x - mouse.x) / dm * 2; d.y += (d.y - mouse.y) / dm * 2 }
        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j], dist = Math.hypot(d.x - o.x, d.y - o.y)
          if (dist < 140) { x.strokeStyle = `rgba(79,214,160,${.28 * (1 - dist / 140)})`; x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(o.x, o.y); x.stroke() }
        }
        x.fillStyle = 'rgba(79,214,160,.7)'; x.beginPath(); x.arc(d.x, d.y, 1.8, 0, 7); x.fill()
      })
      streaks.forEach((s) => {
        const k = ((t + s.delay) % 9) / 1.8
        if (k > 1) { if (k > 4) s.y = Math.random(); return }
        const sx = -200 + k * (W + 400), sy = s.y * H + k * 140
        const g = x.createLinearGradient(sx - 180, sy - 25, sx, sy)
        g.addColorStop(0, 'rgba(79,214,160,0)'); g.addColorStop(1, 'rgba(190,255,225,.55)')
        x.strokeStyle = g; x.beginPath(); x.moveTo(sx - 180, sy - 25); x.lineTo(sx, sy); x.stroke()
      })
    }
    const loop = (ms) => { draw(ms); frame = requestAnimationFrame(loop) }
    const move = (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY } }
    size()
    if (!calm()) frame = requestAnimationFrame(loop)
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', size); window.removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="backdrop" aria-hidden="true" />
}
