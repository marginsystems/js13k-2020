// Procedural Web Audio island ambiance (ocean surf, sea breeze, cave acoustics) & tactile SFX
// Zero external audio assets; routes to ctx.destination so OWA platform audio controls work seamlessly.

let ctx: AudioContext | null = null
let master: GainNode | null = null
let surfGain: GainNode | null = null
let surfFilter: BiquadFilterNode | null = null
let windGain: GainNode | null = null
let windFilter: BiquadFilterNode | null = null
let rumbleGain: GainNode | null = null
let noiseBuffer: AudioBuffer | null = null
let brownBuffer: AudioBuffer | null = null

let enabled = true
let volume = 0.5
let running = false
let startedBeds = false

let stepAccum = 0
let lastPosX = 0
let lastPosZ = 0
let posInit = false
let stepFoot = 0

const ensureCtx = (): AudioContext | null => {
  if (!ctx) {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext
    if (!AC) return null
    ctx = new AC() as AudioContext
    master = ctx.createGain()
    master.gain.value = enabled ? volume * 0.65 : 0
    master.connect(ctx.destination)

    // Pre-generate 3s white noise & brown noise buffers for surf, wind, footsteps, and rumble
    const sr = ctx.sampleRate
    const len = sr * 3
    noiseBuffer = ctx.createBuffer(1, len, sr)
    brownBuffer = ctx.createBuffer(1, len, sr)
    const wData = noiseBuffer.getChannelData(0)
    const bData = brownBuffer.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1
      wData[i] = white
      lastOut = (lastOut + 0.02 * white) / 1.02
      bData[i] = Math.max(-1, Math.min(1, lastOut * 3.2))
    }
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
  return ctx
}

const startAmbientBeds = () => {
  if (startedBeds) return
  const c = ensureCtx()
  if (!c || !master || !brownBuffer || !noiseBuffer) return
  startedBeds = true

  // 1. Ocean surf bed (lowpass-filtered brown noise)
  const surfSrc = c.createBufferSource()
  surfSrc.buffer = brownBuffer
  surfSrc.loop = true
  surfFilter = c.createBiquadFilter()
  surfFilter.type = 'lowpass'
  surfFilter.frequency.value = 340
  surfGain = c.createGain()
  surfGain.gain.value = 0
  surfSrc.connect(surfFilter)
  surfFilter.connect(surfGain)
  surfGain.connect(master)
  surfSrc.start()

  // 2. Island breeze bed (soft airy bandpass noise)
  const windSrc = c.createBufferSource()
  windSrc.buffer = noiseBuffer
  windSrc.loop = true
  windFilter = c.createBiquadFilter()
  windFilter.type = 'bandpass'
  windFilter.frequency.value = 540
  windFilter.Q.value = 2.6
  windGain = c.createGain()
  windGain.gain.value = 0
  windSrc.connect(windFilter)
  windFilter.connect(windGain)
  windGain.connect(master)
  windSrc.start()

  // 3. Stone/machinery rumble bed (rises smoothly while RUMBLING is active)
  const rumSrc = c.createBufferSource()
  rumSrc.buffer = brownBuffer
  rumSrc.loop = true
  const rumFilter = c.createBiquadFilter()
  rumFilter.type = 'lowpass'
  rumFilter.frequency.value = 115
  rumbleGain = c.createGain()
  rumbleGain.gain.value = 0
  rumSrc.connect(rumFilter)
  rumFilter.connect(rumbleGain)
  rumbleGain.connect(master)
  rumSrc.start()
}

const playTone = (
  f0: number,
  f1: number,
  dur: number,
  type: OscillatorType,
  vol: number,
  delay = 0
) => {
  if (!enabled) return
  const c = ensureCtx()
  if (!c || !master) return
  const t = c.currentTime + delay
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(Math.max(30, f0), t)
  if (f1 !== f0) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur)
  }
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  osc.connect(g)
  g.connect(master)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

const playNoiseBurst = (
  dur: number,
  freq: number,
  filterType: BiquadFilterType,
  q: number,
  vol: number,
  useBrown = false,
  delay = 0
) => {
  if (!enabled) return
  const c = ensureCtx()
  if (!c || !master || !noiseBuffer || !brownBuffer) return
  const t = c.currentTime + delay
  const src = c.createBufferSource()
  src.buffer = useBrown ? brownBuffer : noiseBuffer
  const f = c.createBiquadFilter()
  f.type = filterType
  f.frequency.setValueAtTime(freq, t)
  f.Q.setValueAtTime(q, t)
  const g = c.createGain()
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  src.connect(f)
  f.connect(g)
  g.connect(master)
  const offset = Math.random() * 2.2
  src.start(t, offset, dur + 0.02)
}

export const resumeAmbiance = () => {
  running = true
  startAmbientBeds()
  const c = ensureCtx()
  if (c && master) {
    master.gain.setTargetAtTime(enabled ? volume * 0.65 : 0, c.currentTime, 0.12)
  }
}

export const pauseAmbiance = () => {
  running = false
  if (ctx && master) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.12)
  }
}

export const setAmbianceVolume = (v: number) => {
  volume = Math.max(0, Math.min(1, v))
  if (ctx && master && running) {
    master.gain.setTargetAtTime(enabled ? volume * 0.65 : 0, ctx.currentTime, 0.08)
  }
}

export const setAmbianceEnabled = (on: boolean) => {
  enabled = on
  if (ctx && master && running) {
    master.gain.setTargetAtTime(enabled ? volume * 0.65 : 0, ctx.currentTime, 0.08)
  }
}

export const updateAmbiance = (
  x: number,
  y: number,
  z: number,
  gameTime: number,
  rumbling: boolean,
  isRunning: boolean
) => {
  if (!running || !enabled || !ctx || !surfGain || !surfFilter || !windGain || !windFilter || !rumbleGain) {
    return
  }

  // Detect sheltered interior (starting stone prison room or antenna interior)
  const inPrison = x < -37 && x > -52 && z > 5 && z < 17 && y < 7
  const onOilRig = z < -25
  const onMetal = onOilRig || (x > 5 && x < 14 && z > 32 && z < 41)
  const distCenter = Math.hypot(x, z)
  const shoreFactor = Math.max(0.25, Math.min(1, (distCenter - 12) / 48))
  const elevFactor = Math.max(0, Math.min(1, (y - 3) / 18))

  // Slow organic wave swell (~0.11 Hz)
  const wave = 0.55 + 0.45 * Math.sin(gameTime * 0.72) * Math.cos(gameTime * 0.27)
  const shelterScale = inPrison ? 0.32 : 1.0
  const targetSurf = 0.16 * shoreFactor * wave * shelterScale
  const targetSurfFreq = inPrison ? 190 : 250 + wave * 310

  // Breezy wind rises with altitude on cliffs/antenna
  const gust = 0.6 + 0.4 * Math.sin(gameTime * 0.41 + 1.3)
  const targetWind = (0.025 + elevFactor * 0.085) * gust * shelterScale
  const targetWindFreq = 420 + elevFactor * 360 + gust * 140

  const now = ctx.currentTime
  surfGain.gain.setTargetAtTime(targetSurf, now, 0.18)
  surfFilter.frequency.setTargetAtTime(targetSurfFreq, now, 0.18)
  windGain.gain.setTargetAtTime(targetWind, now, 0.22)
  windFilter.frequency.setTargetAtTime(targetWindFreq, now, 0.22)
  rumbleGain.gain.setTargetAtTime(rumbling ? 0.34 : 0, now, 0.1)

  // Spatial stride-synced footsteps
  if (!posInit) {
    lastPosX = x
    lastPosZ = z
    posInit = true
    return
  }
  const dx = x - lastPosX
  const dz = z - lastPosZ
  lastPosX = x
  lastPosZ = z
  const moved = Math.hypot(dx, dz)
  // Ignore teleport / save-load jumps
  if (moved > 0.002 && moved < 2.0) {
    stepAccum += moved
    const stride = isRunning ? 1.75 : 1.45
    if (stepAccum >= stride) {
      stepAccum = 0
      stepFoot = 1 - stepFoot
      const pitchVar = stepFoot ? 1.06 : 0.94
      if (onMetal) {
        playTone(195 * pitchVar, 110 * pitchVar, 0.07, 'triangle', 0.075)
        playNoiseBurst(0.045, 1650 * pitchVar, 'bandpass', 3.0, 0.06)
      } else if (inPrison) {
        playTone(135 * pitchVar, 75 * pitchVar, 0.055, 'triangle', 0.065)
        playNoiseBurst(0.04, 950 * pitchVar, 'bandpass', 2.0, 0.05)
      } else {
        // Sandy / gravel island footstep crunch
        playNoiseBurst(0.065, 1180 * pitchVar, 'bandpass', 1.4, 0.07)
        playNoiseBurst(0.05, 320 * pitchVar, 'lowpass', 0.9, 0.06, true)
      }
    }
  }
}

export const resetStepTracking = () => {
  posInit = false
  stepAccum = 0
}

export const playFlashlightClick = (active: boolean) => {
  playTone(active ? 980 : 720, active ? 1320 : 540, 0.032, 'square', 0.09)
  playNoiseBurst(0.02, 2400, 'highpass', 1, 0.07)
}

export const playPickupSfx = () => {
  playTone(587.33, 587.33, 0.08, 'triangle', 0.13, 0)
  playTone(880, 920, 0.16, 'sine', 0.14, 0.055)
}

export const playMechanismSfx = () => {
  playNoiseBurst(0.16, 420, 'bandpass', 1.8, 0.14, true)
  playTone(160, 88, 0.18, 'sawtooth', 0.09)
}

export const playLockedSfx = () => {
  playTone(150, 120, 0.06, 'square', 0.07, 0)
  playTone(130, 100, 0.07, 'square', 0.06, 0.07)
}

export const playDiscoverySfx = () => {
  playTone(440, 440, 0.12, 'sine', 0.09, 0)
  playTone(554.37, 554.37, 0.14, 'sine', 0.09, 0.08)
  playTone(659.25, 659.25, 0.24, 'triangle', 0.11, 0.16)
}

export const playEscapeSfx = () => {
  playTone(261.63, 261.63, 0.22, 'sine', 0.13, 0)
  playTone(329.63, 329.63, 0.22, 'sine', 0.13, 0.12)
  playTone(392.0, 392.0, 0.26, 'sine', 0.14, 0.24)
  playTone(523.25, 523.25, 0.65, 'triangle', 0.16, 0.36)
}
