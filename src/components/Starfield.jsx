import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../hooks/useStore'

const Starfield = ({ count = 5000 }) => {
  const pointsRef = useRef()
  const mousePosition = useStore((state) => state.mousePosition)

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 200
      positions[i * 3 + 1] = (Math.random() - 0.5) * 150
      positions[i * 3 + 2] = -Math.random() * 400

      const brightness = 0.7 + Math.random() * 0.3
      colors[i * 3]     = brightness * (0.9 + Math.random() * 0.1)
      colors[i * 3 + 1] = brightness
      colors[i * 3 + 2] = Math.min(1, brightness * (1 + Math.random() * 0.15))

      sizes[i] = Math.random() < 0.05 ? 2.5 + Math.random() * 1.5 : 0.5 + Math.random() * 1.5
    }

    return { positions, colors, sizes }
  }, [count])

  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime:   { value: 0 },
      uMouseX: { value: 0 },
      uMouseY: { value: 0 },
    },
    vertexShader: `
      attribute float aSize;
      attribute vec3  aColor;
      varying vec3  vColor;
      varying float vAlpha;
      uniform float uTime;
      uniform float uMouseX;
      uniform float uMouseY;

      void main() {
        vColor = aColor;

        vec3 pos = position;
        pos.x += uMouseX * 0.5 * (-pos.z * 0.005);
        pos.y += uMouseY * 0.5 * (-pos.z * 0.005);

        float twinkle = sin(uTime * 2.0 + position.x * 13.7 + position.z * 5.3) * 0.25 + 0.75;
        vAlpha = twinkle;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position  = projectionMatrix * mvPosition;
        gl_PointSize = aSize * (80.0 / -mvPosition.z);
      }
    `,
    fragmentShader: `
      varying vec3  vColor;
      varying float vAlpha;

      void main() {
        vec2  center = gl_PointCoord - vec2(0.5);
        float dist   = length(center);
        float alpha  = smoothstep(0.5, 0.1, dist) * vAlpha;
        if (alpha < 0.01) discard;
        vec3 col = vColor + vec3(0.1, 0.15, 0.25) * (1.0 - dist * 2.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite:  false,
    blending:    THREE.AdditiveBlending,
  }), [])

  useFrame((state) => {
    if (!pointsRef.current) return
    material.uniforms.uTime.value   = state.clock.elapsedTime
    material.uniforms.uMouseX.value = mousePosition.x
    material.uniforms.uMouseY.value = mousePosition.y
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize"    count={count} array={sizes}     itemSize={1} />
        <bufferAttribute attach="attributes-aColor"   count={count} array={colors}    itemSize={3} />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  )
}

export default Starfield
