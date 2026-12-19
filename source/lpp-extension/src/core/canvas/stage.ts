/**
 * Single shared 2D canvas overlay for the Scratch stage.
 *
 * Both costume rendering and shape drawing use this one canvas.
 * Coordinates default to the Scratch stage system: x in [-240, 240],
 * y in [-180, 180] with y pointing upwards.
 */

export type CoordMode = 'scratch' | 'pixel'

export interface DrawStyle {
  fill: string | null
  stroke: string | null
  lineWidth: number
  alpha: number
  font: string
  size: number
  align: CanvasTextAlign
  baseline: CanvasTextBaseline
  bold: boolean
  dash: number[]
  close: boolean
  radius: number
  flipX?: boolean
  flipY?: boolean
  smooth?: boolean
  rotation?: number
  scale?: number
}

export interface CostumeDrawOptions {
  x: number
  y: number
  scale: number
  rotation: number
  alpha: number
  flipX: boolean
  flipY: boolean
  smooth: boolean
}

const DEFAULT_STYLE: DrawStyle = {
  fill: '#ffffff',
  stroke: '#000000',
  lineWidth: 1,
  alpha: 1,
  font: 'sans-serif',
  size: 16,
  align: 'center',
  baseline: 'middle',
  bold: false,
  dash: [],
  close: true,
  radius: 0
}

const DEFAULT_COSTUME_OPTIONS: CostumeDrawOptions = {
  x: 0,
  y: 0,
  scale: 1,
  rotation: 0,
  alpha: 1,
  flipX: false,
  flipY: false,
  smooth: true
}

/** One overlay canvas per Scratch stage canvas, so multiple stage instances never share state. */
const stageOverlays = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>()
let coordMode: CoordMode = 'scratch'
let defaultStyle: DrawStyle = { ...DEFAULT_STYLE }

interface CostumeCacheEntry {
  image: HTMLImageElement
  ready: boolean
  url?: string
  pending?: Promise<HTMLImageElement>
}
const costumeCache = new WeakMap<object, CostumeCacheEntry>()

let lastTargetId: string | null = null

/** Called by the extension before evaluating every lpp block. */
export function setActiveTarget(target: { id?: string } | null | undefined): void {
  lastTargetId = target && typeof target.id === 'string' ? target.id : null
}

/** Resolve the sprite whose script is currently executing ("本角色"). */
export function getActiveTarget(): any {
  const runtime = (globalThis as any).vm?.runtime
  if (!runtime) return null
  const activeThread = runtime.sequencer?.activeThread
  if (activeThread?.target) return activeThread.target
  if (lastTargetId && typeof runtime.getTargetById === 'function') {
    const target = runtime.getTargetById(lastTargetId)
    if (target) return target
    lastTargetId = null
  }
  if (runtime._editingTarget) return runtime._editingTarget
  if (typeof runtime.getTargetForStage === 'function') {
    return runtime.getTargetForStage()
  }
  return null
}

function getStageCanvas(): HTMLCanvasElement {
  const canvas = (globalThis as any).vm?.runtime?.renderer?.canvas as
    | HTMLCanvasElement
    | undefined
  if (!canvas) throw new Error('Canvas: stage renderer is not ready')
  return canvas
}

function syncOverlay(
  stage: HTMLCanvasElement,
  overlayCanvas: HTMLCanvasElement
): void {
  const parent = overlayCanvas.parentElement
  if (parent && parent !== stage) {
    const parentRect = parent.getBoundingClientRect()
    const stageRect = stage.getBoundingClientRect()
    overlayCanvas.style.left = `${stageRect.left - parentRect.left}px`
    overlayCanvas.style.top = `${stageRect.top - parentRect.top}px`
    overlayCanvas.style.width = `${stageRect.width}px`
    overlayCanvas.style.height = `${stageRect.height}px`
  }
  const w = stage.width || 480
  const h = stage.height || 360
  if (overlayCanvas.width !== w) overlayCanvas.width = w
  if (overlayCanvas.height !== h) overlayCanvas.height = h
}

/** Ensure the single overlay canvas for the active stage exists and is aligned. */
export function ensureCanvas(): {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
} {
  const stage = getStageCanvas()
  const parent = stage.parentElement ?? stage
  let overlayCanvas = stageOverlays.get(stage)
  if (!overlayCanvas || overlayCanvas.parentElement !== parent) {
    if (overlayCanvas) overlayCanvas.remove()
    overlayCanvas = document.createElement('canvas')
    overlayCanvas.className = 'lpp-canvas-overlay'
    overlayCanvas.dataset.lppCanvas = 'stage'
    overlayCanvas.style.position = 'absolute'
    overlayCanvas.style.pointerEvents = 'none'
    overlayCanvas.style.zIndex = '10'
    if (
      parent !== stage &&
      typeof getComputedStyle === 'function' &&
      getComputedStyle(parent).position === 'static'
    ) {
      parent.style.position = 'relative'
    }
    parent.appendChild(overlayCanvas)
    stageOverlays.set(stage, overlayCanvas)
  }
  syncOverlay(stage, overlayCanvas)
  const ctx = overlayCanvas.getContext('2d')
  if (!ctx) throw new Error('Canvas: unable to acquire 2d context')
  return { canvas: overlayCanvas, ctx }
}

interface Metrics {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  sx: number
  sy: number
}

function getMetrics(): Metrics {
  const { canvas, ctx } = ensureCanvas()
  return {
    canvas,
    ctx,
    sx: (canvas.width || 480) / 480,
    sy: (canvas.height || 360) / 360
  }
}

export function getStageInfo(): Record<string, number> {
  const m = getMetrics()
  return {
    width: m.canvas.width,
    height: m.canvas.height,
    scaleX: m.sx,
    scaleY: m.sy
  }
}

export function clearCanvas(): boolean {
  const { canvas, ctx } = ensureCanvas()
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  return true
}

export function setVisible(visible?: boolean): boolean {
  const { canvas } = ensureCanvas()
  const next = visible ?? canvas.style.display !== 'none'
  canvas.style.display = next ? '' : 'none'
  return next
}

export function setOpacity(opacity: number): number {
  const { canvas } = ensureCanvas()
  const clamped = Math.max(0, Math.min(1, Number(opacity) || 0))
  canvas.style.opacity = String(clamped)
  return clamped
}

export function setZIndex(zIndex: number): number {
  const { canvas } = ensureCanvas()
  const value = Math.trunc(Number(zIndex) || 0)
  canvas.style.zIndex = String(value)
  return value
}

export function getCoordMode(): CoordMode {
  return coordMode
}

export function setCoordMode(mode?: CoordMode): CoordMode {
  if (mode === 'scratch' || mode === 'pixel') coordMode = mode
  return coordMode
}

export function getDefaultStyle(): DrawStyle {
  return { ...defaultStyle, dash: [...defaultStyle.dash] }
}

export function setDefaultStyle(partial: Partial<DrawStyle>): DrawStyle {
  defaultStyle = { ...defaultStyle, ...partial }
  return getDefaultStyle()
}

export function resetDefaultStyle(): DrawStyle {
  defaultStyle = { ...DEFAULT_STYLE, dash: [] }
  return getDefaultStyle()
}

export function mergeStyle(partial?: Partial<DrawStyle> | number): DrawStyle {
  const base = getDefaultStyle()
  if (typeof partial === 'number') {
    base.alpha = Math.max(0, Math.min(1, partial))
    return base
  }
  if (partial && typeof partial === 'object') {
    return { ...base, ...partial }
  }
  return base
}

function resolveStyle(override?: Partial<DrawStyle> | number): DrawStyle {
  return mergeStyle(override)
}

function toPoint(x: number, y: number, m: Metrics): [number, number] {
  if (coordMode === 'pixel') return [x, y]
  return [(x + 240) * m.sx, (180 - y) * m.sy]
}

function toLengthX(v: number, m: Metrics): number {
  return coordMode === 'pixel' ? v : v * m.sx
}

function toLengthY(v: number, m: Metrics): number {
  return coordMode === 'pixel' ? v : v * m.sy
}

function applyPaintStyle(ctx: CanvasRenderingContext2D, style: DrawStyle, m: Metrics): void {
  ctx.globalAlpha = Math.max(0, Math.min(1, Number(style.alpha) || 0))
  ctx.fillStyle = style.fill && style.fill !== 'none' ? style.fill : 'transparent'
  ctx.strokeStyle = style.stroke && style.stroke !== 'none' ? style.stroke : 'transparent'
  const lw = Number(style.lineWidth) || 0
  ctx.lineWidth = coordMode === 'pixel' ? lw : lw * ((m.sx + m.sy) / 2)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const dash = Array.isArray(style.dash) ? style.dash : []
  ctx.setLineDash(
    coordMode === 'pixel'
      ? dash
      : dash.map(v => v * ((m.sx + m.sy) / 2))
  )
}

function paintPath(ctx: CanvasRenderingContext2D, style: DrawStyle): void {
  if (style.fill && style.fill !== 'none') ctx.fill()
  if (style.stroke && style.stroke !== 'none' && (Number(style.lineWidth) || 0) > 0) {
    ctx.stroke()
  }
}

export function drawRect(
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 0,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  const [cx, cy] = toPoint(x, y, m)
  const pw = Math.abs(toLengthX(w, m))
  const ph = Math.abs(toLengthY(h, m))
  const r = Math.max(0, Math.min(Math.abs(toLengthX(radius, m)), pw / 2, ph / 2))
  const left = cx - pw / 2
  const top = cy - ph / 2
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  if (r > 0 && typeof m.ctx.roundRect === 'function') {
    m.ctx.roundRect(left, top, pw, ph, r)
  } else if (r > 0) {
    m.ctx.moveTo(left + r, top)
    m.ctx.lineTo(left + pw - r, top)
    m.ctx.quadraticCurveTo(left + pw, top, left + pw, top + r)
    m.ctx.lineTo(left + pw, top + ph - r)
    m.ctx.quadraticCurveTo(left + pw, top + ph, left + pw - r, top + ph)
    m.ctx.lineTo(left + r, top + ph)
    m.ctx.quadraticCurveTo(left, top + ph, left, top + ph - r)
    m.ctx.lineTo(left, top + r)
    m.ctx.quadraticCurveTo(left, top, left + r, top)
    m.ctx.closePath()
  } else {
    m.ctx.rect(left, top, pw, ph)
  }
  paintPath(m.ctx, style)
  m.ctx.restore()
  return true
}

export function drawCircle(
  x: number,
  y: number,
  r: number,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  const [cx, cy] = toPoint(x, y, m)
  const rx = Math.abs(coordMode === 'pixel' ? r : r * m.sx)
  const ry = Math.abs(coordMode === 'pixel' ? r : r * m.sy)
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  m.ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
  paintPath(m.ctx, style)
  m.ctx.restore()
  return true
}

export function drawEllipse(
  x: number,
  y: number,
  rx: number,
  ry: number,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  const [cx, cy] = toPoint(x, y, m)
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  m.ctx.ellipse(
    cx,
    cy,
    Math.abs(toLengthX(rx, m)),
    Math.abs(toLengthY(ry, m)),
    0,
    0,
    Math.PI * 2
  )
  paintPath(m.ctx, style)
  m.ctx.restore()
  return true
}

export function drawArc(
  x: number,
  y: number,
  r: number,
  startDeg: number,
  endDeg: number,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  const [cx, cy] = toPoint(x, y, m)
  const rx = Math.abs(coordMode === 'pixel' ? r : r * m.sx)
  const ry = Math.abs(coordMode === 'pixel' ? r : r * m.sy)
  const start = (startDeg * Math.PI) / 180
  const end = (endDeg * Math.PI) / 180
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  m.ctx.ellipse(cx, cy, rx, ry, 0, start, end)
  if (style.close) m.ctx.closePath()
  paintPath(m.ctx, style)
  m.ctx.restore()
  return true
}

export function drawLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const base = resolveStyle(override)
  // Lines have no fill region: fall back to fill color when stroke is unset.
  const style: DrawStyle = {
    ...base,
    stroke:
      base.stroke && base.stroke !== 'none'
        ? base.stroke
        : base.fill && base.fill !== 'none'
          ? base.fill
          : null
  }
  const [px1, py1] = toPoint(x1, y1, m)
  const [px2, py2] = toPoint(x2, y2, m)
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  m.ctx.moveTo(px1, py1)
  m.ctx.lineTo(px2, py2)
  if (style.stroke && (Number(style.lineWidth) || 0) > 0) {
    m.ctx.stroke()
  }
  m.ctx.restore()
  return true
}

export function drawPolygon(
  points: number[][],
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.beginPath()
  points.forEach((pair, index) => {
    const [px, py] = toPoint(pair[0], pair[1], m)
    if (index === 0) m.ctx.moveTo(px, py)
    else m.ctx.lineTo(px, py)
  })
  if (style.close) m.ctx.closePath()
  paintPath(m.ctx, style)
  m.ctx.restore()
  return true
}

export function drawText(
  text: string,
  x: number,
  y: number,
  override?: Partial<DrawStyle> | number
): boolean {
  const m = getMetrics()
  const style = resolveStyle(override)
  const [px, py] = toPoint(x, y, m)
  const fontSize =
    Math.max(1, Number(style.size) || 16) * (coordMode === 'pixel' ? 1 : m.sy)
  const bold = style.bold ? 'bold ' : ''
  m.ctx.save()
  applyPaintStyle(m.ctx, style, m)
  m.ctx.font = `${bold}${fontSize}px ${style.font || 'sans-serif'}`
  m.ctx.textAlign = style.align || 'center'
  m.ctx.textBaseline = style.baseline || 'middle'
  if (style.fill && style.fill !== 'none') m.ctx.fillText(text, px, py)
  if (style.stroke && style.stroke !== 'none' && (Number(style.lineWidth) || 0) > 0) {
    m.ctx.strokeText(text, px, py)
  }
  m.ctx.restore()
  return true
}

/** Resolve a costume from the current sprite by name or 0-based index. */
export function resolveCostume(target: any, key?: string | number): any {
  const costumes = target?.sprite?.costumes
  if (!Array.isArray(costumes) || costumes.length === 0) {
    throw new Error('Canvas: current sprite has no costumes')
  }
  if (key === undefined || key === null) {
    return costumes[target.currentCostume ?? 0] ?? costumes[0]
  }
  if (typeof key === 'number') {
    const idx = Math.trunc(key)
    if (idx < 0 || idx >= costumes.length) {
      throw new Error(`Canvas: costume index ${idx} out of range (0-${costumes.length - 1})`)
    }
    return costumes[idx]
  }
  const found = costumes.find((c: any) => c.name === key)
  if (!found) throw new Error(`Canvas: costume "${key}" not found on current sprite`)
  return found
}

async function costumeToBlob(costume: any): Promise<Blob> {
  let asset = costume.asset
  const runtime = (globalThis as any).vm?.runtime
  if (!asset?.data && runtime?.storage && costume.assetId) {
    try {
      asset = await runtime.storage.load(costume.assetId)
    } catch (e) {
      throw new Error(`Canvas: unable to load costume asset (${String(e)})`)
    }
  }
  let data = asset?.data
  if (!data) throw new Error('Canvas: costume has no image data')
  if (data instanceof ArrayBuffer) data = new Uint8Array(data)
  const fmt = costume.dataFormat || asset?.assetType?.split('/')[1] || 'png'
  const isSvg =
    fmt === 'svg' ||
    String(asset?.assetType || '').includes('svg') ||
    String(costume.md5ext || '').endsWith('.svg')
  const mime = isSvg ? 'image/svg+xml' : 'image/png'
  if (isSvg) {
    let text =
      typeof data === 'string'
        ? data
        : new TextDecoder('utf-8').decode(data as Uint8Array)
    if (!/\bwidth\s*=/.test(text) || !/\bheight\s*=/.test(text)) {
      let w = Math.max(1, (costume.rotationCenterX ?? 240) * 2)
      let h = Math.max(1, (costume.rotationCenterY ?? 180) * 2)
      const vb = text.match(/viewBox\s*=\s*["']([^"']+)["']/i)
      if (vb) {
        const parts = vb[1].trim().split(/[\s,]+/).map(Number)
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          w = parts[2]
          h = parts[3]
        }
      }
      text = text.replace(/<svg\b/i, `<svg width="${w}" height="${h}"`)
    }
    return new Blob([text], { type: mime })
  }
  return new Blob([data as BlobPart], { type: mime })
}

function loadCostumeImage(costume: any): Promise<HTMLImageElement> {
  const cached = costumeCache.get(costume)
  if (cached?.ready) return Promise.resolve(cached.image)
  if (cached?.pending) return cached.pending
  const entry: CostumeCacheEntry = cached ?? { image: new Image(), ready: false }
  costumeCache.set(costume, entry)
  const pending = costumeToBlob(costume).then(blob => {
    const url = URL.createObjectURL(blob)
    entry.url = url
    return new Promise<HTMLImageElement>((resolve, reject) => {
      entry.image.onload = () => {
        entry.ready = true
        resolve(entry.image)
      }
      entry.image.onerror = () => {
        if (entry.url) URL.revokeObjectURL(entry.url)
        entry.url = undefined
        entry.pending = undefined
        reject(new Error('Canvas: failed to decode costume image'))
      }
      entry.image.src = url
    })
  }).catch(err => {
    if (entry.url) URL.revokeObjectURL(entry.url)
    entry.url = undefined
    entry.pending = undefined
    throw err
  })
  entry.pending = pending
  return pending
}

function paintCostume(
  image: HTMLImageElement,
  costume: any,
  opts: CostumeDrawOptions,
  m: Metrics
): void {
  const [px, py] = toPoint(opts.x, opts.y, m)
  const res = Number(costume.bitmapResolution) || 1
  const imgW = image.naturalWidth || (costume.rotationCenterX ?? 240) * 2 * res || 480
  const imgH = image.naturalHeight || (costume.rotationCenterY ?? 180) * 2 * res || 360
  const logicalW = imgW / res
  const logicalH = imgH / res
  const rcx = Number(costume.rotationCenterX) || logicalW / 2
  const rcy = Number(costume.rotationCenterY) || logicalH / 2
  const scale = Number(opts.scale)
  const unitX = coordMode === 'pixel' ? 1 : m.sx
  const unitY = coordMode === 'pixel' ? 1 : m.sy
  m.ctx.save()
  m.ctx.globalAlpha = Math.max(0, Math.min(1, opts.alpha))
  m.ctx.imageSmoothingEnabled = opts.smooth
  m.ctx.translate(px, py)
  if (opts.rotation) m.ctx.rotate((opts.rotation * Math.PI) / 180)
  m.ctx.scale(
    unitX * scale * (opts.flipX ? -1 : 1),
    unitY * scale * (opts.flipY ? -1 : 1)
  )
  m.ctx.drawImage(image, -rcx, -rcy, logicalW, logicalH)
  m.ctx.restore()
}

/** Render a costume of the current sprite on the shared stage canvas. */
export function drawCostume(
  costume: any,
  opts?: Partial<CostumeDrawOptions>
): boolean | Promise<boolean> {
  const options: CostumeDrawOptions = { ...DEFAULT_COSTUME_OPTIONS, ...opts }
  const cached = costumeCache.get(costume)
  if (cached?.ready) {
    const m = getMetrics()
    paintCostume(cached.image, costume, options, m)
    return true
  }
  return loadCostumeImage(costume).then(image => {
    const m = getMetrics()
    paintCostume(image, costume, options, m)
    return true
  })
}
