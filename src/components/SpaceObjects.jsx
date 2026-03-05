import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ─── Planet ──────────────────────────────────────────────────────────────────
export function Planet() {
  const groupRef = useRef()
  const ringRef  = useRef()
  const ringRef2 = useRef()
  const glowRef  = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current)  groupRef.current.rotation.y  =  t * 0.04
    if (ringRef.current)   ringRef.current.rotation.z   =  t * 0.015
    if (ringRef2.current)  ringRef2.current.rotation.z  = -t * 0.009
    if (glowRef.current)   glowRef.current.material.opacity = 0.18 + 0.04 * Math.sin(t * 0.6)
  })

  return (
    <group position={[85, -25, -175]} rotation={[0.42, 0, 0.18]}>
      {/* Warm point light emanating from planet */}
      <pointLight color="#3a6aff" intensity={0.9} distance={130} />

      {/* Core sphere */}
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[22, 64, 64]} />
          <meshStandardMaterial
            color="#0a1a40"
            emissive="#1a3a7a"
            emissiveIntensity={0.35}
            roughness={0.85}
            metalness={0.2}
          />
        </mesh>

        {/* Surface detail — second darker sphere slightly offset */}
        <mesh>
          <sphereGeometry args={[22.3, 32, 32]} />
          <meshStandardMaterial
            color="#0d2050"
            transparent
            opacity={0.25}
            roughness={1}
            metalness={0}
          />
        </mesh>
      </group>

      {/* Atmosphere glow — BackSide large sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[27, 32, 32]} />
        <meshBasicMaterial
          color="#4a7fff"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer atmosphere haze */}
      <mesh>
        <sphereGeometry args={[32, 32, 32]} />
        <meshBasicMaterial
          color="#1a3aaa"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Ring system — wide */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <ringGeometry args={[30, 48, 128]} />
        <meshBasicMaterial
          color="#4a7fff"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Ring system — inner bright band */}
      <mesh ref={ringRef2} rotation={[Math.PI / 2.2, 0, 0]}>
        <ringGeometry args={[29, 30.5, 64]} />
        <meshBasicMaterial
          color="#7aa2ff"
          transparent
          opacity={0.28}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

// ─── SpaceShape (individual floating wireframe shape) ─────────────────────────
function SpaceShape({ position, geometry, color, speed, bobAmp, phase }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.rotation.x = t * speed * 0.7
      ref.current.rotation.y = t * speed
      ref.current.rotation.z = t * speed * 0.4
      ref.current.position.y = position[1] + Math.sin(t * 0.4 + phase) * bobAmp
    }
  })

  return (
    <mesh ref={ref} position={position}>
      {geometry}
      <meshBasicMaterial
        color={color}
        wireframe
        transparent
        opacity={0.22}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

const SHAPES = [
  { position: [-55, 18, -28],  geometry: <icosahedronGeometry args={[4, 1]} />,   color: '#7aa2ff', speed: 0.38, bobAmp: 1.2, phase: 0    },
  { position: [62, -22, -80],  geometry: <octahedronGeometry args={[5, 0]} />,    color: '#a27aff', speed: 0.28, bobAmp: 1.8, phase: 1.1  },
  { position: [-70, 10, -120], geometry: <icosahedronGeometry args={[3, 0]} />,   color: '#7affaa', speed: 0.45, bobAmp: 0.9, phase: 2.3  },
  { position: [50, 30, -145],  geometry: <torusGeometry args={[5, 1.2, 12, 24]} />, color: '#7aa2ff', speed: 0.22, bobAmp: 1.5, phase: 0.7 },
  { position: [-42, -28, -168],geometry: <octahedronGeometry args={[4, 0]} />,    color: '#ff7aa2', speed: 0.33, bobAmp: 2.0, phase: 3.1  },
  { position: [78, 12, -190],  geometry: <icosahedronGeometry args={[5, 1]} />,   color: '#a27aff', speed: 0.19, bobAmp: 1.3, phase: 1.8  },
  { position: [-28, 35, -210], geometry: <torusGeometry args={[4, 0.9, 10, 20]} />, color: '#7aa2ff', speed: 0.41, bobAmp: 1.1, phase: 4.2 },
]

export function FloatingGeometry() {
  return (
    <>
      {SHAPES.map((s, i) => (
        <SpaceShape key={i} {...s} />
      ))}
    </>
  )
}

// ─── HolographicRings ─────────────────────────────────────────────────────────
function OrbitalRing({ position, innerColor, outerColor, radius }) {
  const innerRef = useRef()
  const outerRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (innerRef.current) innerRef.current.rotation.y =  t * 0.14
    if (outerRef.current) outerRef.current.rotation.y = -t * 0.09
  })

  return (
    <group position={position}>
      {/* Inner ring */}
      <mesh ref={innerRef}>
        <torusGeometry args={[radius, 0.15, 16, 120]} />
        <meshBasicMaterial
          color={innerColor}
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer ring */}
      <mesh ref={outerRef}>
        <torusGeometry args={[radius * 1.35, 0.08, 12, 120]} />
        <meshBasicMaterial
          color={outerColor}
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

const RING_CONFIG = [
  { position: [0, 0, -35],  innerColor: '#7aa2ff', outerColor: '#4a7fff', radius: 18 },
  { position: [0, 0, -85],  innerColor: '#a27aff', outerColor: '#7a4aff', radius: 22 },
  { position: [0, 0, -140], innerColor: '#7aa2ff', outerColor: '#4a7fff', radius: 20 },
  { position: [0, 0, -195], innerColor: '#7affaa', outerColor: '#4affa0', radius: 16 },
]

export function HolographicRings() {
  return (
    <>
      {RING_CONFIG.map((cfg, i) => (
        <OrbitalRing key={i} {...cfg} />
      ))}
    </>
  )
}

// ─── DataGrid ────────────────────────────────────────────────────────────────
export function DataGrid() {
  const ref = useRef()

  const geometry = useMemo(() => {
    const lines  = []
    const size   = 200
    const step   = 10
    const depth  = 250

    // X lines (horizontal — extend into Z depth)
    for (let x = -size / 2; x <= size / 2; x += step) {
      lines.push(x, 0, 0,  x, 0, -depth)
    }
    // Z lines (depth lines)
    for (let z = 0; z >= -depth; z -= step) {
      lines.push(-size / 2, 0, z,  size / 2, 0, z)
    }

    const arr = new Float32Array(lines)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      // Very slow drift
      ref.current.position.z = ((clock.elapsedTime * 2) % 10)
    }
  })

  return (
    <lineSegments ref={ref} geometry={geometry} position={[0, -28, 5]}>
      <lineBasicMaterial
        color="#7aa2ff"
        transparent
        opacity={0.032}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  )
}
