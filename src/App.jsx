import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Lenis from 'lenis'
import Scene from './components/Scene'
import UIOverlay from './components/UIOverlay'
import ChapterOverlay from './components/ChapterOverlay'
import LoadingScreen from './components/LoadingScreen'
import CursorEffects from './components/CursorEffects'
import { CHAPTERS, COLORS } from './utils/constants'
import useStore from './hooks/useStore'
import { audioManager } from './utils/AudioManager'

// Intro animation overlay
function IntroOverlay({ onComplete }) {
  const [opacity, setOpacity] = useState(1)
  const [text, setText] = useState('')
  const fullText = 'ENTERING THE VOID'
  const [stars] = useState(() =>
    Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 0.5 + Math.random() * 1.5,
      op: 0.2 + Math.random() * 0.7,
      dur: 2 + Math.random() * 3,
      delay: Math.random() * 4,
    }))
  )

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let i = 0
      const typeInterval = setInterval(() => {
        if (i <= fullText.length) {
          setText(fullText.slice(0, i))
          i++
        } else {
          clearInterval(typeInterval)
          setTimeout(() => {
            setOpacity(0)
            setTimeout(onComplete, 800)
          }, 1200)
        }
      }, 85)
      return () => clearInterval(typeInterval)
    }, 300)
    return () => clearTimeout(startDelay)
  }, [onComplete])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: COLORS.background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        transition: 'opacity 0.8s ease',
        opacity,
        overflow: 'hidden',
      }}
    >
      {/* Cinematic bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 56, background: 'rgba(0,0,0,0.7)', zIndex: 2 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 56, background: 'rgba(0,0,0,0.7)', zIndex: 2 }} />

      {/* Stars */}
      {stars.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: 'white',
            opacity: s.op,
            animation: `intro-twinkle ${s.dur}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Nebula glow */}
      <div style={{
        position: 'absolute',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: `radial-gradient(ellipse, ${COLORS.accentGlow}18 0%, ${COLORS.nebulaPurple}30 40%, transparent 70%)`,
        animation: 'intro-pulse 4s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      {/* Main content */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{
          fontSize: 10,
          letterSpacing: '0.45em',
          color: COLORS.accent,
          opacity: 0.55,
          marginBottom: 28,
          animation: 'intro-fadein 1.2s ease forwards',
          fontFamily: "'Inter', sans-serif",
        }}>
          A PORTFOLIO EXPERIENCE
        </div>

        <div style={{
          fontSize: 'clamp(16px, 3.5vw, 28px)',
          letterSpacing: '0.5em',
          fontWeight: 300,
          color: COLORS.text,
          textShadow: `0 0 80px ${COLORS.accent}70, 0 0 30px ${COLORS.accentGlow}40`,
          minHeight: '1.4em',
          fontFamily: "'Space Grotesk', sans-serif",
        }}>
          {text}
          <span style={{
            borderRight: `2px solid ${COLORS.accent}`,
            marginLeft: 3,
            animation: 'intro-blink 0.75s step-end infinite',
            boxShadow: `0 0 8px ${COLORS.accent}`,
          }}>&nbsp;</span>
        </div>

        {/* Scanner bar */}
        <div style={{
          width: 220,
          height: 1,
          background: 'rgba(255,255,255,0.06)',
          margin: '36px auto 0',
          overflow: 'hidden',
          borderRadius: 1,
        }}>
          <div style={{
            height: '100%',
            width: '40%',
            background: `linear-gradient(90deg, transparent, ${COLORS.accentGlow}, ${COLORS.accent}, transparent)`,
            animation: 'intro-scanner 1.8s ease-in-out infinite',
          }} />
        </div>

        {/* Coordinates flavor text */}
        <div style={{
          marginTop: 28,
          fontSize: 9,
          letterSpacing: '0.3em',
          color: COLORS.textMuted,
          opacity: 0.3,
          fontFamily: 'monospace',
          animation: 'intro-fadein 2s ease forwards',
        }}>
          RA 17h 45m 40s · DEC −29° 00′ 28″
        </div>
      </div>

      <style>{`
        @keyframes intro-twinkle {
          0%, 100% { opacity: var(--op, 0.5); transform: scale(1); }
          50% { opacity: 0.1; transform: scale(0.6); }
        }
        @keyframes intro-pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes intro-scanner {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(450%); }
        }
        @keyframes intro-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes intro-fadein {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 0.55; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

// First interaction prompt
function InteractionPrompt({ onInteract }) {
  const [show, setShow] = useState(true)
  const setAudioEnabled = useStore(state => state.setAudioEnabled)

  const handleInteract = () => {
    audioManager.init()
    audioManager.playAmbient()
    setAudioEnabled(true)
    setShow(false)
    onInteract()
  }

  if (!show) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        background: 'rgba(5,5,16,0.88)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
      onClick={handleInteract}
    >
      {/* Expanding rings */}
      {[1, 2, 3].map(i => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 80 + i * 70,
            height: 80 + i * 70,
            borderRadius: '50%',
            border: `1px solid ${COLORS.accent}`,
            opacity: 0,
            animation: `ip-ring 2.4s ease-out infinite`,
            animationDelay: `${i * 0.5}s`,
            pointerEvents: 'none',
          }}
        />
      ))}

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        {/* Play orb */}
        <div style={{
          width: 88,
          height: 88,
          borderRadius: '50%',
          border: `1.5px solid ${COLORS.accent}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 36px',
          background: `radial-gradient(ellipse at center, ${COLORS.accent}14 0%, transparent 70%)`,
          boxShadow: `0 0 50px ${COLORS.accent}25, inset 0 0 30px ${COLORS.accent}10`,
          animation: 'ip-float 3s ease-in-out infinite',
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill={COLORS.accent} style={{ marginLeft: 3 }}>
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        </div>

        {/* Click label */}
        <p style={{
          fontSize: 11,
          letterSpacing: '0.4em',
          color: COLORS.textMuted,
          textTransform: 'uppercase',
          marginBottom: 28,
          fontFamily: "'Inter', sans-serif",
        }}>
          Click anywhere to begin
        </p>

        {/* Sound pill */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 20px',
          border: `1px solid ${COLORS.accent}35`,
          borderRadius: 40,
          background: `${COLORS.accent}0a`,
          boxShadow: `0 0 20px ${COLORS.accent}10`,
        }}>
          {/* Animated waveform */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 18 }}>
            {[0, 1, 2, 3, 4].map((_, i) => (
              <div
                key={i}
                style={{
                  width: 2.5,
                  borderRadius: 2,
                  background: COLORS.accent,
                  opacity: 0.85,
                  animation: `ip-wave 1.1s ease-in-out infinite`,
                  animationDelay: `${i * 0.13}s`,
                }}
              />
            ))}
          </div>
          <span style={{
            fontSize: 10,
            letterSpacing: '0.3em',
            color: COLORS.accent,
            opacity: 0.85,
            fontFamily: "'Inter', sans-serif",
          }}>
            BEST WITH SOUND
          </span>
        </div>
      </div>

      <style>{`
        @keyframes ip-ring {
          0% { transform: scale(0.85); opacity: 0.35; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes ip-float {
          0%, 100% { transform: translateY(0px); box-shadow: 0 0 50px ${COLORS.accent}25, inset 0 0 30px ${COLORS.accent}10; }
          50% { transform: translateY(-10px); box-shadow: 0 10px 60px ${COLORS.accent}35, inset 0 0 30px ${COLORS.accent}15; }
        }
        @keyframes ip-wave {
          0%, 100% { height: 4px; }
          50% { height: 18px; }
        }
      `}</style>
    </div>
  )
}

// Mouse-tracked radial spotlight over the 3D canvas
function MouseSpotlight() {
  const ref = useRef(null)
  useEffect(() => {
    const handler = (e) => {
      if (!ref.current) return
      const x = (e.clientX / window.innerWidth)  * 100
      const y = (e.clientY / window.innerHeight) * 100
      ref.current.style.background =
        `radial-gradient(650px circle at ${x}% ${y}%, rgba(122,162,255,0.09) 0%, rgba(74,127,255,0.04) 35%, transparent 70%)`
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])
  return (
    <div
      ref={ref}
      style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none' }}
    />
  )
}

export default function App() {
  const containerRef = useRef(null)
  const setScrollProgress = useStore(state => state.setScrollProgress)
  const setPrefersReducedMotion = useStore(state => state.setPrefersReducedMotion)
  const [introComplete, setIntroComplete] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handler = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [setPrefersReducedMotion])

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.5,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Track scroll progress
    lenis.on('scroll', ({ scroll, limit }) => {
      const progress = scroll / limit
      setScrollProgress(progress)
    })

    return () => {
      lenis.destroy()
    }
  }, [setScrollProgress])

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{
        width: '100vw',
        minHeight: '100vh',
        background: COLORS.background,
      }}
    >
      {/* Intro overlay */}
      {!introComplete && isLoaded && (
        <IntroOverlay onComplete={() => setIntroComplete(true)} />
      )}

      {/* Interaction prompt */}
      {introComplete && !hasInteracted && (
        <InteractionPrompt onInteract={() => setHasInteracted(true)} />
      )}

      {/* Scroll height - determines total scroll length */}
      <div style={{ height: `${CHAPTERS.length * 100}vh` }} />

      {/* 3D Canvas - fixed position */}
      <div
        className="fixed inset-0"
        style={{ zIndex: 1 }}
      >
        <Canvas
          camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 500 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
          }}
          dpr={[1, 1.5]}
          flat
        >
          <color attach="background" args={[COLORS.background]} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Loading screen */}
      {!isLoaded && (
        <div 
          className="fixed inset-0 z-[300] flex items-center justify-center"
          style={{ background: COLORS.background }}
        >
          <div className="text-center">
            <div 
              className="w-12 h-12 mx-auto mb-4 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: `${COLORS.accent} transparent transparent transparent` }}
            />
            <p 
              className="text-xs tracking-[0.5em]"
              style={{ color: COLORS.textMuted }}
            >
              LOADING
            </p>
          </div>
        </div>
      )}

      {/* Mouse-tracked spotlight glow over the 3D canvas */}
      <MouseSpotlight />

      {/* Chapter content overlay — HTML, no font-loading issues */}
      {hasInteracted && <ChapterOverlay />}

      {/* UI Overlay */}
      {hasInteracted && <UIOverlay />}

      {/* Cursor effects */}
      {hasInteracted && <CursorEffects />}
    </div>
  )
}
