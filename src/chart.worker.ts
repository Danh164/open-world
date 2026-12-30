import { drawChart } from './chart'

const surface=new OffscreenCanvas(1,1)
drawChart(surface)
const bitmap=surface.transferToImageBitmap()
globalThis.postMessage(bitmap,{transfer:[bitmap]})
