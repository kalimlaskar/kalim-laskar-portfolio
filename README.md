# Kalim Laskar - Interstellar Portfolio

An immersive, cinematic portfolio experience inspired by Interstellar. Built with React, Three.js (React Three Fiber), and Framer Motion.

![Portfolio Preview](preview.png)

## ✨ Features

### Visual Effects
- **GPU-instanced Starfield** - 5000+ stars with twinkle animations
- **Animated Nebula** - Shader-based gradient backgrounds
- **Particle Trails** - Scroll-triggered particle bursts
- **Warp Lines** - Speed lines during fast scrolling
- **Ambient Dust** - Floating atmospheric particles
- **Post-processing** - Bloom, Chromatic Aberration, Vignette, Film Grain, Scanlines

### Interactions
- **Cursor Glow** - Custom cursor with trail effect
- **Magnetic Buttons** - Elements that attract the cursor
- **Sound Effects** - Ambient space audio + interaction sounds
- **Smooth Scrolling** - Lenis-powered buttery scroll
- **Camera Movement** - Z-axis scroll through 3D space
- **Parallax** - Subtle mouse-based parallax on all elements

### Content
- **9 Chapter Journey** - Your career story in cinematic chapters
- **Floating Project Cards** - Interactive 3D glassmorphism cards
- **Navigation Dots** - Quick jump between chapters
- **Progress Indicator** - Visual scroll progress

## 🚀 Quick Start

```bash
# Clone or extract the project
cd interstellar-portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Scene.jsx           # Main 3D scene
│   ├── CameraController.jsx # Scroll-based camera
│   ├── Starfield.jsx       # GPU-instanced stars
│   ├── NebulaBackground.jsx # Animated nebula
│   ├── ChapterContent.jsx  # All chapter sections
│   ├── ProjectCard.jsx     # 3D project cards
│   ├── ParticleEffects.jsx # Scroll particles, dust, warp
│   ├── CursorEffects.jsx   # Custom cursor + trails
│   ├── UIOverlay.jsx       # Navigation + controls
│   └── LoadingScreen.jsx   # Loading animation
├── hooks/
│   └── useStore.js         # Zustand state management
├── utils/
│   ├── constants.js        # Colors, chapters, projects
│   └── AudioManager.js     # Sound system (Howler.js)
├── styles/
│   └── global.css          # Base styles
├── App.jsx                 # Main app component
└── main.jsx                # Entry point
```

## 🎨 Customization

### Colors
Edit `src/utils/constants.js`:
```javascript
export const COLORS = {
  background: '#050510',
  text: '#ffffff',
  textMuted: '#cfcfe8',
  accent: '#7aa2ff',      // Change accent color
  // ...
}
```

### Chapters
Edit the `CHAPTERS` array in `src/utils/constants.js`:
```javascript
export const CHAPTERS = [
  { 
    id: 'intro', 
    z: 0,                  // Z-position in 3D space
    title: 'Your Title',
    subtitle: 'Chapter X',
    content: 'Your content here'
  },
  // ...
]
```

### Projects
Edit the `PROJECTS` array:
```javascript
export const PROJECTS = [
  {
    id: 1,
    title: 'Project Name',
    tech: 'React, Node.js, MySQL',
    description: 'Project description',
    color: '#7aa2ff'
  },
  // ...
]
```

## 🎵 Audio

The portfolio includes:
- **Ambient Space Music** - Looping background track
- **Hover Sounds** - Subtle feedback on hover
- **Click Sounds** - Button interaction feedback
- **Transition Sounds** - Chapter change audio

Audio is muted by default. Click the sound icon (top-right) to enable.

To use custom audio, update URLs in `src/utils/AudioManager.js`.

## ⚡ Performance

### Optimizations Built-in
- Instanced geometry for stars (GPU rendering)
- Reduced particle count on mobile
- Lazy loading of heavy assets
- DPR capping at 1.5
- Reduced motion support

### For Better Performance
- Reduce `starCount` in constants
- Disable scanlines effect on mobile
- Lower post-processing intensity

## 🌐 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

WebGL 2.0 required.

## 📱 Mobile

- Touch-optimized scrolling
- Reduced particle effects
- Hidden cursor effects
- Responsive typography

## 🛠 Tech Stack

- **React 18** - UI framework
- **Three.js / R3F** - 3D rendering
- **@react-three/drei** - R3F helpers
- **@react-three/postprocessing** - Effects
- **Framer Motion** - Animations
- **Zustand** - State management
- **Lenis** - Smooth scrolling
- **Howler.js** - Audio
- **Vite** - Build tool
- **Tailwind CSS** - Styling

## 📄 License

MIT License - Feel free to use for your own portfolio!

## 🤝 Credits

Created for Kalim Laskar - Principal Web Developer

---

Built with ❤️ and cosmic ambition
