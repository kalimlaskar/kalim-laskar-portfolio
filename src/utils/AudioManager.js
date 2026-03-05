import { useEffect, useRef, useCallback } from 'react'
import useStore from '../hooks/useStore'

// ---------------------------------------------------------------------------
// AudioManager — uses Web Audio API only (no external CDN required)
// ---------------------------------------------------------------------------
class AudioManager {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.oscillators = []
    this.ambientPlaying = false
    this.initialized = false
  }

  init() {
    if (this.initialized) return
    this.ctx = new (window.AudioContext || window.webkitAudioContext)()
    this.initialized = true
  }

  _buildDrone() {
    if (!this.ctx) return
    const ctx = this.ctx

    this.masterGain = ctx.createGain()
    this.masterGain.gain.value = 0
    this.masterGain.connect(ctx.destination)

    // Low-pass filter for warmth
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 400
    filter.Q.value = 1.5
    filter.connect(this.masterGain)

    // Drone frequencies — deep space ambient feel
    const layers = [
      { freq: 40,  type: 'sine',     gain: 0.35 },
      { freq: 80,  type: 'sine',     gain: 0.20 },
      { freq: 60,  type: 'triangle', gain: 0.15 },
      { freq: 120, type: 'sine',     gain: 0.10 },
      { freq: 55,  type: 'triangle', gain: 0.12 },
    ]

    this.oscillators = layers.map(({ freq, type, gain: g }) => {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()

      osc.type = type
      osc.frequency.value = freq
      osc.detune.value = (Math.random() - 0.5) * 8  // slight detune for richness

      oscGain.gain.value = g / layers.length

      osc.connect(oscGain)
      oscGain.connect(filter)
      osc.start()

      return osc
    })
  }

  playAmbient() {
    this.init()
    if (this.ambientPlaying) return

    if (!this.masterGain) this._buildDrone()

    if (this.ctx.state === 'suspended') this.ctx.resume()

    const t = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(t)
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, t)
    this.masterGain.gain.linearRampToValueAtTime(0.28, t + 2.5)
    this.ambientPlaying = true
  }

  stopAmbient() {
    if (!this.masterGain || !this.ctx) return
    const t = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(t)
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, t)
    this.masterGain.gain.linearRampToValueAtTime(0, t + 1.2)
    this.ambientPlaying = false
  }

  toggleAmbient() {
    if (this.ambientPlaying) {
      this.stopAmbient()
    } else {
      this.playAmbient()
    }
    return this.ambientPlaying
  }

  playSound(name) {
    if (!this.initialized || !this.ctx) return
    if (this.ctx.state === 'suspended') return

    const ctx = this.ctx
    const t = ctx.currentTime

    const configs = {
      click:      { freq: 900,  endFreq: 450,  dur: 0.06, vol: 0.12 },
      hover:      { freq: 660,  endFreq: 550,  dur: 0.04, vol: 0.06 },
      whoosh:     { freq: 300,  endFreq: 80,   dur: 0.18, vol: 0.09 },
      transition: { freq: 520,  endFreq: 780,  dur: 0.22, vol: 0.07 },
    }

    const cfg = configs[name] || configs.click

    const osc  = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(cfg.freq, t)
    osc.frequency.exponentialRampToValueAtTime(cfg.endFreq, t + cfg.dur)

    gain.gain.setValueAtTime(cfg.vol, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + cfg.dur)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(t)
    osc.stop(t + cfg.dur)
  }

  setMasterVolume(vol) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.value = this.ambientPlaying ? vol * 0.28 : 0
    }
  }
}

// Singleton
export const audioManager = new AudioManager()

// ---------------------------------------------------------------------------
// React hook
// ---------------------------------------------------------------------------
export function useAudio() {
  const audioEnabled = useStore(state => state.audioEnabled)
  const toggleAudio  = useStore(state => state.toggleAudio)

  const initAudio = useCallback(() => { audioManager.init() }, [])

  const toggle = useCallback(() => {
    audioManager.init()
    const isPlaying = audioManager.toggleAmbient()
    toggleAudio()
    return isPlaying
  }, [toggleAudio])

  const playSound = useCallback((name) => {
    if (audioEnabled) audioManager.playSound(name)
  }, [audioEnabled])

  useEffect(() => {
    if (audioEnabled) {
      audioManager.playAmbient()
    } else {
      audioManager.stopAmbient()
    }
  }, [audioEnabled])

  return { toggle, playSound, initAudio, audioEnabled }
}

// ---------------------------------------------------------------------------
// Chapter transition sound effect component
// ---------------------------------------------------------------------------
export function ChapterSoundEffect() {
  const scrollProgress = useStore(state => state.scrollProgress)
  const audioEnabled   = useStore(state => state.audioEnabled)
  const lastChapter    = useRef(0)

  useEffect(() => {
    const current = Math.floor(scrollProgress * 9)
    if (current !== lastChapter.current && audioEnabled) {
      audioManager.playSound('transition')
      lastChapter.current = current
    }
  }, [scrollProgress, audioEnabled])

  return null
}

export default audioManager
