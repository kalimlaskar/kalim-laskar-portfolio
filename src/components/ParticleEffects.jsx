import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../hooks/useStore'

// Scroll-triggered particle burst
export function ScrollParticles({ count = 100 }) {
  const pointsRef = useRef()
  const scrollProgress = useStore(state => state.scrollProgress)
  const prevScroll = useRef(0)
  const { camera } = useThree()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const lifetimes = new Float32Array(count)
    const sizes = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = 0
      velocities[i * 3] = (Math.random() - 0.5) * 0.5
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.5
      velocities[i * 3 + 2] = -Math.random() * 2
      lifetimes[i] = 0
      sizes[i] = Math.random() * 2 + 1
    }
    
    return { positions, velocities, lifetimes, sizes }
  }, [count])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(particles.positions, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(particles.sizes, 1))
    return geo
  }, [particles])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#7aa2ff') },
        uTime: { value: 0 },
      },
      vertexShader: `
        attribute float size;
        varying float vAlpha;
        
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = size * (50.0 / -mvPosition.z);
          vAlpha = 1.0;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(uColor, alpha * 0.6);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    
    const positions = pointsRef.current.geometry.attributes.position.array
    const scrollDelta = Math.abs(scrollProgress - prevScroll.current)
    prevScroll.current = scrollProgress
    
    // Spawn particles on scroll
    const spawnCount = Math.min(Math.floor(scrollDelta * 500), 10)
    let spawned = 0
    
    for (let i = 0; i < count; i++) {
      // Update existing particles
      if (particles.lifetimes[i] > 0) {
        particles.lifetimes[i] -= delta
        positions[i * 3] += particles.velocities[i * 3] * delta * 10
        positions[i * 3 + 1] += particles.velocities[i * 3 + 1] * delta * 10
        positions[i * 3 + 2] += particles.velocities[i * 3 + 2] * delta * 10
      }
      // Spawn new particles
      else if (spawned < spawnCount) {
        particles.lifetimes[i] = 1 + Math.random()
        positions[i * 3] = camera.position.x + (Math.random() - 0.5) * 10
        positions[i * 3 + 1] = camera.position.y + (Math.random() - 0.5) * 8
        positions[i * 3 + 2] = camera.position.z - 5
        particles.velocities[i * 3] = (Math.random() - 0.5) * 2
        particles.velocities[i * 3 + 1] = (Math.random() - 0.5) * 2
        particles.velocities[i * 3 + 2] = -Math.random() * 5 - 2
        spawned++
      }
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    material.uniforms.uTime.value += delta
  })

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

// Ambient floating dust particles
export function AmbientDust({ count = 200 }) {
  const pointsRef = useRef()
  const { camera } = useThree()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const randoms = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60
      positions[i * 3 + 2] = -Math.random() * 300
      randoms[i] = Math.random()
    }
    
    return { positions, randoms }
  }, [count])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCameraZ: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uCameraZ;
        
        varying float vAlpha;
        
        void main() {
          vec3 pos = position;
          
          // Gentle floating motion
          pos.x += sin(uTime * 0.3 + position.z * 0.1) * 0.5;
          pos.y += cos(uTime * 0.2 + position.x * 0.1) * 0.3;
          
          // Distance-based alpha
          float dist = abs(pos.z - uCameraZ);
          vAlpha = smoothstep(100.0, 20.0, dist) * 0.3;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = 3.0 * (50.0 / -mvPosition.z);
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(0.8, 0.85, 1.0, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state, delta) => {
    if (material.uniforms) {
      material.uniforms.uTime.value += delta
      material.uniforms.uCameraZ.value = camera.position.z
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  )
}

// Warp speed lines effect during fast scroll
export function WarpLines({ count = 50 }) {
  const linesRef = useRef()
  const scrollProgress = useStore(state => state.scrollProgress)
  const prevScroll = useRef(0)
  const intensity = useRef(0)
  const { camera } = useThree()
  
  const lines = useMemo(() => {
    const positions = new Float32Array(count * 6) // 2 points per line
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 5 + Math.random() * 15
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      
      // Start point
      positions[i * 6] = x
      positions[i * 6 + 1] = y
      positions[i * 6 + 2] = 0
      // End point
      positions[i * 6 + 3] = x
      positions[i * 6 + 4] = y
      positions[i * 6 + 5] = -2
    }
    
    return positions
  }, [count])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uIntensity: { value: 0 },
        uColor: { value: new THREE.Color('#7aa2ff') },
      },
      vertexShader: `
        uniform float uIntensity;
        varying float vAlpha;
        
        void main() {
          vec3 pos = position;
          pos.z *= uIntensity * 10.0;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vAlpha = uIntensity;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        
        void main() {
          gl_FragColor = vec4(uColor, vAlpha * 0.5);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }, [])

  useFrame((state, delta) => {
    const scrollDelta = Math.abs(scrollProgress - prevScroll.current)
    prevScroll.current = scrollProgress
    
    // Intensity based on scroll speed
    const targetIntensity = Math.min(scrollDelta * 20, 1)
    intensity.current += (targetIntensity - intensity.current) * 0.1
    
    if (material.uniforms) {
      material.uniforms.uIntensity.value = intensity.current
    }
    
    if (linesRef.current) {
      linesRef.current.position.z = camera.position.z - 10
    }
  })

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count * 2}
          array={lines}
          itemSize={3}
        />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </lineSegments>
  )
}

export default ScrollParticles
