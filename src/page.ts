import { min, DEG_TO_RAD } from './math/scalar'
import { KEY_MAIN_MENU, KeyFunctions, setKeyboardHandlers } from './keyboard'
import { vec3Set } from './math/vec3'
import { vec2Set } from './math/vec2'
import { cameraPos, cameraEuler } from './camera'
import { playMusic, pauseMusic, setVolume } from './music'
import { setText } from './text'
import { debug_mode } from './debug'
import { markPlayerActed } from './owa-score'
import { resumeAmbiance, pauseAmbiance, setAmbianceVolume, setAmbianceEnabled, resetStepTracking } from './ambiance'

export const body = document.body

export const canvasElement = document.getElementById('C') as HTMLCanvasElement

export const gameTextElement = document.getElementById('T') as HTMLDivElement

const MAX_RENDER_WIDTH_HIGH = 1080

export let mainMenuVisible: boolean

export let renderWidth: number

export let renderHeight: number

export let mouseYInversion = 1

export let headBobEnabled = true

const menuOverlay = document.getElementById('N') as HTMLDivElement
const newGameButton = document.getElementById('R') as HTMLButtonElement

const highQualityCheckbox = document.getElementById('Q') as HTMLInputElement
const invertYCheckbox = document.getElementById('Y') as HTMLInputElement
const musicVolumeSlider = document.getElementById('V') as HTMLInputElement
const headBobCheckbox = document.getElementById('H') as HTMLInputElement
const ambianceCheckbox = document.getElementById('A') as HTMLInputElement | null

export const saveGameButton = document.getElementById('S')

export const loadGameButton = document.getElementById('L')

let hadPointerLock = false

export let isSoftwareRenderer = false

const detectSoftwareRenderer = (ctx: WebGL2RenderingContext | null): boolean => {
  if (!ctx) return true
  try {
    const ext = ctx.getExtension('WEBGL_debug_renderer_info')
    const r = String(
      (ext ? ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '') || ctx.getParameter(ctx.RENDERER) || ''
    )
    return /swiftshader|llvmpipe|software|mesa|basic render/i.test(r)
  } catch {
    return false
  }
}

/** Full-viewport responsive resolution with smooth WebGL2 raymarch scaling */
const handleResize = () => {
  const vw = Math.max(1, window.innerWidth)
  const vh = Math.max(1, window.innerHeight)

  const maxW = isSoftwareRenderer
    ? highQualityCheckbox.checked
      ? 420
      : 280
    : highQualityCheckbox.checked
    ? MAX_RENDER_WIDTH_HIGH
    : Math.round(MAX_RENDER_WIDTH_HIGH / 2)
  const scale = min(1, maxW / vw)
  const w = Math.max(200, Math.round(vw * scale))
  const h = Math.max(120, Math.round(vh * scale))

  renderWidth = w
  renderHeight = h
  canvasElement.width = w
  canvasElement.height = h
}

export const showMainMenu = () => {
  pauseMusic()
  pauseAmbiance()
  mainMenuVisible = true
  body.classList.remove('L')
  body.classList.add('N')
  hadPointerLock = false
  if (document.pointerLockElement && document.exitPointerLock) {
    try {
      document.exitPointerLock()
    } catch {}
  }
}

document.onpointerlockchange = () => {
  if (document.pointerLockElement === canvasElement) {
    hadPointerLock = true
  } else if (hadPointerLock) {
    hadPointerLock = false
    if (!debug_mode && !mainMenuVisible) {
      showMainMenu()
    }
  }
}

const canvasRequestPointerLock = (e?: MouseEvent) => {
  if ((!e || !e.button) && !mainMenuVisible && canvasElement.requestPointerLock) {
    try {
      const p: any = canvasElement.requestPointerLock()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    } catch {}
  }
}

export let gameStarted: boolean = false

export const startOrResumeClick = (newGame = true) => {
  markPlayerActed()
  if (!gameStarted) {
    if (saveGameButton) saveGameButton.className = 'secondary-btn'
    if (newGame) {
      setText('Where am I? How did I get here?', 3)
    }
    newGameButton.innerText = 'Resume Game'
    vec3Set(cameraPos, -44, 4, 11)
    vec2Set(cameraEuler, 70 * DEG_TO_RAD, 0 * DEG_TO_RAD)
    resetStepTracking()

    gameStarted = true
  }
  playMusic()
  resumeAmbiance()
  mainMenuVisible = false
  body.classList.remove('L', 'N')
  canvasRequestPointerLock()
}

handleResize()
window.addEventListener('resize', handleResize)

newGameButton.onclick = () => startOrResumeClick()

// Allow clicking the backdrop outside controls/buttons to start or resume cleanly
menuOverlay.addEventListener('click', (e) => {
  if (e.target === menuOverlay) {
    startOrResumeClick()
  }
})

KeyFunctions[KEY_MAIN_MENU] = showMainMenu
setKeyboardHandlers(() => startOrResumeClick(), markPlayerActed)

canvasElement.addEventListener('mousedown', (e) => {
  markPlayerActed()
  canvasRequestPointerLock(e)
})

highQualityCheckbox.onchange = handleResize
invertYCheckbox.onchange = () => (mouseYInversion = invertYCheckbox.checked ? -1 : 1)
headBobCheckbox.onchange = () => (headBobEnabled = headBobCheckbox.checked)
if (ambianceCheckbox) {
  ambianceCheckbox.onchange = () => setAmbianceEnabled(ambianceCheckbox.checked)
}
const applyVolume = () => {
  const v = Number(musicVolumeSlider.value) / 100
  setVolume(v)
  setAmbianceVolume(v)
}
musicVolumeSlider.oninput = applyVolume
musicVolumeSlider.onchange = applyVolume

export const gl = canvasElement.getContext('webgl2', {
  alpha: false,
  desynchronized: true,
  antialias: false,
  depth: false,
  failIfMajorPerformanceCaveat: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: false,
  stencil: false
})

export const enableLowSpecMode = () => {
  if (isSoftwareRenderer) return
  isSoftwareRenderer = true
  highQualityCheckbox.checked = false
  document.documentElement.classList.add('sw-gl')
  handleResize()
}

isSoftwareRenderer = detectSoftwareRenderer(gl)
if (isSoftwareRenderer) {
  highQualityCheckbox.checked = false
  document.documentElement.classList.add('sw-gl')
  handleResize()
}

/** Main framebuffer used for pregenerating the heightmap and to render the collision shader */
export const glFrameBuffer: WebGLFramebuffer = gl.createFramebuffer()
