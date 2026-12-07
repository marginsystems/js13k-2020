import { GAME_OBJECTS, INVENTORY } from './state/objects'
import { ANIMATIONS } from './state/animations'
import { MINIGAME, MINIGAME_COMPLETE, MINIGAME_COMPLETE_2 } from './state/minigame'
import { cameraPos, cameraDir } from './camera'
import { playDiscoverySfx } from './ambiance'

declare global {
  interface Window {
    OWA?: {
      ready?: () => void
      score?: (value: number, opts?: { unit?: 'pts' | 'ms' | 'sec'; board?: string; checkpoint?: boolean }) => void
    }
  }
}

const visitedSectors = new Set<string>()
let milestoneScore = 0
let lastPostedScore = 0
let lastPostMs = 0
let pendingTimer: number | null = null
let hasActed = false
let escapedPosted = false

const awardedMilestones = new Set<string>()

const scoreTxtEl = () => document.getElementById('SCORE_TXT')
const compassEl = () => document.getElementById('COMPASS')
const toastEl = () => document.getElementById('TOAST')
let toastTimer: number | null = null

const CARDINALS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

const showToast = (msg: string) => {
  const el = toastEl()
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  if (toastTimer !== null) clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    el.classList.remove('show')
  }, 2400)
}

const grantMilestone = (id: string, pts: number, label: string, silent = false) => {
  if (awardedMilestones.has(id)) return
  awardedMilestones.add(id)
  milestoneScore += pts
  if (!silent) {
    showToast(`+${pts} · ${label}`)
    playDiscoverySfx()
  }
}

export const markPlayerActed = () => {
  hasActed = true
}

export const computeIslandScore = (): number => {
  return milestoneScore + visitedSectors.size * 25
}

const setOwned = (id: string, owned: boolean) => {
  const el = document.getElementById(id)
  if (el) el.classList.toggle('owned', owned)
}

const renderHud = () => {
  const st = scoreTxtEl()
  if (st) {
    const score = computeIslandScore()
    st.textContent = `SCORE ${score} · AREAS ${visitedSectors.size}`
  }
  const cp = compassEl()
  if (cp) {
    const deg = ((Math.atan2(cameraDir.x, cameraDir.z) * 180) / Math.PI + 360) % 360
    cp.textContent = CARDINALS[Math.round(deg / 45) % 8]
  }
  setOwned('INV_KEY', INVENTORY._key)
  setOwned('INV_LIGHT', INVENTORY._flashlight)
  setOwned('INV_AKEY', INVENTORY._antennaKey)
  setOwned('INV_DISK', INVENTORY._floppy)
}

const postScore = (checkpoint: boolean) => {
  const score = computeIslandScore()
  if (!hasActed || score <= 0) return

  const send = (val: number, isCp: boolean) => {
    lastPostedScore = Math.max(lastPostedScore, val)
    lastPostMs = Date.now()
    window.OWA?.score?.(val, isCp ? { unit: 'pts', checkpoint: true } : { unit: 'pts' })
  }

  if (!checkpoint) {
    if (pendingTimer !== null) {
      clearTimeout(pendingTimer)
      pendingTimer = null
    }
    send(score, false)
    return
  }

  if (score <= lastPostedScore) return
  const elapsed = Date.now() - lastPostMs
  if (elapsed >= 1800) {
    if (pendingTimer !== null) {
      clearTimeout(pendingTimer)
      pendingTimer = null
    }
    send(score, true)
  } else if (pendingTimer === null) {
    pendingTimer = window.setTimeout(() => {
      pendingTimer = null
      const latest = computeIslandScore()
      if (hasActed && latest > lastPostedScore) {
        send(latest, true)
      }
    }, 1800 - elapsed)
  }
}

const syncMilestones = (silent: boolean) => {
  if (INVENTORY._key) grantMilestone('key', 100, 'Prison Key Found', silent)
  if (INVENTORY._flashlight) grantMilestone('flashlight', 100, 'Flashlight Found', silent)
  if (!GAME_OBJECTS._prisonDoor._visible) grantMilestone('prisonDoor', 150, 'Escaped the Cell', silent)
  if (!GAME_OBJECTS._monumentButton._visible || ANIMATIONS._monumentDescend._value > 0) {
    grantMilestone('monument', 150, 'Monument Activated', silent)
  }
  if (INVENTORY._antennaKey) grantMilestone('antennaKey', 200, 'Antenna Key Found', silent)
  if (!GAME_OBJECTS._antennaDoor._visible) grantMilestone('antennaDoor', 200, 'Tower Unlocked', silent)
  if (!GAME_OBJECTS._antennaOilrigLever._visible) grantMilestone('oilrig1', 200, 'Oil Rig Bridge Lowered', silent)
  if (!GAME_OBJECTS._oilRigLever2._visible) grantMilestone('oilrig2', 200, 'Rig Ramp Deployed', silent)
  if (!GAME_OBJECTS._oilrigWheel._visible) grantMilestone('wheel', 300, 'Generator Powered', silent)
  if (INVENTORY._floppy) grantMilestone('floppy', 300, 'Floppy Disk Recovered', silent)
  if (MINIGAME._state === MINIGAME_COMPLETE || MINIGAME._state === MINIGAME_COMPLETE_2) {
    grantMilestone('minigame', 500, 'Signal Tuned', silent)
  }
  if (GAME_OBJECTS._submarine._gameEnded) {
    grantMilestone('escape', 1500, 'Island Escaped!', silent)
  }
}

/** Sync baseline when loading a save so restored saves never auto-post on load. */
export const syncLoadedProgress = () => {
  syncMilestones(true)
  const sx = Math.floor(cameraPos.x / 8)
  const sz = Math.floor(cameraPos.z / 8)
  visitedSectors.add(`${sx},${sz}`)
  lastPostedScore = Math.max(lastPostedScore, computeIslandScore())
  renderHud()
}

export const updateIslandProgress = (activeGameplay: boolean) => {
  if (!activeGameplay) return

  const sx = Math.floor(cameraPos.x / 8)
  const sz = Math.floor(cameraPos.z / 8)
  const key = `${sx},${sz}`
  const prevSize = visitedSectors.size
  visitedSectors.add(key)
  if (visitedSectors.size > prevSize && hasActed && visitedSectors.size > 1) {
    showToast(`+25 · New Area Explored`)
  }

  const prevScore = computeIslandScore()
  syncMilestones(false)
  renderHud()

  if (GAME_OBJECTS._submarine._gameEnded && !escapedPosted) {
    escapedPosted = true
    hasActed = true
    postScore(false)
  } else if (hasActed && (computeIslandScore() > lastPostedScore || visitedSectors.size > prevSize || computeIslandScore() > prevScore)) {
    postScore(true)
  }
}
