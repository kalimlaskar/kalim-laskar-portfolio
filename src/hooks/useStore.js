import { create } from 'zustand'
import { CHAPTERS } from '../utils/constants'

const useStore = create((set, get) => ({
  // Scroll state
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),

  // Current chapter computed from scroll
  getCurrentChapter: () => {
    const progress = get().scrollProgress
    const index = Math.min(
      Math.floor(progress * CHAPTERS.length),
      CHAPTERS.length - 1
    )
    return { chapter: CHAPTERS[index], index }
  },

  // Audio state
  audioEnabled: false,
  audioReady: false,
  toggleAudio: () => set(state => ({ audioEnabled: !state.audioEnabled })),
  setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
  setAudioReady: (ready) => set({ audioReady: ready }),

  // Loading state
  isLoaded: false,
  setLoaded: (loaded) => set({ isLoaded: loaded }),

  // Interaction state
  hasInteracted: false,
  setHasInteracted: (interacted) => set({ hasInteracted: interacted }),

  // UI state
  menuOpen: false,
  toggleMenu: () => set(state => ({ menuOpen: !state.menuOpen })),
  
  // Modal state for project details
  selectedProject: null,
  setSelectedProject: (project) => set({ selectedProject: project }),

  // Camera Z position (updated every frame by CameraController)
  cameraZ: 10,
  setCameraZ: (z) => set({ cameraZ: z }),

  // Mouse position for parallax
  mousePosition: { x: 0, y: 0 },
  setMousePosition: (x, y) => set({ mousePosition: { x, y } }),

  // Reduced motion preference
  prefersReducedMotion: false,
  setPrefersReducedMotion: (prefers) => set({ prefersReducedMotion: prefers }),

  // Device detection
  isMobile: false,
  setIsMobile: (mobile) => set({ isMobile: mobile }),

  // Hover states
  hoveredElement: null,
  setHoveredElement: (element) => set({ hoveredElement: element }),
}))

export default useStore
