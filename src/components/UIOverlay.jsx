import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../hooks/useStore'
import { CHAPTERS, COLORS } from '../utils/constants'
import { audioManager } from '../utils/AudioManager'

// Audio Visualizer
const AudioVisualizer = ({ isPlaying }) => {
  const [bars, setBars] = useState([0.3, 0.5, 0.7, 0.4, 0.6])
  
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setBars(bars.map(() => 0.2 + Math.random() * 0.8))
    }, 150)
    return () => clearInterval(interval)
  }, [isPlaying])
  
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '16px' }}>
      {bars.map((h, i) => (
        <div
          key={i}
          style={{
            width: '3px',
            height: isPlaying ? `${h * 100}%` : '20%',
            background: COLORS.accent,
            borderRadius: '2px',
            transition: 'height 0.15s ease'
          }}
        />
      ))}
    </div>
  )
}

// Particle burst on click
const ParticleBurst = ({ x, y, onComplete }) => {
  const [particles] = useState(() => 
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      angle: (i / 12) * Math.PI * 2,
      speed: 2 + Math.random() * 3,
      size: 3 + Math.random() * 4
    }))
  )
  
  useEffect(() => {
    const timeout = setTimeout(() => onComplete?.(), 600)
    return () => clearTimeout(timeout)
  }, [onComplete])
  
  return (
    <div style={{ position: 'fixed', left: x, top: y, pointerEvents: 'none', zIndex: 9999 }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            background: COLORS.accent,
            borderRadius: '50%',
            boxShadow: `0 0 10px ${COLORS.accent}`
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: Math.cos(p.angle) * 60 * p.speed,
            y: Math.sin(p.angle) * 60 * p.speed,
            opacity: 0,
            scale: 0
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

// Custom cursor with trail
const CustomCursor = ({ position }) => {
  const [trail, setTrail] = useState([])
  
  useEffect(() => {
    setTrail(prev => {
      const newTrail = [...prev, { ...position, id: Date.now() }]
      return newTrail.slice(-10)
    })
  }, [position.x, position.y])
  
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9998 }}>
      {trail.map((pos, i) => (
        <div
          key={pos.id}
          style={{
            position: 'absolute',
            left: pos.x,
            top: pos.y,
            width: 6 + i * 1.2,
            height: 6 + i * 1.2,
            background: `rgba(122, 162, 255, ${0.05 + i * 0.05})`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            transition: 'all 0.08s ease-out'
          }}
        />
      ))}
      <motion.div
        style={{
          position: 'absolute',
          left: position.x,
          top: position.y,
          width: 24,
          height: 24,
          border: `2px solid ${COLORS.accent}`,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          boxShadow: `0 0 15px ${COLORS.accent}40`
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </div>
  )
}

// Glitch text
const GlitchText = ({ children }) => {
  const [glitch, setGlitch] = useState(false)
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setGlitch(true)
        setTimeout(() => setGlitch(false), 100 + Math.random() * 150)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [])
  
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ position: 'relative', zIndex: 10 }}>{children}</span>
      {glitch && (
        <>
          <span style={{ position: 'absolute', inset: 0, color: '#ff0040', transform: 'translate(-2px, 0)', clipPath: 'inset(10% 0 60% 0)' }}>{children}</span>
          <span style={{ position: 'absolute', inset: 0, color: '#00ffff', transform: 'translate(2px, 0)', clipPath: 'inset(50% 0 20% 0)' }}>{children}</span>
        </>
      )}
    </span>
  )
}

export default function UIOverlay() {
  const scrollProgress = useStore(state => state.scrollProgress)
  const audioEnabled = useStore(state => state.audioEnabled)
  const toggleAudio = useStore(state => state.toggleAudio)
  
  const [currentChapter, setCurrentChapter] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [particles, setParticles] = useState([])
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])
  
  useEffect(() => {
    if (isMobile) return
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [isMobile])
  
  useEffect(() => {
    const handleClick = (e) => {
      setParticles(prev => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }])
    }
    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])
  
  const removeParticle = useCallback((id) => {
    setParticles(prev => prev.filter(p => p.id !== id))
  }, [])
  
  useEffect(() => {
    const index = Math.min(Math.floor(scrollProgress * CHAPTERS.length), CHAPTERS.length - 1)
    setCurrentChapter(index)
  }, [scrollProgress])
  
  useEffect(() => {
    if (audioEnabled) {
      audioManager.playAmbient()
    } else {
      audioManager.stopAmbient()
    }
  }, [audioEnabled])
  
  const navigateToChapter = (index) => {
    const progress = index / (CHAPTERS.length - 1)
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: progress * scrollHeight, behavior: 'smooth' })
  }
  
  return (
    <>
      {!isMobile && <CustomCursor position={mousePos} />}
      
      {particles.map(p => (
        <ParticleBurst key={p.id} x={p.x} y={p.y} onComplete={() => removeParticle(p.id)} />
      ))}
      
      <div style={{ 
        position: 'fixed', 
        inset: 0, 
        pointerEvents: 'none',
        zIndex: 100,
        fontFamily: "'Inter', system-ui, sans-serif",
        cursor: isMobile ? 'auto' : 'none'
      }}>
        
        {/* Audio Toggle */}
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          onClick={toggleAudio}
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: audioEnabled ? 'rgba(122,162,255,0.15)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${audioEnabled ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            pointerEvents: 'auto',
            boxShadow: audioEnabled ? `0 0 20px ${COLORS.accent}40` : 'none'
          }}
          whileHover={{ scale: 1.05, background: 'rgba(122,162,255,0.2)' }}
          whileTap={{ scale: 0.95 }}
        >
          <AudioVisualizer isPlaying={audioEnabled} />
        </motion.button>
        
        {/* Nav Dots */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'fixed',
            right: 24,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            pointerEvents: 'auto'
          }}
        >
          {CHAPTERS.map((chapter, index) => (
            <motion.button
              key={chapter.id}
              onClick={() => navigateToChapter(index)}
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: index <= currentChapter ? COLORS.accent : 'rgba(255,255,255,0.2)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                boxShadow: index === currentChapter ? `0 0 15px ${COLORS.accent}` : 'none'
              }}
              whileHover={{ scale: 1.4 }}
              whileTap={{ scale: 0.9 }}
              title={chapter.title || `Section ${index + 1}`}
            />
          ))}
        </motion.div>
        
        {/* Chapter Title */}
        <AnimatePresence mode="wait">
          {CHAPTERS[currentChapter]?.title && (
            <motion.div
              key={currentChapter}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{
                position: 'fixed',
                left: 24,
                bottom: 24,
                color: COLORS.textMuted,
                fontSize: 11,
                letterSpacing: 3,
                textTransform: 'uppercase'
              }}
            >
              <GlitchText>{CHAPTERS[currentChapter].title}</GlitchText>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Scroll Hint */}
        <motion.div
          animate={{ opacity: scrollProgress < 0.03 ? 1 : 0 }}
          style={{
            position: 'fixed',
            bottom: 48,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            color: COLORS.textMuted
          }}
        >
          <motion.span 
            style={{ fontSize: 10, letterSpacing: 4 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            SCROLL TO EXPLORE
          </motion.span>
          <div style={{
            width: 24,
            height: 40,
            borderRadius: 12,
            border: `2px solid ${COLORS.textMuted}`,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 8
          }}>
            <motion.div
              style={{ width: 4, height: 8, borderRadius: 2, background: COLORS.accent }}
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
        
        {/* Progress Bar */}
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: 3,
          background: 'rgba(255,255,255,0.05)'
        }}>
          <motion.div style={{
            height: '100%',
            background: `linear-gradient(90deg, ${COLORS.accent}, #a27aff, ${COLORS.accent})`,
            width: `${scrollProgress * 100}%`,
            boxShadow: `0 0 20px ${COLORS.accent}`
          }} />
        </div>
        
        {/* Watermark */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 3 }}
          style={{
            position: 'fixed',
            left: 24,
            top: 24,
            fontSize: 12,
            letterSpacing: 5,
            color: COLORS.accent,
            fontWeight: 300
          }}
        >
          <GlitchText>KL</GlitchText>
        </motion.div>
        
        {/* Vignette */}
        <div style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(5,5,16,0.7) 100%)',
          zIndex: -1
        }} />
      </div>
    </>
  )
}
