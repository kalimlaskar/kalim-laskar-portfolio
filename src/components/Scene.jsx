import { Stars } from '@react-three/drei'
import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
  ChromaticAberration,
} from '@react-three/postprocessing'
import { BlendFunction, KernelSize } from 'postprocessing'
import * as THREE from 'three'
import CameraController from './CameraController'
import Starfield from './Starfield'
import NebulaBackground from './NebulaBackground'
import { ScrollParticles, AmbientDust, WarpLines } from './ParticleEffects'
import { Planet, FloatingGeometry, HolographicRings, DataGrid } from './SpaceObjects'
import { COLORS, ANIMATION } from '../utils/constants'
import useStore from '../hooks/useStore'

export default function Scene() {
  const prefersReducedMotion = useStore(state => state.prefersReducedMotion)

  return (
    <>
      {/* Fog for depth */}
      <fog attach="fog" args={[COLORS.background, 40, 320]} />

      {/* Lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.4} color={COLORS.accent} />
      <pointLight position={[-10, -10, -50]} intensity={0.3} color="#a27aff" />
      <pointLight position={[0, 0, -100]} intensity={0.2} color="#4a7fff" />

      {/* Spotlight for dramatic effect */}
      <spotLight
        position={[0, 30, 0]}
        angle={0.5}
        penumbra={1}
        intensity={0.3}
        color={COLORS.accent}
        castShadow={false}
      />

      {/* Camera */}
      <CameraController />

      {/* Background elements */}
      <Stars
        radius={200}
        depth={100}
        count={3000}
        factor={6}
        saturation={0}
        fade
        speed={0.2}
      />

      <Starfield count={ANIMATION.starCount} />
      <NebulaBackground />

      {/* Deep-space 3D objects */}
      <DataGrid />
      <Planet />
      <HolographicRings />
      <FloatingGeometry />

      {/* Particle effects */}
      {!prefersReducedMotion && (
        <>
          <ScrollParticles count={150} />
          <AmbientDust count={300} />
          <WarpLines count={60} />
        </>
      )}

      {/* Post-processing effects */}
      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          kernelSize={KernelSize.LARGE}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.001, 0.001)}
        />
        <Vignette
          offset={0.35}
          darkness={0.7}
          blendFunction={BlendFunction.NORMAL}
        />
        <Noise
          opacity={0.025}
          blendFunction={BlendFunction.OVERLAY}
        />
      </EffectComposer>
    </>
  )
}
