import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, Sparkles, Html } from '@react-three/drei'
import { COLORS, PROJECTS, ANIMATION, CHAPTERS } from '../utils/constants'
import useStore from '../hooks/useStore'
import ProjectCard from './ProjectCard'

// Reliable MSDF font (Inter, served from Google Fonts CDN)
const FONT = 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2'

// Thin horizontal divider line in 3D space
function Divider({ y = 0, width = 4, opacity = 1 }) {
  const points = useMemo(() => new Float32Array([-width / 2, 0, 0, width / 2, 0, 0]), [width])
  return (
    <lineSegments position={[0, y, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={2} array={points} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color={COLORS.accent} opacity={opacity * 0.35} transparent />
    </lineSegments>
  )
}

// ─────────────────────────────────────────────
// HERO SECTION (Intro, z=0)
// ─────────────────────────────────────────────
function HeroSection({ opacity }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {/* Top label */}
      <Text
        font={FONT}
        position={[0, 4.2, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.5}
        fillOpacity={opacity * 0.7}
      >
        A PORTFOLIO EXPERIENCE
      </Text>

      {/* Intro lines */}
      <Text
        font={FONT}
        position={[0, 3.3, 0]}
        fontSize={0.13}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
        fillOpacity={opacity * 0.75}
      >
        In a universe of static pages…
      </Text>
      <Text
        font={FONT}
        position={[0, 2.85, 0]}
        fontSize={0.13}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
        fillOpacity={opacity * 0.75}
      >
        one developer chose to build systems that scale.
      </Text>

      <Divider y={2.2} width={5} opacity={opacity} />

      {/* Journey label */}
      <Text
        font={FONT}
        position={[0, 1.65, 0]}
        fontSize={0.1}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.45}
        fillOpacity={opacity * 0.9}
      >
        THIS IS THE JOURNEY OF
      </Text>

      {/* Name — hero element */}
      <Float speed={1.5} rotationIntensity={0} floatIntensity={0.15}>
        <Text
          font={FONT}
          position={[0, 0.4, 0]}
          fontSize={1.1}
          color={COLORS.text}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
          fillOpacity={opacity}
        >
          KALIM LASKAR
        </Text>
      </Float>

      {/* Title */}
      <Text
        font={FONT}
        position={[0, -1.0, 0]}
        fontSize={0.13}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.18}
        fillOpacity={opacity * 0.85}
      >
        Principal Web Developer  ·  JavaScript & CMS Expert
      </Text>

      {/* Location */}
      <Text
        font={FONT}
        position={[0, -1.55, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.3}
        fillOpacity={opacity * 0.6}
      >
        Hyderabad, India
      </Text>

      {/* Scroll hint */}
      <Text
        font={FONT}
        position={[0, -2.5, 0]}
        fontSize={0.08}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.4}
        fillOpacity={opacity * 0.35}
      >
        ↓  SCROLL TO EXPLORE
      </Text>

      <Sparkles
        count={100}
        scale={[14, 8, 5]}
        size={2}
        speed={0.15}
        opacity={opacity * 0.35}
        color={COLORS.accent}
      />
    </group>
  )
}

// ─────────────────────────────────────────────
// GENERIC CHAPTER SECTION (chapters 1–5)
// ─────────────────────────────────────────────
function ChapterSection({ chapter, index, opacity }) {
  const chapterNum = String(index).padStart(2, '0')

  return (
    <group>
      {/* Chapter badge */}
      <Text
        font={FONT}
        position={[0, 3.6, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.5}
        fillOpacity={opacity * 0.65}
      >
        {`CHAPTER  ${chapterNum}`}
      </Text>

      {/* Main title */}
      <Text
        font={FONT}
        position={[0, 2.7, 0]}
        fontSize={0.55}
        color={COLORS.text}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.04}
        fillOpacity={opacity}
      >
        {chapter.title}
      </Text>

      {/* Subtitle */}
      {chapter.subtitle && (
        <Text
          font={FONT}
          position={[0, 1.95, 0]}
          fontSize={0.12}
          color={COLORS.accent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.22}
          fillOpacity={opacity * 0.85}
        >
          {chapter.subtitle}
        </Text>
      )}

      <Divider y={1.4} width={5} opacity={opacity} />

      {/* Body content */}
      {chapter.content && (
        <Text
          font={FONT}
          position={[0, 0, 0]}
          fontSize={0.145}
          color={COLORS.textMuted}
          anchorX="center"
          anchorY="middle"
          maxWidth={9}
          lineHeight={2.0}
          textAlign="center"
          fillOpacity={opacity * 0.9}
        >
          {chapter.content}
        </Text>
      )}
    </group>
  )
}

// ─────────────────────────────────────────────
// PROJECTS SECTION (z=-165)
// ─────────────────────────────────────────────
function ProjectsSection({ opacity }) {
  return (
    <group>
      <Text
        font={FONT}
        position={[0, 4.8, -3]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.5}
        fillOpacity={opacity * 0.65}
      >
        CHAPTER  06
      </Text>

      <Text
        font={FONT}
        position={[0, 4.0, -3]}
        fontSize={0.55}
        color={COLORS.text}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.04}
        fillOpacity={opacity}
      >
        The Work
      </Text>

      <Text
        font={FONT}
        position={[0, 3.2, -3]}
        fontSize={0.11}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.3}
        fillOpacity={opacity * 0.7}
      >
        FEATURED PROJECTS
      </Text>

      {PROJECTS.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          total={PROJECTS.length}
          opacity={opacity}
        />
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────
// PHILOSOPHY SECTION (z=-200)
// ─────────────────────────────────────────────
function PhilosophySection({ opacity }) {
  return (
    <group>
      <Text
        font={FONT}
        position={[0, 3.6, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.5}
        fillOpacity={opacity * 0.65}
      >
        CHAPTER  07
      </Text>

      <Text
        font={FONT}
        position={[0, 2.7, 0]}
        fontSize={0.55}
        color={COLORS.text}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.04}
        fillOpacity={opacity}
      >
        Philosophy
      </Text>

      <Divider y={2.0} width={5} opacity={opacity} />

      {/* Large decorative quote mark */}
      <Text
        font={FONT}
        position={[-4.2, 1.2, 0]}
        fontSize={2.5}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        fillOpacity={opacity * 0.08}
      >
        {'"'}
      </Text>

      <Text
        font={FONT}
        position={[0, 0, 0]}
        fontSize={0.16}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        maxWidth={9}
        lineHeight={2.2}
        textAlign="center"
        fillOpacity={opacity * 0.92}
        fontStyle="italic"
      >
        {`"Speed is respect.\nScalability is responsibility.\nClean architecture is longevity.\n\nBuild for today.\nDesign for tomorrow."`}
      </Text>

      <Divider y={-2.0} width={3} opacity={opacity} />

      <Text
        font={FONT}
        position={[0, -2.55, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.3}
        fillOpacity={opacity * 0.5}
      >
        — Kalim Laskar
      </Text>
    </group>
  )
}

// ─────────────────────────────────────────────
// CTA SECTION (z=-235)
// ─────────────────────────────────────────────
function CTASection({ opacity }) {
  return (
    <group>
      <Text
        font={FONT}
        position={[0, 3.6, 0]}
        fontSize={0.09}
        color={COLORS.accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.5}
        fillOpacity={opacity * 0.65}
      >
        CHAPTER  08
      </Text>

      <Text
        font={FONT}
        position={[0, 2.85, 0]}
        fontSize={0.155}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        maxWidth={10}
        textAlign="center"
        lineHeight={1.7}
        fillOpacity={opacity * 0.8}
      >
        Every system is part of something larger.
      </Text>

      <Text
        font={FONT}
        position={[0, 2.1, 0]}
        fontSize={0.14}
        color={COLORS.textMuted}
        anchorX="center"
        anchorY="middle"
        maxWidth={9}
        textAlign="center"
        lineHeight={1.7}
        fillOpacity={opacity * 0.75}
      >
        {`If you're building products that demand\nperformance, precision, and scalability —`}
      </Text>

      <Divider y={1.4} width={4} opacity={opacity} />

      <Float speed={1.8} floatIntensity={0.18} rotationIntensity={0}>
        <Text
          font={FONT}
          position={[0, 0.4, 0]}
          fontSize={0.38}
          color={COLORS.text}
          anchorX="center"
          anchorY="middle"
          maxWidth={9}
          textAlign="center"
          fillOpacity={opacity}
        >
          {`Let's architect\nthe next evolution.`}
        </Text>
      </Float>

      <Html position={[0, -1.8, 0]} center transform occlude={false}>
        <div style={{
          display: 'flex',
          gap: 14,
          flexWrap: 'wrap',
          justifyContent: 'center',
          opacity,
          transition: 'opacity 0.3s',
          pointerEvents: opacity > 0.3 ? 'auto' : 'none',
        }}>
          {[
            { label: 'GitHub',   href: 'https://github.com/kalimlaskar' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/kalimlaskar' },
            { label: 'Resume',   href: '/resume.pdf' },
            { label: 'Contact',  href: 'mailto:contact@kalimlaskar.com' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                padding: '11px 22px',
                background: 'rgba(122,162,255,0.08)',
                border: '1px solid rgba(122,162,255,0.28)',
                borderRadius: 8,
                color: '#ffffff',
                fontSize: 12,
                letterSpacing: '2px',
                textDecoration: 'none',
                fontFamily: 'Inter, system-ui, sans-serif',
                textTransform: 'uppercase',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                transition: 'all 0.25s ease',
                display: 'inline-block',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'rgba(122,162,255,0.18)'
                e.currentTarget.style.borderColor = 'rgba(122,162,255,0.55)'
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'rgba(122,162,255,0.08)'
                e.currentTarget.style.borderColor = 'rgba(122,162,255,0.28)'
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </Html>

      <Sparkles
        count={140}
        scale={[16, 10, 8]}
        size={2.5}
        speed={0.12}
        opacity={opacity * 0.28}
        color={COLORS.accent}
      />
    </group>
  )
}

// ─────────────────────────────────────────────
// MAIN CHAPTER CONTENT WRAPPER
// ─────────────────────────────────────────────
export default function ChapterContent({ chapter, index }) {
  const scrollProgress = useStore(state => state.scrollProgress)
  const lastChapterZ = CHAPTERS[CHAPTERS.length - 1].z

  const opacity = useMemo(() => {
    const targetCameraZ = scrollProgress * lastChapterZ
    const distance = Math.abs(targetCameraZ - chapter.z)
    return Math.max(0, 1 - distance / ANIMATION.fadeDistance)
  }, [scrollProgress, chapter.z, lastChapterZ])

  const isMiddleChapter = !['intro', 'projects', 'philosophy', 'cta'].includes(chapter.id)

  return (
    <group position={[0, 0, chapter.z]}>
      {chapter.id === 'intro'       && <HeroSection opacity={opacity} />}
      {chapter.id === 'projects'    && <ProjectsSection opacity={opacity} />}
      {chapter.id === 'philosophy'  && <PhilosophySection opacity={opacity} />}
      {chapter.id === 'cta'         && <CTASection opacity={opacity} />}
      {isMiddleChapter && (
        <ChapterSection chapter={chapter} index={index} opacity={opacity} />
      )}
    </group>
  )
}
