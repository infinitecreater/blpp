import { LppValue, LppConstant, LppObject, LppFunction, LppArray } from '../type'
import { LppReturn } from '../context'
import { async, raise, isPromise } from '../helper'
import * as Input from '../input/tracker'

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

function keyArg(value?: LppValue): string | undefined {
  const raw = str(value)
  return raw === undefined ? undefined : Input.normalizeKey(raw)
}

/** Build the lpp builtin `Keyboard` utility object. */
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
    [
      'down',
      args => {
        const key = keyArg(args[0])
        if (!key) throw new Error('Keyboard: down(key) requires a key name')
        return Input.keyDown(key)
      }
    ],
    [
      'pressed',
      args => (args.length ? Input.consumePress(keyArg(args[0])) : Input.consumePress())
    ],
    ['pressedKeys', () => Input.pressedKeys()],
    ['downKeys', () => Input.downKeys()],
    ['last', () => Input.lastKey()],
    [
      'shift',
      () => Input.keyDown('shift') || Input.keyDown('shiftleft') || Input.keyDown('shiftright')
    ],
    [
      'ctrl',
      () => Input.keyDown('control') || Input.keyDown('controlleft') || Input.keyDown('controlright')
    ],
    [
      'alt',
      () => Input.keyDown('alt') || Input.keyDown('altleft') || Input.keyDown('altright')
    ],
    ['reset', () => { Input.reset(); return true }]
  ]

  global.Keyboard = new LppObject(
    new Map<string, LppValue>(
      methods.map(([name, fn]) => [name, native(fn)] as [string, LppValue])
    )
  )
}
