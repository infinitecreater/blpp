import {
  LppValue,
  LppArray,
  LppObject,
  LppFunction,
  LppConstant,
  Global
} from '../../core'
import { Dialog } from '.'
import { BlocklyInstance } from '../blockly'
import { TypeMetadata, hasMetadata } from '../metadata'
import type { VM } from '../typing'
import type * as ScratchBlocks from 'blockly/core'
import { ScratchMetadata } from '../serialization'
import { LppBoundArg } from '../boundarg'
import * as dialog_exports from './dialog'

export function Inspector(
  Blockly: BlocklyInstance | undefined,
  vm: VM,
  translate: typeof Scratch.translate,
  value: LppValue | LppBoundArg
): HTMLSpanElement {
  function ExtendIcon(
    title: string,
    hideTitle: string,
    onShow: () => void,
    onHide: () => void
  ): HTMLSpanElement {
    let state = false
    const icon = document.createElement('span')
    icon.classList.add('lpp-traceback-icon')
    icon.textContent = '⬓'
    icon.title = `⬓ ${title}`
    icon.addEventListener('click', () => {
      if (state) {
        icon.textContent = '⬓'
        icon.title = `⬓ ${title}`
        onHide()
      } else {
        icon.textContent = '⬔'
        icon.title = `⬔ ${hideTitle}`
        onShow()
      }
      state = !state
    })
    return icon
  }

  function objView(
    value: LppArray | LppObject | LppFunction | LppBoundArg
  ): HTMLUListElement {
    function keyValue(
      index: string,
      value: LppValue | LppBoundArg,
      isArray: boolean
    ): HTMLLIElement {
      const subelem = document.createElement('li')
      subelem.append(
        isArray
          ? Dialog.Text(index, 'lpp-code lpp-inspector-number lpp-inspector-key')
          : /^[$_a-zA-Z][$_0-9a-zA-Z]*$/.test(index)
            ? Dialog.Text(
                index,
                `lpp-code lpp-inspector-key${['constructor', 'prototype'].includes(String(index)) ? `-${index}` : ''}`
              )
            : Dialog.Text(
                JSON.stringify(index),
                'lpp-code lpp-inspector-string lpp-inspector-key'
              ),
        Dialog.Text(' → ')
      )
      subelem.append(Inspector(Blockly, vm, translate, value))
      return subelem
    }
    const metadata =
      (value instanceof LppObject || value instanceof LppFunction) &&
      hasMetadata(value)
    const div = document.createElement('ul')
    div.classList.add('lpp-list')
    for (const [index, v] of value.value.entries()) {
      if (
        (!(value instanceof LppFunction) || index !== 'prototype') &&
        index !== 'constructor'
      )
        div.append(
          keyValue(
            String(index),
            v ?? new LppConstant(null),
            value instanceof LppArray || value instanceof LppBoundArg
          )
        )
    }
    if (value instanceof LppFunction)
      div.append(
        keyValue(
          'prototype',
          value.value.get('prototype') ?? new LppConstant(null),
          false
        )
      )
    if (
      value instanceof LppArray ||
      value instanceof LppFunction ||
      value instanceof LppObject
    ) {
      div.append(
        keyValue(
          'constructor',
          value instanceof LppArray
            ? Global.Array
            : (value.value.get('constructor') ??
                (value instanceof LppFunction
                  ? Global.Function
                  : Global.Object)),
          false
        )
      )
    }
    if (metadata && value.metadata instanceof ScratchMetadata) {
      const subelem = document.createElement('li')
      subelem.append(
        Dialog.Text(
          '[[FunctionLocation]]',
          'lpp-code lpp-inspector-key-constructor'
        ),
        Dialog.Text(' → ')
      )
      const traceback = document.createElement('span')
      traceback.classList.add('lpp-code')
      if (
        Blockly &&
        value.metadata.sprite &&
        vm.runtime.getTargetById(value.metadata.sprite)
      ) {
        const workspace =
          Blockly.getMainWorkspace() as ScratchBlocks.WorkspaceSvg
        traceback.classList.add('lpp-traceback-stack-enabled')
        const { sprite, blocks } = value.metadata
        traceback.textContent = blocks[1]
        traceback.title = translate({
          id: 'lpp.tooltip.button.scrollToBlockEnabled',
          default: 'Scroll to this block.',
          description: 'Scroll button text.'
        })
        traceback.addEventListener('click', () => {
          const box =
            Blockly.DropDownDiv.getContentDiv().getElementsByClassName(
              'valueReportBox'
            )[0]
          vm.setEditingTarget(sprite)
          workspace.centerOnBlock(blocks[1], true)
          if (box) {
            Blockly.DropDownDiv.hideWithoutAnimation()
            Blockly.DropDownDiv.clearContent()
            Blockly.DropDownDiv.getContentDiv().append(box)
            Blockly.DropDownDiv.showPositionedByBlock(
              workspace as unknown as ScratchBlocks.Field<unknown>,
              workspace.getBlockById(blocks[1]) as ScratchBlocks.BlockSvg
            )
          }
        })
      } else {
        traceback.classList.add('lpp-inspector-null')
        traceback.textContent = 'null'
      }
      subelem.append(traceback)
      div.append(subelem)
    }
    return div
  }

  if (value instanceof LppConstant) {
    if (value.value === null)
      return dialog_exports.Text('null', 'lpp-code lpp-inspector-null')

    switch (typeof value.value) {
      case 'boolean':
      case 'number':
        return dialog_exports.Text(
          String(value.value),
          'lpp-code lpp-inspector-number'
        )
      case 'string':
        return dialog_exports.Text(
          JSON.stringify(value.value),
          'lpp-code lpp-inspector-string'
        )
      case 'object': {
        const v = value.value as any
        if (typeof Node !== 'undefined' && v instanceof Node) {
          const tag =
            'tagName' in v && typeof (v as Element).tagName === 'string'
              ? (v as Element).tagName.toLowerCase()
              : v.constructor.name
          return dialog_exports.Text(
            `<${tag}>`,
            'lpp-code lpp-inspector-null'
          )
        }
        try {
          return dialog_exports.Text(
            String(v),
            'lpp-code lpp-inspector-string'
          )
        } catch {
          return dialog_exports.Text(
            '[object]',
            'lpp-code lpp-inspector-null'
          )
        }
      }
      case 'function': {
        const v = value.value as any
        return dialog_exports.Text(
          `<function ${v.name || 'anonymous'}>`,
          'lpp-code lpp-inspector-null'
        )
      }
      case 'symbol':
        return dialog_exports.Text(
          String(value.value),
          'lpp-code lpp-inspector-string'
        )
    }
  } else if (
    value instanceof LppArray ||
    value instanceof LppObject ||
    value instanceof LppFunction ||
    value instanceof LppBoundArg
  ) {
    const generateSummary = (
      value: LppArray | LppObject | LppFunction | LppBoundArg
    ): HTMLSpanElement => {
      let code: HTMLSpanElement
      if (value instanceof LppArray) {
        code = Dialog.Text(
          value.value.length === 0 ? '[]' : '[...]',
          'lpp-code'
        )
      } else if (value instanceof LppFunction) {
        const metadata = hasMetadata(value)
        code = Dialog.Text(
          `${metadata && value.metadata instanceof TypeMetadata && (value.metadata.type === 'asyncFunction' || value.metadata.type === 'asyncGeneratorFunction') ? 'async ' : ''}f${metadata && value.metadata instanceof TypeMetadata && (value.metadata.type === 'generatorFunction' || value.metadata.type === 'asyncGeneratorFunction') ? '*' : ''} (${metadata && value.metadata instanceof TypeMetadata ? value.metadata.signature.join(', ') : ''})`,
          'lpp-code'
        )
        code.style.fontStyle = 'italic'
      } else if (value instanceof LppObject) {
        code = Dialog.Text(value.value.size === 0 ? '{}' : '{...}', 'lpp-code')
      } else {
        code = Dialog.Text(
          value.value.length === 0 ? '()' : '(...)',
          'lpp-code'
        )
      }
      if (
        Blockly &&
        (value instanceof LppFunction || value instanceof LppObject) &&
        hasMetadata(value) &&
        value.metadata instanceof ScratchMetadata &&
        value.metadata.sprite &&
        vm.runtime.getTargetById(value.metadata.sprite)
      ) {
        const workspace =
          Blockly.getMainWorkspace() as ScratchBlocks.WorkspaceSvg
        const { sprite, blocks } = value.metadata
        code.title = translate({
          id: 'lpp.tooltip.button.scrollToBlockEnabled',
          default: 'Scroll to this block.',
          description: 'Scroll button text.'
        })
        code.classList.add('lpp-traceback-stack-enabled')
        code.addEventListener('click', () => {
          const box =
            Blockly.DropDownDiv.getContentDiv().getElementsByClassName(
              'valueReportBox'
            )[0]
          vm.setEditingTarget(sprite)
          workspace.centerOnBlock(blocks[1], true)
          if (box) {
            Blockly.DropDownDiv.hideWithoutAnimation()
            Blockly.DropDownDiv.clearContent()
            Blockly.DropDownDiv.getContentDiv().append(box)
            Blockly.DropDownDiv.showPositionedByBlock(
              workspace as unknown as ScratchBlocks.Field<unknown>,
              workspace.getBlockById(blocks[1]) as ScratchBlocks.BlockSvg
            )
          }
        })
      } else {
        code.addEventListener('click', () => {
          btn.click()
        })
      }
      return code
    }
    let v: HTMLUListElement
    const btn = ExtendIcon(
      translate({
        id: 'lpp.tooltip.button.help.more',
        default: 'Show detail.',
        description: 'Show detail button.'
      }),
      translate({
        id: 'lpp.tooltip.button.help.less',
        default: 'Hide detail.',
        description: 'Hide detail button.'
      }),
      () => {
        if (code) {
          code.remove()
          code = generateSummary(value)
          span.append(code)
        }
        span.append((v = objView(value)))
      },
      () => {
        v?.remove()
        if (code) {
          code.remove()
          code = generateSummary(value)
          span.append(code)
        }
      }
    )
    let code: HTMLSpanElement = generateSummary(value)
    const span = document.createElement('span')
    span.style.lineHeight = '80%'
    span.append(btn, Dialog.Text(' '), code)
    return span
  }
  throw new Error('lpp: unknown value')
}

if (Dialog.globalStyle) {
  Dialog.globalStyle.textContent += `
.lpp-inspector-null { color: gray; user-select: text; }
.lpp-inspector-key { font-weight: bold; user-select: text; }
.lpp-inspector-key-prototype { font-weight: bold; color: gray; user-select: text; }
.lpp-inspector-key-constructor { color: gray; user-select: text; }
.lpp-inspector-number { color: blue; user-select: text; }
.lpp-inspector-string { color: green; user-select: text; }
`
}