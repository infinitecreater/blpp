// src/core/type/dom.ts
import { LppValue, LppError, LppBinaryOperator, LppUnaryOperator } from './base'
import { LppReference } from './reference'
import { LppConstant } from './constant'
import { LppFunction } from './function'
import { LppObject } from './object'
import { equal, compare, asBoolean } from '../helper'
import Global from '../global'

export class LppDOM extends LppObject {
  private static readonly READABLE = [
    'canvas',
    'width',
    'height',
    'id',
    'className',
    'tagName',
    'textContent',
    'style',
    'parent'
  ] as const

  /** 真实 DOM 元素 */
  public element: HTMLElement

  private getCanvasEl(): HTMLCanvasElement | null {
    return (
      ((globalThis as any).vm?.runtime?.renderer?.canvas as
        | HTMLCanvasElement
        | undefined) ?? null
    )
  }

  private syncMap(map: Map<string, LppValue>): void {
    const el = this.element
    if (!el) return
    map.set('id', new LppConstant(el.id))
    map.set('className', new LppConstant(el.className))
    map.set('tagName', new LppConstant(el.tagName.toLowerCase()))
    map.set('textContent', new LppConstant(el.textContent ?? ''))
    if (el instanceof HTMLCanvasElement) {
      map.set('width', new LppConstant(el.width))
      map.set('height', new LppConstant(el.height))
    }
  }

  get(key: string): LppValue | LppReference {
    const el = this.element
    switch (key) {
      case 'constructor':
        return Global.DOM
      case 'canvas': {
        const c = el instanceof HTMLCanvasElement ? el : this.getCanvasEl()
        return c ? new LppConstant(c as any) : new LppConstant(null)
      }
      case 'width':
        return new LppReference(this, 'width', new LppConstant(el instanceof HTMLCanvasElement ? el.width : 0))
      case 'height':
        return new LppReference(this, 'height', new LppConstant(el instanceof HTMLCanvasElement ? el.height : 0))
      case 'id':
        return new LppReference(this, 'id', new LppConstant(el.id))
      case 'className':
        return new LppReference(this, 'className', new LppConstant(el.className))
      case 'tagName':
        return new LppConstant(el.tagName.toLowerCase())
      case 'textContent':
        return new LppReference(this, 'textContent', new LppConstant(el.textContent ?? ''))
      case 'style':
        return new LppReference(this, 'style', new LppConstant(el.style as any))
      case 'parent': {
        const p = el.parentElement
        return p ? new LppReference(this, 'parent', LppDOM.fromElement(p)) : new LppConstant(null)
      }
      default:
        return super.get(key)
    }
  }

  set(key: string, value: LppValue): LppReference {
    const el = this.element
    switch (key) {
      case 'width':
      case 'height': {
        if (!(value instanceof LppConstant) || typeof value.value !== 'number')
          throw new LppError('invalidArgument')
        if (el instanceof HTMLCanvasElement) {
          el[key] = value.value
          ;(globalThis as any).vm?.runtime?.renderer?.resize?.()
        } else {
          el.style[key] = `${value.value}px`
        }
        return new LppReference(this, key, value)
      }
      case 'id':
        if (!(value instanceof LppConstant) || typeof value.value !== 'string')
          throw new LppError('invalidArgument')
        el.id = value.value
        return new LppReference(this, key, value)
      case 'className':
        if (!(value instanceof LppConstant) || typeof value.value !== 'string')
          throw new LppError('invalidArgument')
        el.className = value.value
        return new LppReference(this, key, value)
      case 'textContent':
        if (!(value instanceof LppConstant)) throw new LppError('invalidArgument')
        el.textContent = String(value.value ?? '')
        return new LppReference(this, key, value)
      case 'style': {
        if (!(value instanceof LppObject)) throw new LppError('invalidArgument')
        for (const [k, v] of value.value.entries()) {
          if (v instanceof LppConstant) {
            const val = v.value
            if (typeof val === 'string' || typeof val === 'number') {
              const str = typeof val === 'number' ? `${val}px` : val
              if (k.includes('-')) el.style.setProperty(k, str)
              else (el.style as any)[k] = str
            }
          }
        }
        return new LppReference(this, key, value)
      }
      default:
        throw new LppError('assignOfConstant')
    }
  }

  appendChild(child: LppDOM): void {
    this.element.appendChild(child.element)
  }

  appendToStage(): void {
    const canvas = this.getCanvasEl()
    if (canvas?.parentElement) {
      canvas.parentElement.appendChild(this.element)
    } else {
      document.body.appendChild(this.element)
    }
  }

  has(key: string): boolean {
    if ((LppDOM.READABLE as readonly string[]).includes(key)) return true
    return super.has(key)
  }

  instanceof(fn: LppFunction): boolean {
    return fn === Global.DOM
  }

  toString(): string {
    return `<LppDOM ${this.element?.tagName?.toLowerCase() ?? '?'}>`
  }

  calc(op: LppBinaryOperator | LppUnaryOperator, rhs?: LppValue): LppValue {
    if (rhs) {
      switch (op) {
        case '=':
          throw new LppError('assignOfConstant')
        case '==':
          return new LppConstant(equal(this, rhs))
        case '!=':
          return new LppConstant(!equal(this, rhs))
        case '>':
        case '<':
        case '>=':
        case '<=':
          return new LppConstant(compare(this, op, rhs))
        case '&&':
        case '||': {
          const left = asBoolean(this)
          const right = asBoolean(rhs)
          return new LppConstant(op === '&&' ? left && right : left || right)
        }
        default:
          return new LppConstant(NaN)
      }
    }
    switch (op) {
      case '!':
        return new LppConstant(!asBoolean(this))
      default:
        return new LppConstant(NaN)
    }
  }

  static fromElement(el: HTMLElement): LppDOM {
    return new LppDOM(el)
  }

  static createElement(tag: string): LppDOM {
    return LppDOM.fromElement(document.createElement(tag))
  }

  constructor(element?: HTMLElement) {
    super(new Map(), Global.DOM as LppFunction)

    if (!element) {
      const canvas = (globalThis as any).vm?.runtime?.renderer?.canvas as
        | HTMLCanvasElement
        | undefined
      element = canvas ?? document.createElement('div')
    }
    this.element = element

    const rawMap = this.value
    Object.defineProperty(this, 'value', {
      configurable: true,
      get: () => {
        this.syncMap(rawMap)
        return rawMap
      }
    })
  }
}