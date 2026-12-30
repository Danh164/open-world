import { bounds, channelX, heightAt, inField, randomSequence, tramDistance } from './terrain'
import { trails, type Point } from './trails'
import { farmBuildings } from './homestead'
import { pond, stove, gardenProps } from './harvest'
import { buildings } from './village'

export const width = bounds.east - bounds.west
export const height = bounds.south - bounds.north
const pixels = 2
const ramps = ['#d9d586','#c6cc79','#aac474','#90b263','#78a35d','#67985a','#568b54','#497f50','#387650','#326c4b','#2f664e']

export function path(ctx:CanvasRenderingContext2D|OffscreenCanvasRenderingContext2D, points:Point[]) {
  ctx.beginPath()
  for (const p of points) ctx.lineTo(p.x,p.z)
}

// Vẽ nền một lần. Vị trí và lộ trình được cập nhật trên một lớp riêng.
export function drawChart(canvas:HTMLCanvasElement|OffscreenCanvas) {
  canvas.width=width*pixels
  canvas.height=height*pixels
  const ctx=canvas.getContext('2d')!
  const random=randomSequence(217)
  ctx.scale(pixels,pixels)
  ctx.translate(-bounds.west,-bounds.north)
  for (let z=bounds.north;z<bounds.south;z+=2) {
    let last=0
    for (let x=bounds.west;x<bounds.east;x+=2) {
      const y=heightAt(x,z)
      const band=Math.min(ramps.length-1,Math.floor(y/2.5))
      ctx.fillStyle=y<0.15 ? (x>130 ? '#568e73':'#46b3bb') : ramps[Math.max(band,0)]
      ctx.fillRect(x,z,2,2)
      if (y>0 && band!==last) {
        ctx.fillStyle='#ffefad35'
        ctx.fillRect(x,z,1,2)
      }
      last=band
    }
  }
  ctx.lineCap=ctx.lineJoin='round'
  for (let i=0;i<12200;i++) {
    const x=random()*width+bounds.west, z=random()*height+bounds.north
    if (inField(x,z) || Math.sin(x*.07)+Math.cos(z*.15)>.99) continue
    const r=random()*2.35+0.85
    if (heightAt(x,z)<0.18 && x<130) {
      ctx.fillStyle='#9de3d3'
      ctx.fillRect(x,z,r*1.9,0.55)
    } else {
      ctx.fillStyle=random()<0.5?'#16493455':'#365b2e4a'
      ctx.beginPath()
      ctx.arc(x,z,r,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle='#d6e27d44'
      ctx.beginPath()
      ctx.arc(x-r*0.25,z-0.4*r,r*0.72,0,Math.PI*2)
      ctx.fill()
    }
  }
  for (let i=0;i<8;i++) {
    for (let j=0;j<4;j++) {
      ctx.fillStyle=['#d5bf51','#e8cf64','#abc455','#e0ad4b'][(i+3*j)%4]
      ctx.fillRect(20+16.5*i,116+j*15.5,15.4,14.2)
    }
  }
  ctx.strokeStyle='#42a9a0'
  ctx.lineWidth=6
  ctx.beginPath()
  for(let z=-64;z<58;z++) if(tramDistance(channelX(z),z)<1) ctx.lineTo(channelX(z),z)
  ctx.stroke()
  for(const line of trails) {
    path(ctx,line)
    ctx.lineWidth=5.1
    ctx.strokeStyle='#705f3096'
    ctx.stroke()
    ctx.lineWidth=3.6
    ctx.strokeStyle='#ffe1a2'
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.ellipse(pond.x,pond.z,pond.rx,pond.rz,0,0,Math.PI*2)
  ctx.fillStyle='#2e9d9f'
  ctx.fill()
  ctx.strokeStyle='#fbe9ac'
  ctx.lineWidth=1
  ctx.stroke()
  ctx.fillStyle='#af7038'
  ctx.fillRect(68,32.8,3.6,2.4)
  for (const tree of gardenProps) {
    ctx.fillStyle='#32714c'
    ctx.beginPath()
    ctx.arc(tree.x,tree.z,2.5,0,Math.PI*2)
    ctx.fill()
  }
  const [home,field,coop]=farmBuildings
  for (const site of [field,coop]) {
    ctx.fillStyle='#8a4927'
    ctx.fillRect(site.x-site.width/2,site.z-site.depth/2,site.width,site.depth)
    ctx.fillStyle=site===field?'#87b840':'#ffd373'
    for(let i=-1;i<=1;i++) ctx.fillRect(site.x+2*i-.76,site.z-1.9,1.52,3.8)
  }
  for (const {x,z,width:w,depth:d} of [...buildings,stove,home]) {
    ctx.fillStyle='#64462e'
    ctx.fillRect(x-w/2,z-d/2+.9,w,d)
    ctx.fillStyle=z<49?'#bb492b':'#a66230'
    ctx.fillRect(x-w/2,z-d/2,w,d)
    ctx.fillStyle='#f4b969'
    ctx.fillRect(x-w/2,z-d/2,w,d*.43)
  }
}
