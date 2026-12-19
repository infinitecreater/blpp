import { LppValue } from '../type'
import Type from './type'
import Error from './error'
import JSON from './JSON'
import Math from './Math'
import Canvas from './Canvas'
import Mouse from './Mouse'
import Keyboard from './Keyboard'

const global: Record<string, LppValue> = {}
Type(global)
Error(global)
JSON(global)
Math(global)
Canvas(global)
Mouse(global)
Keyboard(global)
export default global