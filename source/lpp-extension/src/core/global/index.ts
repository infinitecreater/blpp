import { LppValue } from '../type'
import Type from './type'
import Error from './error'
import JSON from './JSON'
import Math from './Math'
import DOM from './DOM'
import Canvas from './Canvas'

const global: Record<string, LppValue> = {}
Type(global)
Error(global)
JSON(global)
Math(global)
DOM(global)
Canvas(global)
export default global