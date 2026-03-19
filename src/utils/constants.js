// Color palette - Interstellar inspired
export const COLORS = {
  background: '#050510',
  text: '#ffffff',
  textMuted: '#cfcfe8',
  accent: '#7aa2ff',
  accentGlow: '#4a7fff',
  accentDark: '#3a5fcf',
  nebulaPurple: '#1a0a3e',
  nebulaBlue: '#0a0a2e',
  success: '#7affaa',
  warning: '#ffaa7a',
  error: '#ff7a7a',
}

// Chapter definitions with Z-depth positions in 3D space
export const CHAPTERS = [
  { 
    id: 'intro', 
    z: 0, 
    title: '', 
    subtitle: '',
    content: null 
  },
  { 
    id: 'foundation', 
    z: -25, 
    title: 'The Foundation', 
    subtitle: 'Chapter 1',
    content: 'Electrical & Electronics Engineering background.\nA shift from circuits to code.\nPrecision. Systems thinking. The beginning.'
  },
  { 
    id: 'first-deploy', 
    z: -50, 
    title: 'The First Deploy', 
    subtitle: 'Chapter 2 — WanderGateway',
    content: 'PHP, MySQL, SEO foundations.\nLearning structure and resilience.\nThe first taste of building for the web.'
  },
  { 
    id: 'evolution', 
    z: -75, 
    title: 'Full Stack Evolution', 
    subtitle: 'Chapter 3 — Macaw Digital',
    content: 'React interfaces + PHP backend.\nPerformance optimization focus.\nCross-browser resilience.'
  },
  { 
    id: 'interface', 
    z: -100, 
    title: 'The Interface Era', 
    subtitle: 'Chapter 4 — Camp K12',
    content: 'Next.js frontend architecture.\nEducational platform performance.\nEngagement at scale.'
  },
  { 
    id: 'leadership', 
    z: -130, 
    title: 'Scale & Leadership', 
    subtitle: 'Chapter 5 — HighRadius',
    content: 'From Web Developer II to Principal Web Developer.\nArchitecting scalable web systems.\nLeading cross-functional teams.\nSEO strategy implementation.\nMentorship and architectural reviews.'
  },
  { 
    id: 'projects', 
    z: -165, 
    title: 'The Work', 
    subtitle: 'Featured Projects',
    content: null 
  },
  { 
    id: 'philosophy', 
    z: -200, 
    title: 'Philosophy', 
    subtitle: '',
    content: '"Speed is respect.\nScalability is responsibility.\nClean architecture is longevity.\n\nBuild for today.\nDesign for tomorrow."'
  },
  { 
    id: 'cta', 
    z: -235, 
    title: '', 
    subtitle: '',
    content: null 
  }
]

// Project data
export const PROJECTS = [
  {
    id: 1,
    title: 'AI Marketing Intelligence Engine',
    tech: 'React, Node.js, MySQL',
    description: 'Transforms organic and paid social media data into actionable insights. Full-stack intelligence layer with dynamic visual analytics.',
    color: '#7aa2ff'
  },
  {
    id: 2,
    title: 'Web Intelligence Reporting System',
    tech: 'React, PHP, MySQL',
    description: 'Enterprise dashboard mapping full website ecosystem. Core Web Vitals monitoring. Performance flagging for underperforming pages.',
    color: '#a27aff'
  },
  {
    id: 3,
    title: 'Intelligent SEO Interlinking Engine',
    tech: 'WordPress, PHP, SEO Automation',
    description: 'Automated contextual keyword interlinking system. Bulk hyperlink management. Scalable SEO infrastructure tool.',
    color: '#7affaa'
  },
  {
    id: 4,
    title: 'AI Landing Page Generation Engine',
    tech: 'AI, React, Automation',
    description: 'Generates thousands of structured comparison landing pages from CSV input. Scalable SEO growth automation system.',
    color: '#ff7aa2'
  },
  {
    id: 5,
    title: 'JD Analyzer',
    tech: 'React, Gemini API, Vite',
    description: 'AI-powered job description analyzer. Match score, skill gaps, ATS keywords, and resume tips — instantly.',
    color: '#7affaa',
    link: '/projects/jd-analyzer'
  }
]

// Social links
export const SOCIAL_LINKS = {
  github:   'https://github.com/kalimlaskar/',
  linkedin: 'https://www.linkedin.com/in/kalimlaskar/',
  resume:   '/Kalim-Laskar-%20Resume.pdf',
  email:    'mailto:kalim007mailbox@gmail.com',
}

// Animation config
export const ANIMATION = {
  cameraLerp: 0.05,
  parallaxIntensity: 0.5,
  fadeDistance: 40,
  starCount: 5000,
  mobileStarCount: 1500
}
