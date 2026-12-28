import { useEffect, useRef } from 'react'
import { location, useGame } from './game'
import { goal, heightAt, pathX, randomSequence, start, tower } from './terrain'

const pixels = 3, tileSize = 256 * pixels
let chart: HTMLCanvasElement | null = null
function drawChart() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = tileSize
  const ctx = canvas.getContext('2d')!
  const rnd = randomSequence(23)
  const ramps = ['#dcd590','#bbc774','#99b960','#7ca956','#6b9e50','#62934d','#578742','#427b46','#437043','#386449','#355e41']
  const cell = 1
  for (let z = -152; z < 104; z += cell) {
    for (let x = -128; x < 128; x += cell) {
      const y = heightAt(x,z)
      const i = Math.min(ramps.length - 1, Math.floor(y / 2.5))
      ctx.fillStyle = y <= 0 ? '#4baeb1' : ramps[i]
      ctx.fillRect((x + 128) * pixels, (z + 152) * pixels, pixels, pixels)
      if (y > 0 && y % 2.5 < 0.24) {
        ctx.fillStyle = 'rgba(255,238,153,.29)'
        ctx.fillRect((x+128)*pixels, (z+152)*pixels, pixels, 1.5)
      }
    }
  }
  ctx.scale(pixels, pixels)
  ctx.translate(128, 152)
  for (let i = 0; i < 2900; ++i) {
    const x = rnd() * 256 - 128, z = rnd() * 256 - 152
    if (Math.abs(pathX(z) - x) < 4) continue
    const r = rnd() * 1.9 + 0.9
    if (heightAt(x,z) < 0.15) {
      ctx.fillStyle = '#9dd4c5'
      ctx.fillRect(x, z, r * 1.6, 0.27)
    } else {
      ctx.fillStyle = rnd() < 0.5 ? '#18463365' : '#365b2e63'
      ctx.beginPath()
      ctx.arc(x, z, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#d6e27d44'
      ctx.beginPath()
      ctx.arc(x - r * 0.25, z - 0.4 * r, r * 0.66, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let z = -65; z <= 104; z += 0.5) ctx.lineTo(pathX(z), z)
  ctx.strokeStyle = '#7e683e'
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.strokeStyle = '#ffe2a2'
  ctx.lineWidth = 2.75
  ctx.stroke()
  return canvas
}

function paintMap(canvas: HTMLCanvasElement, full: boolean) {
  chart ??= drawChart()
  const ctx = canvas.getContext('2d')!
  const size = canvas.width
  const cx = full ? 0 : location.x, cz = full ? -24 : location.z
  const ratio = size / (full ? 256 : 100)
  const project = (x: number, z: number) => {
    const dx = (x - cx) * ratio, dz = (z - cz) * ratio
    const scale = full ? 1 : Math.max(1, Math.hypot(dx, dz) / (size * 0.414))
    return [size / 2 + dx / scale, size / 2 + dz / scale] as const
  }
  ctx.fillStyle = '#54755d'
  ctx.fillRect(0,0,size,size)
  ctx.drawImage(chart, size / 2 - (128 + cx) * ratio, size / 2 - (152 + cz) * ratio, 256 * ratio, 256 * ratio)
  ctx.save()
  ctx.shadowColor = '#203d20'
  ctx.shadowBlur = 5
  ctx.lineJoin = 'round'
  if (full) {
    ctx.fillStyle = '#fff5d6'
    ctx.font = 'bold 24px "Be Vietnam Pro", sans-serif'
    for (const [point, label] of [[tower, 'Tháp chùa'], [start,'Đầu đường mòn'], [goal,'Điểm ngắm cảnh']] as const) {
      const [x,z] = project(point.x, point.z)
      ctx.beginPath()
      ctx.arc(x,z,6,0,Math.PI * 2)
      ctx.fill()
      ctx.fillText(label, x+27, z+7)
    }
  }
  ctx.translate(...project(goal.x, goal.z))
  const s = full ? 0.94 : 1
  ctx.scale(s,s)
  ctx.rotate(Math.PI / 4)
  ctx.fillStyle = '#ffa21c'
  ctx.strokeStyle = '#fff4bb'
  ctx.lineWidth = 4
  ctx.fillRect(-12,-12,24,24)
  ctx.strokeRect(-12,-12,24,24)
  ctx.restore()
  ctx.save()
  ctx.translate(...project(location.x, location.z))
  ctx.rotate(location.yaw)
  ctx.fillStyle = '#fffff7'
  ctx.strokeStyle = '#215361'
  ctx.lineWidth = 4
  ctx.lineJoin = 'round'
  ctx.shadowColor = '#143424'
  ctx.shadowBlur = 8
  ctx.beginPath()
  ctx.moveTo(0, -25)
  ctx.lineTo(-17, 17)
  ctx.lineTo(0,10)
  ctx.lineTo(17,17)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

export function TrailMap({ full = false }: { full?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null!)
  const open = useGame(s => s.open)
  useEffect(() => {
    let x = Infinity, z = Infinity, angle = Infinity
    const redraw = () => {
      if (Math.hypot(x - location.x, z - location.z) < 0.13 && Math.abs(angle - location.yaw) < 0.008) return
      paintMap(ref.current, full)
      x = location.x
      z = location.z
      angle = location.yaw
    }
    redraw()
    if (!full) {
      const timer = window.setInterval(redraw, 65)
      return () => clearInterval(timer)
    }
  }, [full])
  if (full) return <canvas width="768" height="768" ref={ref} className="chart" aria-label="Địa hình núi Cấm và vị trí hiện tại" />
  return <button className="minimap" onClick={() => open('map')} aria-label="Mở bản đồ" title="Bản đồ (M)">
    <canvas ref={ref} width="300" height="300" />
    <div className="north">B</div>
    <kbd>M</kbd>
  </button>
}
