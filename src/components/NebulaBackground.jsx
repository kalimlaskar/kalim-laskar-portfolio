import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// All nebula planes use additive blending + depthWrite:false
// so they layer on top of each other without z-fighting.

const FRAG = (falloff = 0.5, alpha = 0.4) => `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uTime;
  varying vec2 vUv;

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 c = vUv - 0.5;
    float d = length(c);
    // Soft breathing shape
    float breathe = 1.0 + 0.06 * sin(uTime * 0.4);
    float mask = smoothstep(${falloff}, 0.0, d * breathe);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.0, ${falloff}, d));
    gl_FragColor = vec4(col, mask * ${alpha});
  }
`

const VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export default function NebulaBackground() {
  const refs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()]

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (refs[0].current) refs[0].current.rotation.z =  t * 0.001   // close ambient — very slow
    if (refs[1].current) refs[1].current.rotation.z =  t * 0.003
    if (refs[2].current) refs[2].current.rotation.z = -t * 0.002
    if (refs[3].current) refs[3].current.rotation.z =  t * 0.0015
    if (refs[4].current) refs[4].current.rotation.z = -t * 0.0025
    if (refs[5].current) refs[5].current.rotation.z =  t * 0.001

    refs.forEach(r => {
      if (r.current?.material?.uniforms?.uTime) {
        r.current.material.uniforms.uTime.value = t
      }
    })
  })

  return (
    <group>
      {/* 0 — Close ambient fill: at z=-15, always inside fog.near=40, never fogged out */}
      <mesh ref={refs[0]} position={[0, 0, -15]} scale={[520, 520, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#06062a') },
            uColorB: { value: new THREE.Color('#100830') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.75', '0.70')}
        />
      </mesh>

      {/* 1 — Large central blue-purple core */}
      <mesh ref={refs[1]} position={[0, 0, -180]} scale={[340, 340, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#0a0a2e') },
            uColorB: { value: new THREE.Color('#1a0a3e') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.55', '0.55')}
        />
      </mesh>

      {/* 2 — Accent blue glow (right-centre) — alpha boosted for extended fog */}
      <mesh ref={refs[2]} position={[30, -15, -120]} scale={[200, 200, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#1a3a7a') },
            uColorB: { value: new THREE.Color('#7aa2ff') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.45', '0.22')}
        />
      </mesh>

      {/* 3 — Warm purple bloom (left) — alpha boosted */}
      <mesh ref={refs[3]} position={[-40, 20, -90]} scale={[180, 180, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#3a0a5a') },
            uColorB: { value: new THREE.Color('#a27aff') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.5', '0.26')}
        />
      </mesh>

      {/* 4 — Teal/cyan far cluster */}
      <mesh ref={refs[4]} position={[-20, -30, -200]} scale={[220, 220, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#051520') },
            uColorB: { value: new THREE.Color('#0a4060') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.5', '0.35')}
        />
      </mesh>

      {/* 5 — Gold/orange arc for depth variety */}
      <mesh ref={refs[5]} position={[60, 30, -60]} scale={[120, 120, 1]}>
        <planeGeometry />
        <shaderMaterial
          transparent depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{
            uColorA: { value: new THREE.Color('#150800') },
            uColorB: { value: new THREE.Color('#4a2a00') },
            uTime:   { value: 0 },
          }}
          vertexShader={VERT}
          fragmentShader={FRAG('0.4', '0.14')}
        />
      </mesh>
    </group>
  )
}
