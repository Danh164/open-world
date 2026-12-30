import { drawChart } from './chart'

let chart:HTMLCanvasElement|ImageBitmap|undefined
let worker:Worker|undefined

function stop() {
  worker?.terminate()
  worker=undefined
}

// Vẽ nền bản đồ trong lúc mô-đun 3D và vật lý tải. Không chặn khởi động
// nếu thiết bị thiếu OffscreenCanvas hoặc trình duyệt hạn chế Worker.
export function prepareChart() {
  if (typeof OffscreenCanvas==='undefined' || typeof Worker==='undefined') return
  try {
    worker=new Worker(new URL('./chart.worker.ts',import.meta.url),{type:'module'})
    worker.onmessage=({data}:MessageEvent<ImageBitmap>)=>{
      if (chart) data.close()
      else chart=data
      stop()
    }
    worker.onerror=event=>{
      event.preventDefault()
      stop()
    }
  } catch { stop() }
}

export function chartImage() {
  if (!chart) {
    stop()
    chart=document.createElement('canvas')
    drawChart(chart)
  }
  return chart
}
