import {
  LppValue,
  LppConstant,
  LppObject,
  LppArray,
  LppFunction
} from '../type'
import { LppReturn } from '../context'
import { async, raise, isPromise } from '../helper'
import * as ffi from '../ffi'
import * as Stage from '../canvas/stage'
import type { DrawStyle, CostumeDrawOptions } from '../canvas/stage'

type LppFn = (args: LppValue[]) => unknown

function toLpp(value: unknown): LppValue {
  if (value instanceof LppValue) return value
  if (
    value === null ||
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return new LppConstant(value ?? null)
  }
  return ffi.fromObject(value)
}

function num(value?: LppValue): number | undefined {
  return value instanceof LppConstant && typeof value.value === 'number'
    ? value.value
    : undefined
}

function str(value?: LppValue): string | undefined {
  return value instanceof LppConstant && typeof value.value === 'string'
    ? value.value
    : undefined
}

function bool(value?: LppValue): boolean | undefined {
  if (value instanceof LppConstant && typeof value.value === 'boolean') {
    return value.value
  }
  return undefined
}

function plain(value?: LppValue): unknown {
  if (!value) return undefined
  if (value instanceof LppConstant) {
    return value.value === null ? undefined : value.value
  }
  if (value instanceof LppObject || value instanceof LppArray) {
    return ffi.toObject(value)
  }
  return undefined
}

function sanitizeStyle(raw: unknown): Partial<DrawStyle> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const src = raw as Record<string, unknown>
  const out: Partial<DrawStyle> = {}
  const readColor = (v: unknown): string | null | undefined => {
    if (v === null || v === false || v === 'none' || v === 'transparent') return null
    if (typeof v === 'string') return v
    return undefined
  }
  if ('fill' in src) {
    const c = readColor(src.fill)
    if (c !== undefined) out.fill = c
  }
  if ('stroke' in src) {
    const c = readColor(src.stroke)
    if (c !== undefined) out.stroke = c
  }
  if ('color' in src) {
    const c = readColor(src.color)
    if (c !== undefined) {
      if (out.fill === undefined) out.fill = c
      if (out.stroke === undefined) out.stroke = c
    }
  }
  const lw = Number(src.lineWidth)
  if (Number.isFinite(lw)) out.lineWidth = lw
  const alpha = Number(src.alpha ?? src.opacity)
  if (Number.isFinite(alpha)) out.alpha = Math.max(0, Math.min(1, alpha))
  if (typeof src.font === 'string') out.font = src.font
  const size = Number(src.size ?? src.fontSize)
  if (Number.isFinite(size)) out.size = size
  if (typeof src.align === 'string') out.align = src.align as CanvasTextAlign
  if (typeof src.baseline === 'string') {
    out.baseline = src.baseline as CanvasTextBaseline
  }
  if (typeof src.bold === 'boolean') out.bold = src.bold
  if (Array.isArray(src.dash)) out.dash = src.dash.map(Number)
  if (typeof src.close === 'boolean') out.close = src.close
  const radius = Number(src.radius)
  if (Number.isFinite(radius)) out.radius = radius
  if (typeof src.flipX === 'boolean') out.flipX = src.flipX
  if (typeof src.flipY === 'boolean') out.flipY = src.flipY
  if (typeof src.smooth === 'boolean') out.smooth = src.smooth
  const rotation = Number(src.rotation)
  if (Number.isFinite(rotation)) out.rotation = rotation
  const scale = Number(src.scale)
  if (Number.isFinite(scale)) out.scale = scale
  return out
}

function parseStyleOverride(value?: LppValue): Partial<DrawStyle> | number | undefined {
  const p = plain(value)
  if (typeof p === 'number') return p
  return sanitizeStyle(p)
}

function pointsFromValue(value?: LppValue): number[][] {
  const raw = plain(value)
  if (!Array.isArray(raw)) throw new Error('Canvas: points must be an Array')
  const nums: number[] = []
  const pairs: number[][] = []
  for (const item of raw) {
    if (Array.isArray(item) && item.length >= 2) {
      pairs.push([Number(item[0]), Number(item[1])])
    } else if (typeof item === 'number') {
      nums.push(item)
    }
  }
  if (pairs.length > 0) return pairs
  if (nums.length >= 6 && nums.length % 2 === 0) {
    const result: number[][] = []
    for (let i = 0; i < nums.length; i += 2) result.push([nums[i], nums[i + 1]])
    return result
  }
  throw new Error('Canvas: points must be [x, y] pairs or a flat [x1, y1, ...] array')
}

function requireNumber(value: number | undefined, name: string): number {
  if (value === undefined || !Number.isFinite(value)) {
    throw new Error(`Canvas: "${name}" must be a number`)
  }
  return value
}

/** Build the lpp builtin `Canvas` utility object. */
export default function (global: Record<string, LppValue>) {
  const native = (fn: LppFn) =>
    LppFunction.native(({ args }) =>
      async(function* () {
        try {
          const result = fn(args)
          if (isPromise(result)) {
            const settled: { ok: boolean; value?: unknown; err?: unknown } =
              yield (result as PromiseLike<unknown>).then(
                value => ({ ok: true, value }),
                err => ({ ok: false, err })
              )
            if (!settled.ok) {
              const message =
                settled.err instanceof Error
                  ? settled.err.message
                  : String(settled.err)
              return raise(
                yield (global.Error as LppFunction).construct([
                  new LppConstant(message)
                ])
              )
            }
            return new LppReturn(toLpp(settled.value))
          }
          return new LppReturn(toLpp(result))
        } catch (e) {
          const message = e instanceof Error ? e.message : String(e)
          return raise(
            yield (global.Error as LppFunction).construct([
              new LppConstant(message)
            ])
          )
        }
      })
    )

  const methods: [string, LppFn][] = [
    // ---- overlay management ----
    ['init', () => Stage.getStageInfo()],
    ['size', () => Stage.getStageInfo()],
    ['clear', () => Stage.clearCanvas()],
    [
      'show',
      () => {
        Stage.setVisible(true)
        return true
      }
    ],
    [
      'hide',
      () => {
        Stage.setVisible(false)
        return false
      }
    ],
    [
      'visible',
      args => Stage.setVisible(args.length ? Boolean(bool(args[0]) ?? true) : undefined)
    ],
    ['opacity', args => Stage.setOpacity(requireNumber(num(args[0]), 'opacity'))],
    ['zIndex', args => Stage.setZIndex(requireNumber(num(args[0]), 'zIndex'))],
    [
      'coord',
      args => {
        const mode = str(args[0])
        if (mode !== 'scratch' && mode !== 'pixel' && mode !== undefined) {
          throw new Error('Canvas: coord mode must be "scratch" or "pixel"')
        }
        return Stage.setCoordMode(mode)
      }
    ],

    // ---- shared style / default state ----
    [
      'style',
      args => {
        const p = plain(args[0])
        if (p === undefined) return Stage.getDefaultStyle()
        return Stage.setDefaultStyle(sanitizeStyle(p))
      }
    ],
    ['resetStyle', () => Stage.resetDefaultStyle()],
    [
      'fill',
      args => {
        const color = str(args[0])
        if (color === undefined) throw new Error('Canvas: fill expects a color string')
        return Stage.setDefaultStyle({
          fill: color === 'none' || color === 'transparent' ? null : color
        })
      }
    ],
    [
      'stroke',
      args => {
        const color = str(args[0])
        if (color === undefined) throw new Error('Canvas: stroke expects a color string')
        return Stage.setDefaultStyle({
          stroke: color === 'none' || color === 'transparent' ? null : color
        })
      }
    ],
    [
      'lineWidth',
      args => Stage.setDefaultStyle({ lineWidth: requireNumber(num(args[0]), 'lineWidth') })
    ],
    [
      'alpha',
      args =>
        Stage.setDefaultStyle({
          alpha: Math.max(0, Math.min(1, requireNumber(num(args[0]), 'alpha')))
        })
    ],

    // ---- shapes ----
    [
      'rect',
      args =>
        Stage.drawRect(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          requireNumber(num(args[2]), 'w'),
          requireNumber(num(args[3]), 'h'),
          num(args[4]) ?? 0,
          parseStyleOverride(args[5])
        )
    ],
    [
      'roundRect',
      args =>
        Stage.drawRect(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          requireNumber(num(args[2]), 'w'),
          requireNumber(num(args[3]), 'h'),
          requireNumber(num(args[4]), 'radius'),
          parseStyleOverride(args[5])
        )
    ],
    [
      'circle',
      args =>
        Stage.drawCircle(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          requireNumber(num(args[2]), 'r'),
          parseStyleOverride(args[3])
        )
    ],
    [
      'ellipse',
      args =>
        Stage.drawEllipse(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          requireNumber(num(args[2]), 'rx'),
          requireNumber(num(args[3]), 'ry'),
          parseStyleOverride(args[4])
        )
    ],
    [
      'arc',
      args =>
        Stage.drawArc(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          requireNumber(num(args[2]), 'r'),
          requireNumber(num(args[3]), 'startDeg'),
          requireNumber(num(args[4]), 'endDeg'),
          parseStyleOverride(args[5])
        )
    ],
    [
      'line',
      args =>
        Stage.drawLine(
          requireNumber(num(args[0]), 'x1'),
          requireNumber(num(args[1]), 'y1'),
          requireNumber(num(args[2]), 'x2'),
          requireNumber(num(args[3]), 'y2'),
          parseStyleOverride(args[4])
        )
    ],
    [
      'triangle',
      args =>
        Stage.drawPolygon(
          [
            [requireNumber(num(args[0]), 'x1'), requireNumber(num(args[1]), 'y1')],
            [requireNumber(num(args[2]), 'x2'), requireNumber(num(args[3]), 'y2')],
            [requireNumber(num(args[4]), 'x3'), requireNumber(num(args[5]), 'y3')]
          ],
          parseStyleOverride(args[6])
        )
    ],
    [
      'polygon',
      args => Stage.drawPolygon(pointsFromValue(args[0]), parseStyleOverride(args[1]))
    ],
    [
      'point',
      args =>
        Stage.drawCircle(
          requireNumber(num(args[0]), 'x'),
          requireNumber(num(args[1]), 'y'),
          num(args[2]) ?? 2,
          // Only suppress the stroke when no style override was supplied.
          // parseStyleOverride(undefined) yields {} (truthy), so `??` here
          // would never fall through to the no-stroke default.
          args[3] === undefined ? { stroke: null } : parseStyleOverride(args[3])
        )
    ],
    [
      'text',
      args => {
        const text = str(args[0])
        if (text === undefined) throw new Error('Canvas: text must be a string')
        return Stage.drawText(
          text,
          requireNumber(num(args[1]), 'x'),
          requireNumber(num(args[2]), 'y'),
          parseStyleOverride(args[3])
        )
      }
    ],

    // ---- costume rendering ----
    [
      'costumeName',
      () => Stage.resolveCostume(Stage.getActiveTarget()).name ?? ''
    ],
    [
      'costumeCount',
      () => Stage.getActiveTarget()?.sprite?.costumes?.length ?? 0
    ],
    [
      'costumes',
      () =>
        (Stage.getActiveTarget()?.sprite?.costumes ?? []).map(
          (c: any) => c.name ?? ''
        )
    ],
    [
      'costume',
      args => {
        const target = Stage.getActiveTarget()
        const keyRaw = plain(args[0])
        const key =
          typeof keyRaw === 'string' || typeof keyRaw === 'number'
            ? keyRaw
            : undefined
        const costume = Stage.resolveCostume(target, key)
        const styleRaw = plain(args[5])
        const styleOverride =
          typeof styleRaw === 'number'
            ? { alpha: Math.max(0, Math.min(1, styleRaw)) }
            : sanitizeStyle(styleRaw)
        const options: Partial<CostumeDrawOptions> = {
          x: num(args[1]) ?? 0,
          y: num(args[2]) ?? 0,
          scale: num(args[3]) ?? 1,
          rotation: num(args[4]) ?? 0,
          alpha: styleOverride.alpha ?? 1,
          flipX: Boolean(styleOverride.flipX),
          flipY: Boolean(styleOverride.flipY),
          smooth: styleOverride.smooth !== false
        }
        if (styleOverride.rotation !== undefined) {
          options.rotation = styleOverride.rotation
        }
        if (styleOverride.scale !== undefined) options.scale = styleOverride.scale
        return Stage.drawCostume(costume, options)
      }
    ]
  ]

  const canvas = new LppObject(
    new Map<string, LppValue>(
      methods.map(([name, fn]) => [name, native(fn)] as [string, LppValue])
    )
  )
  global.Canvas = canvas
}
