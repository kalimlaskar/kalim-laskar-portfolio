// Camera Controller - Scroll-driven Z-axis movement with parallax
import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../hooks/useStore'
import { CHAPTERS, ANIMATION } from '../utils/constants'

export default function CameraController() {
  const { camera } = useThree()
  const targetZ = useRef(0)
  const scrollProgress = useStore(state => state.scrollProgress)
  const mousePosition = useStore(state => state.mousePosition)
  const setMousePosition = useStore(state => state.setMousePosition)
  const prefersReducedMotion = useStore(state => state.prefersReducedMotion)
  
  // Calculate target Z based on scroll
  useEffect(() => {
    const lastChapterZ = CHAPTERS[CHAPTERS.length - 1].z
    targetZ.current = scrollProgress * lastChapterZ
  }, [scrollProgress])
  
  // Track mouse for parallax
  useEffect(() => {
    const handleMouse = (e) => {
      if (prefersReducedMotion) return
      const x = (e.clientX / window.innerWidth - 0.5) * ANIMATION.parallaxIntensity
      const y = (e.clientY / window.innerHeight - 0.5) * ANIMATION.parallaxIntensity
      setMousePosition(x, y)
    }
    
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [setMousePosition, prefersReducedMotion])
  
  // Animate camera
  useFrame(() => {
    // Smooth Z movement based on scroll
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetZ.current + 10,
      ANIMATION.cameraLerp
    )

    // Subtle parallax on X/Y
    if (!prefersReducedMotion) {
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x, 
        mousePosition.x, 
        0.02
      )
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y, 
        mousePosition.y, 
        0.02
      )
    }
    
    // Camera always looks forward
    camera.lookAt(0, 0, camera.position.z - 30)
  })
  
  return null
}
