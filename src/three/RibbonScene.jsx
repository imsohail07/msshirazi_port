/* ============================================================
   RibbonScene.jsx – DNA Double Helix with Tech Icons
   Two intertwining glowing strands + tech rung connections
   + floating tech label sprites along the helix
   ============================================================ */
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ─── Color palettes for the two strands ─── */
const CYAN_SPECTRUM = [
  '#00f5ff', '#00e5ff', '#00d4ff', '#00c8ff',
  '#00b8ff', '#0099ff', '#0077ff', '#0055ff',
]
const VIOLET_SPECTRUM = [
  '#ff00cc', '#cc00ff', '#9900ff', '#7700ee',
  '#aa00ff', '#cc44ff', '#ff44dd', '#ff00aa',
]

function lerpColor(a, b, t) {
  const ca = new THREE.Color(a)
  const cb = new THREE.Color(b)
  return ca.lerp(cb, t)
}

function getStrandColor(palette, t) {
  const len = palette.length
  const i = Math.floor(((t % 1 + 1) % 1) * len)
  const f = (((t % 1 + 1) % 1) * len) % 1
  const ca = new THREE.Color(palette[i])
  const cb = new THREE.Color(palette[(i + 1) % len])
  return ca.lerp(cb, f)
}

/* ─── Tech labels that appear as "rungs" on the DNA ─── */
const TECH_LABELS = [
  { text: '</>',    color: '#61dafb' },  // React / HTML
  { text: 'AI',     color: '#ff9500' },  // AI
  { text: 'ML',     color: '#f7931e' },  // Machine Learning
  { text: '{  }',   color: '#f0db4f' },  // JavaScript
  { text: 'PY',     color: '#3776ab' },  // Python
  { text: 'SQL',    color: '#4479a1' },  // Database
  { text: 'NN',     color: '#ff6f00' },  // Neural Network
  { text: 'API',    color: '#47a248' },  // API / MongoDB
  { text: '01',     color: '#00ff88' },  // Binary
  { text: 'TF',     color: '#ff6f00' },  // TensorFlow
  { text: 'DS',     color: '#00d4ff' },  // Data Science
  { text: '>_',     color: '#ffffff' },  // Terminal
]

/* ─── Create canvas-texture sprite for a tech label ─── */
function makeTextTexture(text, color) {
  const s = 128
  const canvas = document.createElement('canvas')
  canvas.width = s; canvas.height = s
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, s, s)
  // background
  ctx.fillStyle = 'rgba(0,0,0,0)'
  ctx.fillRect(0, 0, s, s)
  // text
  ctx.font = 'bold 36px monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = color
  ctx.shadowColor = color
  ctx.shadowBlur = 18
  ctx.fillText(text, s / 2, s / 2)
  const tex = new THREE.CanvasTexture(canvas)
  return tex
}

/* ─── DNA Strand (one helix) ─── */
function HelixStrand({ phaseOffset, palette, children }) {
  const groupRef = useRef()
  const SEGS = 200
  const TURNS = 2.5
  const HEIGHT = 13
  const RX = 1.4
  const RZ = 1.4
  const WIDTH = 0.3

  const { lineSeg } = useMemo(() => {
    const linePos = []
    const lineCol = []

    for (let i = 0; i <= SEGS; i++) {
      const t = i / SEGS
      const angle = t * Math.PI * 2 * TURNS + phaseOffset
      const y = (t - 0.5) * HEIGHT
      const x = Math.cos(angle) * RX
      const z = Math.sin(angle) * RZ

      const tangentX = -Math.sin(angle) * RX
      const tangentZ = Math.cos(angle) * RZ
      const len = Math.sqrt(tangentX * tangentX + tangentZ * tangentZ) || 1
      const nx = tangentZ / len
      const nz = -tangentX / len

      const col = getStrandColor(palette, t)

      linePos.push(x + nx * WIDTH, y, z + nz * WIDTH)
      linePos.push(x - nx * WIDTH, y, z - nz * WIDTH)
      lineCol.push(col.r, col.g, col.b, col.r, col.g, col.b)
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(lineCol, 3))
    return { lineSeg: geo }
  }, [phaseOffset, palette])

  return (
    <>
      <lineSegments geometry={lineSeg}>
        <lineBasicMaterial
          vertexColors transparent opacity={0.95}
          blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </lineSegments>
      {/* Soft glow halo */}
      <lineSegments geometry={lineSeg}>
        <lineBasicMaterial
          vertexColors transparent opacity={0.18}
          blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </lineSegments>
    </>
  )
}

/* ─── DNA Rung with tech label ─── */
function Rung({ t, phaseA, phaseB, label, color }) {
  const spriteRef = useRef()
  const TURNS = 2.5
  const HEIGHT = 13
  const RX = 1.4
  const RZ = 1.4

  const { rungGeo, nodePositions } = useMemo(() => {
    const angleA = t * Math.PI * 2 * TURNS + phaseA
    const angleB = t * Math.PI * 2 * TURNS + phaseB
    const y = (t - 0.5) * HEIGHT

    const xA = Math.cos(angleA) * RX
    const zA = Math.sin(angleA) * RZ
    const xB = Math.cos(angleB) * RX
    const zB = Math.sin(angleB) * RZ

    const pos = new Float32Array([xA, y, zA, xB, y, zB])
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))

    return {
      rungGeo: geo,
      nodePositions: {
        A: [xA, y, zA],
        B: [xB, y, zB],
        mid: [(xA + xB) / 2, y, (zA + zB) / 2],
      },
    }
  }, [t, phaseA, phaseB])

  const texture = useMemo(() => makeTextTexture(label, color), [label, color])

  return (
    <group>
      {/* Rung line */}
      <lineSegments geometry={rungGeo}>
        <lineBasicMaterial
          color={color}
          transparent opacity={0.35}
          blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </lineSegments>

      {/* Rung glow halo */}
      <lineSegments geometry={rungGeo}>
        <lineBasicMaterial
          color={color}
          transparent opacity={0.12}
          blending={THREE.AdditiveBlending} depthWrite={false}
        />
      </lineSegments>

      {/* Node spheres at each end */}
      <mesh position={nodePositions.A}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.9}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={nodePositions.B}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshBasicMaterial color="#cc44ff" transparent opacity={0.9}
          blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Tech label sprite at midpoint */}
      <sprite
        ref={spriteRef}
        position={nodePositions.mid}
        scale={[0.6, 0.6, 1]}
      >
        <spriteMaterial
          map={texture}
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </sprite>
    </group>
  )
}

/* ─── Main DNA Assembly ─── */
function DNA() {
  const dnaRef = useRef()
  const RUNG_COUNT = TECH_LABELS.length
  const PHASE_A = 0
  const PHASE_B = Math.PI  // opposite strand

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (dnaRef.current) {
      dnaRef.current.rotation.y = time * 0.14
      dnaRef.current.position.y = Math.sin(time * 0.2) * 0.2
    }
  })

  return (
    <group ref={dnaRef}>
      {/* Strand A – cyan */}
      <HelixStrand phaseOffset={PHASE_A} palette={CYAN_SPECTRUM} />

      {/* Strand B – violet */}
      <HelixStrand phaseOffset={PHASE_B} palette={VIOLET_SPECTRUM} />

      {/* Rungs with tech labels */}
      {TECH_LABELS.map((item, i) => {
        const t = (i + 0.5) / RUNG_COUNT
        return (
          <Rung
            key={item.text}
            t={t}
            phaseA={PHASE_A}
            phaseB={PHASE_B}
            label={item.text}
            color={item.color}
          />
        )
      })}
    </group>
  )
}

/* ─── Floating particle field ─── */
function Particles() {
  const ref = useRef()
  const { positions, colors } = useMemo(() => {
    const count = 100
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [...CYAN_SPECTRUM, ...VIOLET_SPECTRUM]
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 7
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4
      const c = new THREE.Color(palette[Math.floor(Math.random() * palette.length)])
      col[i * 3] = c.r * 0.5; col[i * 3 + 1] = c.g * 0.5; col[i * 3 + 2] = c.b * 0.5
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={100} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={100} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors size={0.05} transparent opacity={0.7}
        sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false}
      />
    </points>
  )
}

/* ─── Export ─── */
export default function RibbonScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 54 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Particles />
      <DNA />
    </Canvas>
  )
}
