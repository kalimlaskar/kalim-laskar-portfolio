import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text, Float, RoundedBox, Html } from '@react-three/drei'
import * as THREE from 'three'
import { COLORS } from '../utils/constants'
import useStore from '../hooks/useStore'
import { audioManager } from '../utils/AudioManager'

const FONT = 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2'

export default function ProjectCard({ project, index, total, opacity }) {
  const groupRef = useRef()
  const glowRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const { camera } = useThree()
  const audioEnabled = useStore(state => state.audioEnabled)
  const setSelectedProject = useStore(state => state.setSelectedProject)

  // Position cards in an arc around the camera
  const angle = ((index - (total - 1) / 2) / total) * Math.PI * 0.5
  const radius = 6
  const basePosition = [
    Math.sin(angle) * radius,
    (index - total / 2) * 0.4,
    Math.cos(angle) * radius - 8
  ]

  // Handle hover with sound
  const handlePointerOver = () => {
    setHovered(true)
    if (audioEnabled) {
      audioManager.playSound('hover')
    }
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = () => {
    setHovered(false)
    document.body.style.cursor = 'default'
  }

  const handleClick = () => {
    setClicked(true)
    if (audioEnabled) {
      audioManager.playSound('click')
    }
    setSelectedProject(project)
    setTimeout(() => setClicked(false), 200)
  }

  useFrame((state, delta) => {
    if (!groupRef.current) return

    // Floating animation
    const time = state.clock.elapsedTime
    groupRef.current.position.y = basePosition[1] + Math.sin(time * 0.8 + index * 1.5) * 0.15
    groupRef.current.position.x = basePosition[0] + Math.sin(time * 0.3 + index) * 0.1

    // Subtle rotation
    groupRef.current.rotation.y = -angle * 0.2 + Math.sin(time * 0.2 + index) * 0.02
    groupRef.current.rotation.x = Math.sin(time * 0.15 + index * 0.5) * 0.02

    // Scale animation on hover
    const targetScale = clicked ? 0.95 : hovered ? 1.1 : 1
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.15)
    )

    // Glow intensity
    if (glowRef.current) {
      const targetOpacity = hovered ? 0.5 : 0.15
      glowRef.current.material.opacity = THREE.MathUtils.lerp(
        glowRef.current.material.opacity,
        targetOpacity * opacity,
        0.1
      )
    }
  })

  return (
    <Float 
      speed={1.2} 
      rotationIntensity={0.05} 
      floatIntensity={0.2}
      floatingRange={[-0.1, 0.1]}
    >
      <group
        ref={groupRef}
        position={basePosition}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Card glow background */}
        <mesh ref={glowRef} position={[0, 0, -0.15]}>
          <planeGeometry args={[3.8, 2.6]} />
          <meshBasicMaterial
            color={project.color || COLORS.accent}
            transparent
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Main card */}
        <RoundedBox 
          args={[3.5, 2.4, 0.1]} 
          radius={0.1} 
          smoothness={4}
        >
          <meshPhysicalMaterial
            color={hovered ? '#151530' : '#0a0a20'}
            transparent
            opacity={opacity * 0.9}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={0.8}
          />
        </RoundedBox>

        {/* Border glow */}
        <mesh position={[0, 0, 0.01]}>
          <ringGeometry args={[1.7, 1.75, 4]} />
          <meshBasicMaterial
            color={project.color || COLORS.accent}
            transparent
            opacity={hovered ? 0.6 : 0.2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Corner accents */}
        {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, y], i) => (
          <mesh key={i} position={[x * 1.55, y * 1.0, 0.06]}>
            <planeGeometry args={[0.15, 0.15]} />
            <meshBasicMaterial
              color={project.color || COLORS.accent}
              transparent
              opacity={hovered ? 0.8 : 0.3}
            />
          </mesh>
        ))}

        {/* Project title */}
        <Text
          font={FONT}
          position={[0, 0.7, 0.06]}
          fontSize={0.16}
          color={COLORS.text}
          anchorX="center"
          anchorY="middle"
          maxWidth={3}
          textAlign="center"
          fillOpacity={opacity}
        >
          {project.title}
        </Text>

        {/* Tech stack */}
        <Text
          font={FONT}
          position={[0, 0.35, 0.06]}
          fontSize={0.09}
          color={project.color || COLORS.accent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
          fillOpacity={opacity}
        >
          {project.tech}
        </Text>

        {/* Divider line */}
        <mesh position={[0, 0.15, 0.06]}>
          <planeGeometry args={[2.5, 0.003]} />
          <meshBasicMaterial
            color={project.color || COLORS.accent}
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Description */}
        <Text
          font={FONT}
          position={[0, -0.25, 0.06]}
          fontSize={0.08}
          color={COLORS.textMuted}
          anchorX="center"
          anchorY="middle"
          maxWidth={3}
          lineHeight={1.6}
          textAlign="center"
          fillOpacity={opacity * 0.9}
        >
          {project.description}
        </Text>

        {/* View more indicator on hover */}
        {hovered && (
          <Html position={[0, -0.85, 0.1]} center>
            <div 
              className="px-3 py-1.5 rounded-full text-xs tracking-wider animate-pulse"
              style={{ 
                background: `${project.color}20`,
                border: `1px solid ${project.color}`,
                color: project.color,
                backdropFilter: 'blur(10px)',
              }}
            >
              CLICK TO VIEW
            </div>
          </Html>
        )}

        {/* Hover glow light */}
        <pointLight
          position={[0, 0, 1]}
          intensity={hovered ? 0.5 : 0.1}
          color={project.color || COLORS.accent}
          distance={4}
        />

        {/* Particle effect on hover */}
        {hovered && (
          <group>
            {Array.from({ length: 8 }).map((_, i) => (
              <mesh
                key={i}
                position={[
                  Math.sin(i * Math.PI * 0.25) * 2,
                  Math.cos(i * Math.PI * 0.25) * 1.3,
                  0.2,
                ]}
              >
                <sphereGeometry args={[0.02, 8, 8]} />
                <meshBasicMaterial
                  color={project.color || COLORS.accent}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </Float>
  )
}
