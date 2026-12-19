import { LppFunction, LppObject, LppValue, LppDOM } from '../type'
import { LppReturn } from '../context'

export default function (global: Record<string, LppValue>) {
  global.DOM = LppFunction.native(
    (_ctx) => new LppReturn(new LppDOM()),
    new LppObject(new Map(), undefined)
  )
}