import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { COLORS } from '../utils/constants'

export default function CursorEffects() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [trailPoints, setTrailPoints] = useState([])
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const updateCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      
      // Add trail point
      setTrailPoints(prev => {
        const newPoints = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }]
        return newPoints.slice(-20) // Keep last 20 points
      })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Detect hoverable elements
    const handleHoverStart = (e) => {
      if (e.target.closest('button, a, [data-hover]')) {
        setIsHovering(true)
      }
    }
    const handleHoverEnd = (e) => {
      if (!e.target.closest('button, a, [data-hover]')) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', updateCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mouseover', handleHoverStart)
    window.addEventListener('mouseout', handleHoverEnd)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseover', handleHoverStart)
      window.removeEventListener('mouseout', handleHoverEnd)
    }
  }, [cursorX, cursorY])

  // Cleanup old trail points
  useEffect(() => {
    const interval = setInterval(() => {
      setTrailPoints(prev => prev.slice(-15))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Hide on mobile
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (isMobile) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Trail */}
      {trailPoints.map((point, i) => (
        <motion.div
          key={point.id}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'absolute',
            left: point.x,
            top: point.y,
            width: 4,
            height: 4,
            borderRadius: '50%',
            background: COLORS.accent,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Main cursor glow */}
      <motion.div
        style={{
          position: 'absolute',
          left: cursorXSpring,
          top: cursorYSpring,
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer glow */}
        <motion.div
          animate={{
            width: isHovering ? 60 : isClicking ? 30 : 40,
            height: isHovering ? 60 : isClicking ? 30 : 40,
            opacity: isHovering ? 0.3 : 0.15,
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${COLORS.accent}40 0%, transparent 70%)`,
            filter: 'blur(8px)',
          }}
        />

        {/* Inner dot */}
        <motion.div
          animate={{
            width: isHovering ? 12 : isClicking ? 6 : 8,
            height: isHovering ? 12 : isClicking ? 6 : 8,
            backgroundColor: isHovering ? COLORS.accent : '#ffffff',
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 400 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            boxShadow: `0 0 20px ${COLORS.accent}`,
          }}
        />

        {/* Ring on hover */}
        <motion.div
          animate={{
            width: isHovering ? 50 : 0,
            height: isHovering ? 50 : 0,
            opacity: isHovering ? 1 : 0,
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: `1px solid ${COLORS.accent}`,
          }}
        />
      </motion.div>
    </div>
  )
}

// Magnetic button effect
export function MagneticButton({ children, className, onClick, ...props }) {
  const buttonRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distX = (e.clientX - centerX) * 0.3
    const distY = (e.clientY - centerY) * 0.3
    setPosition({ x: distX, y: distY })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.button
      ref={buttonRef}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 15, stiffness: 300 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

// Ripple effect on click
export function RippleEffect({ x, y, color = COLORS.accent }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0.5 }}
      animate={{ scale: 4, opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        left: x,
        top: y,
        width: 50,
        height: 50,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    />
  )
}
