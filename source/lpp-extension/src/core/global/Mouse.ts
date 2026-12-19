import { LppValue, LppConstant, LppObject, LppFunction, LppArray } from '../type'
import { LppReturn } from '../context'
import { async, raise, isPromise } from '../helper'
import * as Input from '../input/tracker'
import type { MouseButton } from '../input/tracker'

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
  return new LppArray(
    Array.isArray(value) ? value.map(v => toLpp(v)) : [toLpp(value)]
  )
}

function str(value?: LppValue): string | undefined {
  return value instanceof LppConstant && typeof value.value === 'string'
    ? value.value
    : undefined
}

function buttonArg(value?: LppValue): MouseButton | undefined {
  const lower = str(value)?.toLowerCase()
  if (lower === 'left' || lower === 'middle' || lower === 'right') return lower
  return undefined
}

/** Build the lpp builtin `Mouse` utility object. */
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
    ['x', () => Input.getMouse().stageX],
    ['y', () => Input.getMouse().stageY],
    ['pixelX', () => Input.getMouse().pixelX],
    ['pixelY', () => Input.getMouse().pixelY],
    ['clientX', () => Input.getMouse().clientX],
    ['clientY', () => Input.getMouse().clientY],
    ['inside', () => Input.getMouse().inside],
    [
      'down',
      args => {
        const button = buttonArg(args[0]) ?? 'left'
        return Input.mouseButtonDown(button)
      }
    ],
    ['left', () => Input.mouseButtonDown('left')],
    ['middle', () => Input.mouseButtonDown('middle')],
    ['right', () => Input.mouseButtonDown('right')],
    [
      'clicked',
      args => Input.consumeClick(args.length ? buttonArg(args[0]) : undefined)
    ],
    ['click', () => Input.consumeClick()],
    ['wheel', () => Input.consumeWheel()],
    ['buttons', () => [...Input.getMouse().buttons]],
    ['reset', () => { Input.reset(); return true }]
  ]

  global.Mouse = new LppObject(
    new Map<string, LppValue>(
      methods.map(([name, fn]) => [name, native(fn)] as [string, LppValue])
    )
  )
}
