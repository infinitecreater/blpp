/**
 * Shared mouse/keyboard input tracker for the lpp builtin objects.
 *
 * Listeners are attached lazily and capture events without interfering with
 * Scratch's own input handling. Mouse position is exposed in the Scratch stage
 * coordinate system (x in [-240, 240], y in [-180, 180], y pointing upwards)
 * as well as raw canvas pixels.
 */

export type MouseButton = 'left' | 'middle' | 'right'

export interface MouseState {
  clientX: number
  clientY: number
  stageX: number
  stageY: number
  pixelX: number
  pixelY: number
  inside: boolean
  buttons: Set<MouseButton>
  clickQueue: MouseButton[]
  wheelDelta: number
}

export interface KeyboardState {
  down: Set<string>
  pressedQueue: string[]
  lastKey: string | null
}

let mouseState: MouseState | null = null
let keyboardState: KeyboardState | null = null
let installed = false

function stageRect(): DOMRect | null {
  const canvas = (globalThis as any).vm?.runtime?.renderer?.canvas as
    | HTMLCanvasElement
    | undefined
  if (!canvas || typeof canvas.getBoundingClientRect !== 'function') return null
  return canvas.getBoundingClientRect()
}

function computePosition(clientX: number, clientY: number, m: MouseState): void {
  m.clientX = clientX
  m.clientY = clientY
  const rect = stageRect()
  if (!rect || rect.width === 0 || rect.height === 0) {
    m.pixelX = clientX
    m.pixelY = clientY
    m.stageX = clientX - 240
    m.stageY = 180 - clientY
    m.inside = false
    return
  }
  const px = clientX - rect.left
  const py = clientY - rect.top
  m.pixelX = (px / rect.width) * rect.width
  m.pixelY = (py / rect.height) * rect.height
  m.inside = px >= 0 && py >= 0 && px <= rect.width && py <= rect.height
  m.stageX = (px / rect.width) * 480 - 240
  m.stageY = 180 - (py / rect.height) * 360
}

function ensureMouse(): MouseState {
  if (!mouseState) {
    mouseState = {
      clientX: 0,
      clientY: 0,
      stageX: 0,
      stageY: 0,
      pixelX: 0,
      pixelY: 0,
      inside: false,
      buttons: new Set<MouseButton>(),
      clickQueue: [],
      wheelDelta: 0
    }
  }
  return mouseState
}

function ensureKeyboard(): KeyboardState {
  if (!keyboardState) {
    keyboardState = { down: new Set<string>(), pressedQueue: [], lastKey: null }
  }
  return keyboardState
}

/**
 * Map a keyboard event key value to a stable, lowercase lpp key name.
 *
 * Browsers report `e.key` as `Shift`, `Control`, `Alt`, `Escape`, `ArrowUp`,
 * `Enter`, etc. The aliases below normalise those to lowercase names so that
 * `Keyboard.down('shift')`, `Keyboard.shift()`, `Keyboard.ctrl()`,
 * `Keyboard.alt()` and friends all match. Multi-character keys are mapped
 * through an explicit table rather than lowercased blindly, so that e.g.
 * `ArrowUp` becomes `arrowup` but an unknown key is still lowercased.
 */
const KEY_ALIASES: Record<string, string> = {
  ' ': 'space',
  spacebar: 'space',
  esc: 'escape',
  escape: 'escape',
  del: 'delete',
  backspace: 'backspace',
  enter: 'enter',
  tab: 'tab',
  shift: 'shift',
  control: 'control',
  ctrl: 'control',
  alt: 'alt',
  meta: 'meta',
  command: 'meta',
  arrowup: 'arrowup',
  arrowdown: 'arrowdown',
  arrowleft: 'arrowleft',
  arrowright: 'arrowright',
  pageup: 'pageup',
  pagedown: 'pagedown',
  home: 'home',
  end: 'end',
  insert: 'insert',
  capslock: 'capslock',
  numlock: 'numlock',
  scrolllock: 'scrolllock'
}

export function normalizeKey(key: string): string {
  if (key === '') return ''
  const lower = key.toLowerCase()
  return KEY_ALIASES[lower] ?? lower
}

function buttonFromEvent(e: MouseEvent): MouseButton {
  if (e.button === 1) return 'middle'
  if (e.button === 2) return 'right'
  return 'left'
}

/** Update the shared mouse state from client coordinates. */
export function updateMouse(clientX: number, clientY: number): void {
  computePosition(clientX, clientY, ensureMouse())
}

/** Install DOM listeners once. Safe to call repeatedly. */
export function install(): void {
  if (installed) return
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  installed = true

  window.addEventListener('mousemove', e => updateMouse(e.clientX, e.clientY), true)
  window.addEventListener(
    'mousedown',
    e => {
      updateMouse(e.clientX, e.clientY)
      ensureMouse().buttons.add(buttonFromEvent(e))
    },
    true
  )
  window.addEventListener(
    'mouseup',
    e => {
      updateMouse(e.clientX, e.clientY)
      ensureMouse().buttons.delete(buttonFromEvent(e))
    },
    true
  )
  window.addEventListener(
    'click',
    e => {
      updateMouse(e.clientX, e.clientY)
      ensureMouse().clickQueue.push(buttonFromEvent(e))
    },
    true
  )
  window.addEventListener(
    'wheel',
    e => {
      ensureMouse().wheelDelta += Number(e.deltaY) || 0
    },
    { capture: true, passive: true }
  )
  window.addEventListener('blur', () => reset(), true)
  document.addEventListener(
    'contextmenu',
    () => ensureMouse().buttons.delete('right'),
    true
  )

  window.addEventListener(
    'keydown',
    e => {
      const k = ensureKeyboard()
      const name = normalizeKey(e.key || '')
      if (!k.down.has(name)) k.pressedQueue.push(name)
      k.down.add(name)
      k.lastKey = name
    },
    true
  )
  window.addEventListener(
    'keyup',
    e => {
      ensureKeyboard().down.delete(normalizeKey(e.key || ''))
    },
    true
  )
}

export function getMouse(): MouseState {
  install()
  return ensureMouse()
}

export function getKeyboard(): KeyboardState {
  install()
  return ensureKeyboard()
}

/** Clear transient state (window blur or explicit reset). */
export function reset(): void {
  if (mouseState) {
    mouseState.buttons.clear()
    mouseState.clickQueue.length = 0
    mouseState.wheelDelta = 0
  }
  if (keyboardState) {
    keyboardState.down.clear()
    keyboardState.pressedQueue.length = 0
    keyboardState.lastKey = null
  }
}

export function mouseButtonDown(button: MouseButton): boolean {
  return getMouse().buttons.has(button)
}

export function consumeClick(button?: MouseButton): boolean {
  const m = getMouse()
  if (!m.clickQueue.length) return false
  if (button === undefined) {
    m.clickQueue.length = 0
    return true
  }
  const idx = m.clickQueue.indexOf(button)
  if (idx === -1) return false
  m.clickQueue.splice(idx, 1)
  return true
}

export function consumeWheel(): number {
  const m = getMouse()
  const value = m.wheelDelta
  m.wheelDelta = 0
  return value
}

export function keyDown(key: string): boolean {
  return getKeyboard().down.has(normalizeKey(key))
}

export function consumePress(key?: string): string | boolean | null {
  const k = getKeyboard()
  if (!k.pressedQueue.length) return key === undefined ? null : false
  if (key === undefined) {
    return k.pressedQueue.shift() ?? null
  }
  const name = normalizeKey(key)
  const idx = k.pressedQueue.indexOf(name)
  if (idx === -1) return false
  k.pressedQueue.splice(idx, 1)
  return true
}

export function pressedKeys(): string[] {
  return [...getKeyboard().pressedQueue]
}

export function downKeys(): string[] {
  return [...getKeyboard().down]
}

export function lastKey(): string | null {
  return getKeyboard().lastKey
}
