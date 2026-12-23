import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function World({ still, count }) {
  const g = useRef(), rings = useRef()
  const points = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) a.set([(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 8 - 2], i * 3)
    return a
  }, [count])
  useFrame(({ camera, pointer }, dt) => {
    if (still) return
    g.current.rotation.y += dt * 0.025
    rings.current.rotation.z += dt * 0.08
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.6, 2.5, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.35 - window.scrollY * 0.0015, 2.5, dt)
    camera.lookAt(0, 0, 0)
  })
  const wide = window.innerWidth > 860
  return (
    <>
      <points ref={g}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
        <pointsMaterial size={0.028} color="#9fe8c9" transparent opacity={0.55} />
      </points>
      <group position={wide ? [2.7, 0, -1] : [0, -1.4, -2]}>
        <group ref={rings}>
          {[2.3, 2.9, 3.5].map((r, i) => (
            <mesh key={r} rotation={[0.9 + i * 0.25, i * 0.35, 0]}>
              <torusGeometry args={[r, 0.008, 8, 160]} />
              <meshBasicMaterial color="#4fd6a0" transparent opacity={0.45 - i * 0.1} />
            </mesh>
          ))}
        </group>
      </group>
    </>
  )
}

export default function Scene() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas className="scene" camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.5]} frameloop={still ? 'demand' : 'always'}
      eventSource={document.getElementById('root')} eventPrefix="client" aria-hidden="true">
      <World still={still} count={window.innerWidth < 700 ? 250 : 800} />
    </Canvas>
  )
}
