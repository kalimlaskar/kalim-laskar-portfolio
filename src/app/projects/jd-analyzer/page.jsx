'use client';

import { useState } from 'react';

// ─── Portfolio design tokens ───────────────────────────────────────────────────
const C = {
  bg: '#050510',
  text: '#ffffff',
  textMuted: '#cfcfe8',
  accent: '#7aa2ff',
  accentGlow: '#4a7fff',
  nebulaPurple: '#1a0a3e',
  success: '#7affaa',
  warning: '#ffaa7a',
  error: '#ff7a7a',
};

const GLASS = {
  background: 'rgba(5, 5, 20, 0.52)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  border: '1px solid rgba(122,162,255,0.10)',
  borderRadius: 24,
  padding: '40px 44px',
  boxShadow: '0 8px 64px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)',
};

const SYSTEM_PROMPT =
  'You are a senior tech recruiter and career coach. Analyze the Job Description and candidate skills. Respond ONLY in valid JSON with keys: match_score, matched_skills (max 8), skill_gaps (max 6), keywords (max 10), resume_tips (3-4 items), summary. No markdown, no preamble, raw JSON only.';

// ─── Helpers ───────────────────────────────────────────────────────────────────
function scoreStyle(score) {
  if (score >= 70) return { ring: C.success, text: C.success };
  if (score >= 45) return { ring: C.warning, text: C.warning };
  return { ring: C.error, text: C.error };
}

// ─── Micro-components ──────────────────────────────────────────────────────────
function Divider() {
  return (
    <div style={{
      width: 48, height: 1,
      background: `${C.accent}45`,
      margin: '24px auto',
    }} />
  );
}

function Label({ children }) {
  return (
    <div style={{
      fontSize: 9,
      letterSpacing: '0.45em',
      textTransform: 'uppercase',
      color: C.accent,
      opacity: 0.55,
      marginBottom: 14,
      fontFamily: "'Inter', sans-serif",
    }}>
      {children}
    </div>
  );
}

function Tag({ label, color }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: 6,
      border: `1px solid ${color}45`,
      background: `${color}0e`,
      color,
      fontSize: 10,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      fontFamily: "'Inter', sans-serif",
      whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  );
}

function Spinner() {
  return (
    <span style={{
      display: 'inline-block',
      width: 16, height: 16,
      border: `1.5px solid rgba(122,162,255,0.25)`,
      borderTopColor: C.accent,
      borderRadius: '50%',
      animation: 'jda-spin 0.65s linear infinite',
      verticalAlign: 'middle',
      marginRight: 10,
    }} />
  );
}

// ─── Textarea with portfolio style ────────────────────────────────────────────
function Field({ label, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <Label>{label}</Label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          minHeight: 196,
          background: 'rgba(0,0,0,0.35)',
          border: `1px solid ${focused ? `${C.accent}55` : 'rgba(122,162,255,0.12)'}`,
          borderRadius: 12,
          color: C.textMuted,
          fontFamily: "'Inter', sans-serif",
          fontSize: 13,
          lineHeight: 1.7,
          padding: '14px 16px',
          resize: 'vertical',
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border-color 0.25s',
          boxShadow: focused ? `0 0 20px ${C.accent}10` : 'none',
        }}
      />
    </div>
  );
}

// ─── Results ──────────────────────────────────────────────────────────────────
function Results({ data, visible }) {
  const sc = scoreStyle(data.match_score);

  const sectionStyle = {
    marginBottom: 28,
  };

  return (
    <div style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'perspective(1100px) translateZ(0px)' : 'perspective(1100px) translateZ(-40px)',
      transition: 'opacity 0.55s ease, transform 0.55s cubic-bezier(0.23,1,0.32,1)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    }}>

      {/* ── Score + Summary ── */}
      <div style={{ ...GLASS, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 32, alignItems: 'center' }}>
        {/* Score orb */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{
            width: 104, height: 104,
            borderRadius: '50%',
            border: `1.5px solid ${sc.ring}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: `radial-gradient(circle, ${sc.ring}18 0%, transparent 70%)`,
            boxShadow: `0 0 32px ${sc.ring}30`,
            animation: 'jda-orbit 8s linear infinite',
          }}>
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 300,
              fontSize: 32,
              color: sc.text,
              lineHeight: 1,
              textShadow: `0 0 24px ${sc.ring}`,
            }}>
              {data.match_score}
            </span>
            <span style={{
              fontSize: 8,
              letterSpacing: '0.4em',
              color: sc.ring,
              textTransform: 'uppercase',
              fontFamily: "'Inter', sans-serif",
              opacity: 0.8,
              marginTop: 4,
            }}>
              Match
            </span>
          </div>
        </div>

        {/* Summary */}
        <div>
          <Label>Overall Assessment</Label>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            lineHeight: 1.85,
            color: C.textMuted,
            margin: 0,
          }}>
            {data.summary}
          </p>
        </div>
      </div>

      {/* ── Matched + Gaps ── */}
      <div style={{ ...GLASS, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        <div style={sectionStyle}>
          <Label>Matched Skills</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {data.matched_skills.map(s => <Tag key={s} label={s} color={C.success} />)}
          </div>
        </div>
        <div style={sectionStyle}>
          <Label>Skill Gaps</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {data.skill_gaps.map(s => <Tag key={s} label={s} color={C.error} />)}
          </div>
        </div>
      </div>

      {/* ── Keywords ── */}
      <div style={GLASS}>
        <Label>ATS Keywords</Label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {data.keywords.map(k => <Tag key={k} label={k} color={C.accent} />)}
        </div>
      </div>

      {/* ── Resume Tips ── */}
      <div style={GLASS}>
        <Label>Resume Tips</Label>
        {data.resume_tips.map((tip, i) => (
          <div key={i} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
            marginBottom: i < data.resume_tips.length - 1 ? 14 : 0,
          }}>
            <span style={{
              color: C.accent, fontFamily: 'monospace', fontSize: 11,
              marginTop: 3, flexShrink: 0, opacity: 0.7,
            }}>→</span>
            <span style={{
              fontFamily: "'Inter', sans-serif", fontSize: 13,
              lineHeight: 1.75, color: C.textMuted,
            }}>
              {tip}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

// ─── Back button ──────────────────────────────────────────────────────────────
function BackButton() {
  const [hov, setHov] = useState(false);
  return (
    <a
      href="/"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: 'fixed',
        top: 20,
        left: 20,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 16px',
        borderRadius: 8,
        border: `1px solid ${hov ? `${C.accent}70` : `${C.accent}28`}`,
        background: hov ? `${C.accent}12` : 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(12px)',
        color: hov ? C.accent : `${C.accent}80`,
        fontFamily: "'Inter', sans-serif",
        fontSize: 10,
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        textDecoration: 'none',
        transition: 'all 0.2s ease',
        boxShadow: hov ? `0 0 20px ${C.accent}18` : 'none',
      }}
    >
      <span style={{ fontSize: 12, lineHeight: 1 }}>←</span>
      Portfolio
    </a>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function JDAnalyzerPage() {
  const [jd, setJd] = useState('');
  const [skills, setSkills] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);

  const [btnHover, setBtnHover] = useState(false);

  const ready = jd.trim().length > 0 && skills.trim().length > 0 && !loading;

  async function analyze() {
    if (!ready) return;
    setLoading(true);
    setError('');
    setResult(null);
    setVisible(false);

    const userMsg = `Job Description:\n${jd}\n\nCandidate Skills / Resume:\n${skills}`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: SYSTEM_PROMPT + '\n\n' + userMsg }] }],
          }),
        }
      );

      if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);

      const data = await res.json();
      const raw = data.candidates[0].content.parts[0].text;
      const parsed = JSON.parse(raw);
      setResult(parsed);
      setTimeout(() => setVisible(true), 50);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500&family=Inter:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes jda-spin   { to { transform: rotate(360deg); } }
        @keyframes jda-scan   { 0% { top: -2px; opacity: .5; } 70% { opacity: .5; } 100% { top: 100%; opacity: 0; } }
        @keyframes jda-blink  { 0%,100% { opacity:.7; } 50% { opacity:.2; } }
        @keyframes jda-orbit  { from { box-shadow: 0 0 32px var(--ring,#7aa2ff30), 4px 0 18px var(--ring,#7aa2ff18); } to { box-shadow: 0 0 32px var(--ring,#7aa2ff30), -4px 0 18px var(--ring,#7aa2ff18); } }
        @keyframes jda-fadein { from { opacity:0; transform:translateY(-6px); } to { opacity:.55; transform:translateY(0); } }
        textarea::placeholder { color: rgba(207,207,232,0.22); }
      `}</style>

      <div style={{
        minHeight: '100vh',
        background: C.bg,
        color: C.text,
        fontFamily: "'Inter', sans-serif",
        padding: '56px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* ── Nebula ambient glow ── */}
        <div style={{
          position: 'fixed', top: '10%', left: '50%',
          transform: 'translateX(-50%)',
          width: 700, height: 400,
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${C.nebulaPurple}80 0%, ${C.accentGlow}18 40%, transparent 70%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }} />

        {/* ── HUD corners ── */}
        {[
          { top: 24, left: 28, borderTop: 1, borderLeft: 1 },
          { top: 24, right: 28, borderTop: 1, borderRight: 1 },
          { bottom: 24, left: 28, borderBottom: 1, borderLeft: 1 },
          { bottom: 24, right: 28, borderBottom: 1, borderRight: 1 },
        ].map((pos, i) => (
          <div key={i} style={{
            position: 'fixed',
            width: 22, height: 22,
            borderStyle: 'solid',
            borderColor: `${C.accent}55`,
            borderWidth: 0,
            borderTopWidth: pos.borderTop || 0,
            borderLeftWidth: pos.borderLeft || 0,
            borderRightWidth: pos.borderRight || 0,
            borderBottomWidth: pos.borderBottom || 0,
            pointerEvents: 'none',
            zIndex: 50,
            ...pos,
          }} />
        ))}

        {/* ── Back button ── */}
        <BackButton />

        {/* ── HUD labels ── */}
        <div style={{
          position: 'fixed', top: 30, left: 60,
          fontSize: 9, letterSpacing: '0.3em', color: C.accent,
          opacity: 0.4, fontFamily: 'monospace', pointerEvents: 'none', zIndex: 50,
        }}>
          SYS://JD-ANALYZER.EXE
        </div>
        <div style={{
          position: 'fixed', top: 30, right: 60,
          fontSize: 9, letterSpacing: '0.28em', color: C.accent,
          opacity: 0.4, fontFamily: 'monospace', pointerEvents: 'none', zIndex: 50,
          animation: 'jda-blink 2.4s ease-in-out infinite',
        }}>
          ● ONLINE
        </div>
        <div style={{
          position: 'fixed', bottom: 30, left: 60,
          fontSize: 9, letterSpacing: '0.25em', color: C.textMuted,
          opacity: 0.25, fontFamily: 'monospace', pointerEvents: 'none', zIndex: 50,
        }}>
          POWERED BY GEMINI · gemini-2.5-flash
        </div>
        <div style={{
          position: 'fixed', bottom: 30, right: 60,
          fontSize: 9, letterSpacing: '0.25em', color: C.textMuted,
          opacity: 0.22, fontFamily: 'monospace', pointerEvents: 'none', zIndex: 50,
        }}>
          V 1.0.0
        </div>

        {/* ── Scanline ── */}
        <div style={{
          position: 'fixed', left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent 0%, ${C.accent}28 30%, ${C.accent}50 50%, ${C.accent}28 70%, transparent 100%)`,
          animation: 'jda-scan 7s linear infinite',
          pointerEvents: 'none', zIndex: 50,
        }} />

        {/* ── Content ── */}
        <div style={{ maxWidth: 860, margin: '0 auto', position: 'relative', zIndex: 10 }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{
              fontSize: 9, letterSpacing: '0.55em', color: C.accent,
              opacity: 0.55, marginBottom: 20, fontFamily: "'Inter', sans-serif",
              textTransform: 'uppercase',
              animation: 'jda-fadein 1.2s ease forwards',
            }}>
              A Portfolio Tool
            </div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 300,
              fontSize: 'clamp(36px, 6vw, 72px)',
              letterSpacing: '0.08em',
              color: C.text,
              textShadow: `0 0 80px ${C.accent}55, 0 0 40px ${C.accentGlow}25`,
              lineHeight: 1.05,
              marginBottom: 16,
            }}>
              JD ANALYZER
            </h1>
            <Divider />
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              color: C.textMuted,
              letterSpacing: '0.04em',
              lineHeight: 1.8,
              opacity: 0.75,
            }}>
              Paste a job description and your skills.<br />
              Get an instant match report powered by Claude.
            </p>
          </div>

          {/* Input panels */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 16,
            marginBottom: 16,
          }}>
            <div style={GLASS}>
              <Field
                label="Job Description"
                value={jd}
                onChange={setJd}
                placeholder="Paste the full job posting here…"
              />
            </div>
            <div style={GLASS}>
              <Field
                label="Your Skills / Resume"
                value={skills}
                onChange={setSkills}
                placeholder="Paste your skills, experience, or resume text…"
              />
            </div>
          </div>

          {/* Analyze button */}
          <button
            onClick={analyze}
            disabled={!ready}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              width: '100%',
              padding: '14px 28px',
              background: ready && btnHover
                ? 'rgba(122,162,255,0.14)'
                : ready
                  ? 'rgba(122,162,255,0.08)'
                  : 'rgba(122,162,255,0.03)',
              border: `1px solid ${ready
                ? btnHover ? `${C.accent}70` : `${C.accent}35`
                : 'rgba(122,162,255,0.10)'}`,
              borderRadius: 12,
              color: ready ? C.text : `${C.textMuted}55`,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 400,
              fontSize: 13,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              cursor: ready ? 'pointer' : 'not-allowed',
              transition: 'all 0.25s ease',
              boxShadow: ready && btnHover ? `0 0 28px ${C.accent}18` : 'none',
              backdropFilter: 'blur(8px)',
              marginBottom: 20,
            }}
          >
            {loading && <Spinner />}
            {loading ? 'Analyzing…' : 'Analyze Match'}
          </button>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(255,122,122,0.07)',
              border: `1px solid ${C.error}35`,
              borderRadius: 12,
              padding: '12px 18px',
              color: C.error,
              fontSize: 12,
              fontFamily: 'monospace',
              letterSpacing: '0.06em',
              marginBottom: 20,
            }}>
              ERR: {error}
            </div>
          )}

          {/* Results */}
          {result && (
            <Results data={result} visible={visible} />
          )}

        </div>
      </div>
    </>
  );
}
