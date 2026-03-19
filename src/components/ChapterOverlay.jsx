import { useState, useRef } from 'react'
import useStore from '../hooks/useStore'
import { CHAPTERS, COLORS, PROJECTS, ANIMATION, SOCIAL_LINKS } from '../utils/constants'

const LAST_Z = CHAPTERS[CHAPTERS.length - 1].z // -235

function calcOpacity(scrollProgress, chapterZ) {
  const cam = scrollProgress * LAST_Z
  return Math.max(0, 1 - Math.abs(cam - chapterZ) / ANIMATION.fadeDistance)
}

// Shared glassmorphism card backdrop — lets nebula show through while keeping text readable
const GLASS = {
  background: 'rgba(5, 5, 20, 0.52)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  border: '1px solid rgba(122,162,255,0.10)',
  borderRadius: 24,
  padding: '44px 48px',
  boxShadow: '0 8px 64px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)',
}

// ─── Shared divider ───────────────────────────────────────────────────────────
function Divider({ style }) {
  return (
    <div style={{
      width: 64, height: 1,
      background: `${COLORS.accent}45`,
      margin: '28px auto',
      ...style,
    }} />
  )
}

// ─── Hero (intro, z=0) ────────────────────────────────────────────────────────
function HeroContent() {
  return (
    <div style={{ textAlign: 'center', maxWidth: 760, padding: '0 24px', userSelect: 'none' }}>
    <div style={{ ...GLASS, textAlign: 'center' }}>

      {/* Avatar */}
      <div style={{
        width: 110, height: 110, borderRadius: '50%',
        margin: '0 auto 32px',
        position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Rotating orbit ring */}
        <div style={{
          position: 'absolute', inset: -8,
          borderRadius: '50%',
          border: `1px solid ${COLORS.accent}55`,
          animation: 'avatar-orbit 8s linear infinite',
        }} />
        {/* Pulse ring */}
        <div style={{
          position: 'absolute', inset: -4,
          borderRadius: '50%',
          border: `1px solid ${COLORS.accent}35`,
          animation: 'avatar-pulse 2.5s ease-in-out infinite',
        }} />
        {/* Photo */}
        <img
          src="/avatar.jpg"
          alt="Kalim Laskar"
          style={{
            width: 110, height: 110, borderRadius: '50%',
            objectFit: 'cover',
            border: `2px solid ${COLORS.accent}80`,
            boxShadow: `0 0 32px ${COLORS.accent}45, 0 0 80px ${COLORS.accentGlow}18`,
            display: 'block',
          }}
        />
      </div>

      <div style={{
        fontSize: 10, letterSpacing: '0.5em', color: COLORS.accent,
        opacity: 0.6, marginBottom: 28, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        A Portfolio Experience
      </div>

      <div style={{
        fontSize: 'clamp(14px, 1.6vw, 18px)', color: COLORS.textMuted,
        letterSpacing: '0.06em', lineHeight: 1.9, marginBottom: 6,
        fontFamily: "'Inter', sans-serif",
      }}>
        In a universe of static pages…
      </div>
      <div style={{
        fontSize: 'clamp(14px, 1.6vw, 18px)', color: COLORS.textMuted,
        letterSpacing: '0.04em', lineHeight: 1.9, marginBottom: 32,
        fontFamily: "'Inter', sans-serif",
      }}>
        one developer chose to build systems that scale.
      </div>

      <Divider />

      <div style={{
        fontSize: 10, letterSpacing: '0.55em', color: COLORS.accent,
        opacity: 0.7, marginBottom: 18, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        This is the journey of
      </div>

      <h1 className="glitch-hero" style={{
        fontSize: 'clamp(44px, 7.5vw, 100px)',
        fontWeight: 300,
        letterSpacing: '0.14em',
        color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        textShadow: `0 0 80px ${COLORS.accent}55, 0 0 40px ${COLORS.accentGlow}25`,
        margin: '0 0 22px',
        lineHeight: 1.05,
      }}>
        KALIM LASKAR
      </h1>

      <div style={{
        fontSize: 'clamp(12px, 1.4vw, 16px)', color: COLORS.textMuted,
        letterSpacing: '0.18em', marginBottom: 10,
        fontFamily: "'Inter', sans-serif",
      }}>
        Principal Web Developer  ·  JavaScript &amp; CMS Expert
      </div>

      <div style={{
        fontSize: 11, letterSpacing: '0.3em', color: COLORS.accent,
        opacity: 0.6, marginBottom: 52, fontFamily: "'Inter', sans-serif",
      }}>
        Hyderabad, India
      </div>

      <div style={{
        fontSize: 10, letterSpacing: '0.45em', color: COLORS.textMuted,
        opacity: 0.28, fontFamily: "'Inter', sans-serif",
      }}>
        ↓ &nbsp; SCROLL TO EXPLORE
      </div>
    </div>  {/* /GLASS */}
    </div>
  )
}

// ─── Standard chapter (chapters 1–5) ─────────────────────────────────────────
function StandardChapterContent({ chapter, chapterNum }) {
  const num = String(chapterNum).padStart(2, '0')
  return (
    <div style={{ textAlign: 'center', maxWidth: 720, padding: '0 24px', userSelect: 'none' }}>
    <div style={{ ...GLASS, textAlign: 'center' }}>
      <div style={{
        fontSize: 10, letterSpacing: '0.55em', color: COLORS.accent,
        opacity: 0.55, marginBottom: 18, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        Chapter &nbsp; {num}
      </div>

      <h2 className="glitch" style={{
        fontSize: 'clamp(30px, 5vw, 60px)',
        fontWeight: 300,
        letterSpacing: '0.06em',
        color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        textShadow: `0 0 50px ${COLORS.accent}35`,
        margin: '0 0 14px',
        lineHeight: 1.15,
      }}>
        {chapter.title}
      </h2>

      {chapter.subtitle && (
        <div style={{
          fontSize: 11, letterSpacing: '0.3em', color: COLORS.accent,
          opacity: 0.8, marginBottom: 4, fontFamily: "'Inter', sans-serif",
          textTransform: 'uppercase',
        }}>
          {chapter.subtitle}
        </div>
      )}

      <Divider />

      {chapter.content && (
        <div style={{
          fontSize: 'clamp(14px, 1.55vw, 17px)',
          color: COLORS.textMuted,
          lineHeight: 2.3,
          letterSpacing: '0.025em',
          fontFamily: "'Inter', sans-serif",
          whiteSpace: 'pre-line',
          opacity: 0.9,
        }}>
          {chapter.content}
        </div>
      )}
    </div>  {/* /GLASS */}
    </div>
  )
}

// ─── Project card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, chapterOpacity }) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const rx = ((e.clientY - rect.top)  / rect.height - 0.5) * -14
    const ry = ((e.clientX - rect.left) / rect.width  - 0.5) *  14
    setTilt({ rx, ry })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={() => project.link && (window.location.href = project.link)}
      style={{
        background: hovered ? 'rgba(122,162,255,0.07)' : 'rgba(8,8,24,0.55)',
        border: `1px solid ${hovered ? project.color + '55' : 'rgba(122,162,255,0.12)'}`,
        borderRadius: 14,
        padding: '26px 30px',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        width: '100%',
        cursor: project.link ? 'pointer' : 'default',
        transform: `perspective(700px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovered ? -6 : 0}px)`,
        transition: hovered ? 'transform 0.08s ease, box-shadow 0.3s ease, border 0.3s ease' : 'all 0.45s ease',
        transformStyle: 'preserve-3d',
        boxShadow: hovered
          ? `0 0 44px ${project.color}22, 0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)`
          : '0 8px 32px rgba(0,0,0,0.2)',
        pointerEvents: chapterOpacity > 0.3 ? 'auto' : 'none',
        textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{
          width: 36, height: 2, background: project.color,
          borderRadius: 2,
          boxShadow: `0 0 14px ${project.color}70`,
        }} />
        {project.link && (
          <div style={{
            fontSize: 9, letterSpacing: '0.25em', color: project.color,
            border: `1px solid ${project.color}45`,
            borderRadius: 4, padding: '3px 8px',
            fontFamily: "'Inter', sans-serif",
            opacity: hovered ? 1 : 0.6,
            transition: 'opacity 0.25s',
          }}>
            LIVE ↗
          </div>
        )}
      </div>

      <div style={{
        fontSize: 'clamp(13px, 1.25vw, 15px)',
        fontWeight: 500, color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        marginBottom: 8, lineHeight: 1.45,
      }}>
        {project.title}
      </div>

      <div style={{
        fontSize: 10, letterSpacing: '0.22em', color: project.color,
        marginBottom: 14, fontFamily: "'Inter', sans-serif",
      }}>
        {project.tech}
      </div>

      <div style={{
        width: '100%', height: 1,
        background: `${project.color}22`, marginBottom: 14,
      }} />

      <div style={{
        fontSize: 12, color: COLORS.textMuted,
        lineHeight: 1.85, fontFamily: "'Inter', sans-serif", opacity: 0.85,
      }}>
        {project.description}
      </div>
    </div>
  )
}

// ─── Projects (z=-165) ───────────────────────────────────────────────────────
function ProjectsContent({ opacity }) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(i => (i - 1 + PROJECTS.length) % PROJECTS.length)
  const next = () => setCurrent(i => (i + 1) % PROJECTS.length)

  const ArrowBtn = ({ onClick, dir }) => {
    const [hov, setHov] = useState(false)
    return (
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          width: 40, height: 40,
          borderRadius: '50%',
          border: `1px solid ${hov ? COLORS.accent : `${COLORS.accent}35`}`,
          background: hov ? `${COLORS.accent}15` : 'rgba(0,0,0,0.3)',
          color: hov ? COLORS.accent : `${COLORS.accent}80`,
          fontSize: 16,
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s ease',
          boxShadow: hov ? `0 0 18px ${COLORS.accent}25` : 'none',
          flexShrink: 0,
          pointerEvents: opacity > 0.3 ? 'auto' : 'none',
        }}
      >
        {dir === 'prev' ? '←' : '→'}
      </button>
    )
  }

  return (
    <div style={{ textAlign: 'center', maxWidth: 760, width: '100%', padding: '0 24px', userSelect: 'none' }}>
    <div style={{ ...GLASS, textAlign: 'center', padding: '32px 40px' }}>

      <div style={{
        fontSize: 10, letterSpacing: '0.55em', color: COLORS.accent,
        opacity: 0.55, marginBottom: 8, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        Chapter &nbsp; 06
      </div>

      <h2 style={{
        fontSize: 'clamp(28px, 4vw, 52px)',
        fontWeight: 300, letterSpacing: '0.06em',
        color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        textShadow: `0 0 50px ${COLORS.accent}35`,
        margin: '0 0 4px',
      }}>
        The Work
      </h2>

      <div style={{
        fontSize: 10, letterSpacing: '0.45em', color: COLORS.accent,
        opacity: 0.65, marginBottom: 24, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        Featured Projects
      </div>

      {/* ── Slider ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <ArrowBtn onClick={prev} dir="prev" />

        {/* Track */}
        <div style={{ flex: 1, overflow: 'hidden', borderRadius: 12 }}>
          <div style={{
            display: 'flex',
            transform: `translateX(-${current * 100}%)`,
            transition: 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)',
          }}>
            {PROJECTS.map(project => (
              <div key={project.id} style={{ minWidth: '100%' }}>
                <ProjectCard project={project} chapterOpacity={opacity} />
              </div>
            ))}
          </div>
        </div>

        <ArrowBtn onClick={next} dir="next" />
      </div>

      {/* ── Dots ── */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
        {PROJECTS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? 24 : 8,
              height: 8,
              borderRadius: 4,
              border: 'none',
              background: i === current ? COLORS.accent : `${COLORS.accent}35`,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: i === current ? `0 0 10px ${COLORS.accent}` : 'none',
              padding: 0,
              pointerEvents: opacity > 0.3 ? 'auto' : 'none',
            }}
          />
        ))}
      </div>

      {/* ── Counter ── */}
      <div style={{
        marginTop: 12,
        fontSize: 9, letterSpacing: '0.3em', color: COLORS.accent,
        opacity: 0.4, fontFamily: 'monospace',
      }}>
        {String(current + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
      </div>

    </div>
    </div>
  )
}

// ─── Philosophy (z=-200) ─────────────────────────────────────────────────────
function PhilosophyContent() {
  return (
    <div style={{ textAlign: 'center', maxWidth: 600, padding: '0 24px', userSelect: 'none' }}>
    <div style={{ ...GLASS, textAlign: 'center' }}>
      <div style={{
        fontSize: 10, letterSpacing: '0.55em', color: COLORS.accent,
        opacity: 0.55, marginBottom: 18, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        Chapter &nbsp; 07
      </div>

      <h2 style={{
        fontSize: 'clamp(30px, 5vw, 56px)',
        fontWeight: 300, letterSpacing: '0.06em',
        color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        textShadow: `0 0 50px ${COLORS.accent}35`,
        margin: '0 0 28px',
      }}>
        Philosophy
      </h2>

      <Divider />

      {/* Decorative opening quote */}
      <div style={{
        fontSize: 'clamp(60px, 8vw, 100px)',
        color: COLORS.accent,
        opacity: 0.07,
        lineHeight: 0.6,
        marginBottom: 16,
        fontFamily: "'Space Grotesk', sans-serif",
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        &ldquo;
      </div>

      <blockquote style={{
        fontSize: 'clamp(15px, 1.7vw, 19px)',
        color: COLORS.textMuted,
        lineHeight: 2.3,
        letterSpacing: '0.02em',
        fontStyle: 'italic',
        fontFamily: "'Space Grotesk', sans-serif",
        margin: '0 0 28px',
        whiteSpace: 'pre-line',
      }}>
        {`"Speed is respect.\nScalability is responsibility.\nClean architecture is longevity.\n\nBuild for today.\nDesign for tomorrow."`}
      </blockquote>

      <div style={{
        width: 40, height: 1, background: `${COLORS.accent}30`,
        margin: '0 auto 16px',
      }} />

      <div style={{
        fontSize: 11, letterSpacing: '0.28em', color: COLORS.accent,
        opacity: 0.5, fontFamily: "'Inter', sans-serif",
      }}>
        — Kalim Laskar
      </div>
    </div>  {/* /GLASS */}
    </div>
  )
}

// ─── CTA button ───────────────────────────────────────────────────────────────
function CTAButton({ href, label, chapterOpacity }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '12px 26px',
        background: hovered ? 'rgba(122,162,255,0.14)' : 'rgba(122,162,255,0.07)',
        border: `1px solid ${hovered ? 'rgba(122,162,255,0.5)' : 'rgba(122,162,255,0.22)'}`,
        borderRadius: 8,
        color: COLORS.text,
        fontSize: 11,
        letterSpacing: '0.18em',
        textDecoration: 'none',
        fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        transition: 'all 0.25s ease',
        display: 'inline-block',
        boxShadow: hovered ? `0 0 22px rgba(122,162,255,0.14)` : 'none',
        pointerEvents: chapterOpacity > 0.3 ? 'auto' : 'none',
      }}
    >
      {label}
    </a>
  )
}

// ─── CTA (z=-235) ─────────────────────────────────────────────────────────────
function CTAContent({ opacity }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 700, padding: '0 24px', userSelect: 'none' }}>
    <div style={{ ...GLASS, textAlign: 'center' }}>
      <div style={{
        fontSize: 10, letterSpacing: '0.55em', color: COLORS.accent,
        opacity: 0.55, marginBottom: 22, fontFamily: "'Inter', sans-serif",
        textTransform: 'uppercase',
      }}>
        Chapter &nbsp; 08
      </div>

      <div style={{
        fontSize: 'clamp(14px, 1.6vw, 18px)', color: COLORS.textMuted,
        lineHeight: 1.95, marginBottom: 10, fontFamily: "'Inter', sans-serif",
      }}>
        Every system is part of something larger.
      </div>
      <div style={{
        fontSize: 'clamp(14px, 1.6vw, 18px)', color: COLORS.textMuted,
        lineHeight: 1.95, marginBottom: 36, fontFamily: "'Inter', sans-serif",
      }}>
        If you&apos;re building products that demand performance,<br />
        precision, and scalability —
      </div>

      <Divider />

      <h2 style={{
        fontSize: 'clamp(24px, 3.8vw, 48px)',
        fontWeight: 300,
        color: COLORS.text,
        fontFamily: "'Space Grotesk', sans-serif",
        textShadow: `0 0 50px ${COLORS.accent}45`,
        margin: '0 0 48px',
        lineHeight: 1.35,
      }}>
        Let&apos;s architect<br />the next evolution.
      </h2>

      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
        {[
          { label: 'GitHub',   href: SOCIAL_LINKS.github },
          { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
          { label: 'Resume',   href: SOCIAL_LINKS.resume },
          { label: 'Contact',  href: SOCIAL_LINKS.email },
        ].map(({ label, href }) => (
          <CTAButton key={label} href={href} label={label} chapterOpacity={opacity} />
        ))}
      </div>
    </div>  {/* /GLASS */}
    </div>
  )
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function ChapterOverlay() {
  const scrollProgress = useStore(state => state.scrollProgress)
  const cam = scrollProgress * LAST_Z

  // Find the SINGLE nearest chapter — only it gets opacity > 0
  let activeIndex = 0
  let minDist = Infinity
  for (let i = 0; i < CHAPTERS.length; i++) {
    const d = Math.abs(cam - CHAPTERS[i].z)
    if (d < minDist) { minDist = d; activeIndex = i }
  }
  const activeOpacity = Math.max(0, 1 - minDist / ANIMATION.fadeDistance)

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 10,
      pointerEvents: 'none',
      overflow: 'hidden',
    }}>
      {/* CSS keyframes */}
      <style>{`
        @keyframes avatar-orbit {
          from { transform: rotate(0deg);   }
          to   { transform: rotate(360deg); }
        }
        @keyframes avatar-pulse {
          0%, 100% { transform: scale(1);    opacity: 0.5; }
          50%       { transform: scale(1.12); opacity: 0.2; }
        }
        @keyframes hud-scan {
          0%   { top: -2px;   opacity: 0.55; }
          70%  { opacity: 0.55; }
          100% { top: 100%;  opacity: 0;    }
        }
        @keyframes hud-blink {
          0%, 100% { opacity: 0.7; }
          50%      { opacity: 0.2; }
        }
        @keyframes glitch {
          0%,89%,100% { transform: none; filter: none; color: inherit; }
          90%  { transform: skewX(-4deg) translateX(-3px); filter: blur(0.4px); color: #ff7aa2; }
          91%  { transform: skewX(3deg)  translateX(4px);  filter: none;        color: #7aa2ff; }
          92%  { transform: skewX(-2deg) translateX(-2px); filter: blur(0.2px); color: inherit; }
          93%  { transform: none; }
          94%  { transform: translateX(3px) skewX(1deg); filter: blur(0.3px); color: #a27aff; }
          95%,99% { transform: none; filter: none; color: inherit; }
        }
        .glitch { animation: glitch 9s ease-in-out infinite; display: inline-block; }
        .glitch-hero { animation: glitch 7s ease-in-out infinite; display: inline-block; }
      `}</style>

      {/* ── Futuristic HUD frame ───────────────────────────────────── */}

      {/* Corner bracket — top-left */}
      <div style={{ position: 'absolute', top: 28, left: 32, width: 28, height: 28,
        borderTop: `1px solid ${COLORS.accent}60`, borderLeft: `1px solid ${COLORS.accent}60`,
        pointerEvents: 'none' }} />

      {/* Corner bracket — top-right */}
      <div style={{ position: 'absolute', top: 28, right: 32, width: 28, height: 28,
        borderTop: `1px solid ${COLORS.accent}60`, borderRight: `1px solid ${COLORS.accent}60`,
        pointerEvents: 'none' }} />

      {/* Corner bracket — bottom-left */}
      <div style={{ position: 'absolute', bottom: 28, left: 32, width: 28, height: 28,
        borderBottom: `1px solid ${COLORS.accent}60`, borderLeft: `1px solid ${COLORS.accent}60`,
        pointerEvents: 'none' }} />

      {/* Corner bracket — bottom-right */}
      <div style={{ position: 'absolute', bottom: 28, right: 32, width: 28, height: 28,
        borderBottom: `1px solid ${COLORS.accent}60`, borderRight: `1px solid ${COLORS.accent}60`,
        pointerEvents: 'none' }} />

      {/* Top-left label */}
      <div style={{
        position: 'absolute', top: 34, left: 70,
        fontSize: 9, letterSpacing: '0.3em', color: COLORS.accent,
        opacity: 0.45, fontFamily: 'monospace',
        pointerEvents: 'none',
      }}>
        SYS://PORTFOLIO.EXE
      </div>

      {/* Top-right — chapter counter */}
      <div style={{
        position: 'absolute', top: 34, right: 70,
        fontSize: 9, letterSpacing: '0.28em', color: COLORS.accent,
        opacity: 0.45, fontFamily: 'monospace',
        pointerEvents: 'none',
      }}>
        CH.{String(activeIndex + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
      </div>

      {/* Bottom-left — coordinates */}
      <div style={{
        position: 'absolute', bottom: 34, left: 70,
        fontSize: 9, letterSpacing: '0.25em', color: COLORS.textMuted,
        opacity: 0.28, fontFamily: 'monospace',
        pointerEvents: 'none',
      }}>
        LAT 17.38°N · LON 78.49°E · ALT ∞
      </div>

      {/* Bottom-right — status */}
      <div style={{
        position: 'absolute', bottom: 34, right: 70,
        fontSize: 9, letterSpacing: '0.25em', color: COLORS.accent,
        opacity: 0.35, fontFamily: 'monospace',
        animation: 'hud-blink 2.4s ease-in-out infinite',
        pointerEvents: 'none',
      }}>
        ● ONLINE
      </div>

      {/* Scanline sweep */}
      <div style={{
        position: 'absolute', left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent 0%, ${COLORS.accent}30 30%, ${COLORS.accent}55 50%, ${COLORS.accent}30 70%, transparent 100%)`,
        animation: 'hud-scan 7s linear infinite',
        pointerEvents: 'none',
      }} />

      {CHAPTERS.map((chapter, i) => {
        const isActive = i === activeIndex
        const opacity  = isActive ? activeOpacity : 0

        // 3-D depth reveal: chapter content rises from slightly behind the screen
        const depth = (1 - opacity) * -70   // 0 when fully visible, -70px when invisible
        const tilt  = (1 - opacity) * 5     // slight X-axis tilt as chapter enters

        return (
          <div
            key={chapter.id}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity,
              transition: 'opacity 0.45s ease',
              pointerEvents: isActive && opacity > 0.15 ? 'auto' : 'none',
            }}
          >
            {/* Inner wrapper carries the 3D perspective transform */}
            <div style={{
              transform: `perspective(1100px) translateZ(${depth}px) rotateX(${tilt}deg)`,
              transition: 'transform 0.55s cubic-bezier(0.23, 1, 0.32, 1)',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}>
              {chapter.id === 'intro'      && <HeroContent />}
              {chapter.id === 'projects'   && <ProjectsContent opacity={opacity} />}
              {chapter.id === 'philosophy' && <PhilosophyContent />}
              {chapter.id === 'cta'        && <CTAContent opacity={opacity} />}
              {!['intro', 'projects', 'philosophy', 'cta'].includes(chapter.id) && (
                <StandardChapterContent chapter={chapter} chapterNum={i} />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
