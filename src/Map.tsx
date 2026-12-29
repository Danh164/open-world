import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronRight, Eye, Footprints, Landmark, Mountain, Navigation, Trees, Waves, Wheat, X } from 'lucide-react'
import { location, useGame } from './game'
import { bounds, channelX, heightAt, inField, randomSequence, tramDistance } from './terrain'
import { spotById } from './story'
import { distance, placeById, places, routeTo, trails, type Place, type Point } from './trails'
import './map.css'

const width = bounds.east - bounds.west
const height = bounds.south - bounds.north
const pixels = 2
const icons = { peak:Mountain, temple:Landmark, water:Waves, field:Wheat, forest:Trees, view:Eye }
const ramps = ['#d9d586','#c6cc79','#aac474','#90b263','#78a35d','#67985a','#568b54','#497f50','#387650','#326c4b','#2f664e']
let chart: HTMLCanvasElement | undefined

function path(ctx:CanvasRenderingContext2D, points:Point[]) {
  ctx.beginPath()
  for (const p of points) ctx.lineTo(p.x,p.z)
}

// Vẽ nền một lần. Vị trí và lộ trình được cập nhật trên một lớp riêng.
function drawChart() {
  const canvas = document.createElement('canvas')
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
  return canvas
}

function paintMap(canvas: HTMLCanvasElement, full: boolean, route:Point[], target:Place, reached:boolean) {
  chart ??= drawChart()
  const ctx = canvas.getContext('2d')!
  const size = canvas.width
  const span = full ? width : 140
  const ratio = size/span
  const cx=full ? bounds.west+width/2 : location.x
  const cz=full ? bounds.north+height/2 : location.z
  ctx.fillStyle='#638961'
  ctx.fillRect(0,0,size,size)
  ctx.save()
  ctx.translate(size/2,size/2)
  ctx.scale(ratio,ratio)
  ctx.translate(-cx,-cz)
  ctx.drawImage(chart,bounds.west,bounds.north,width,height)
  if (useGame.getState().season==='flood') {
    ctx.fillStyle='#4aa7a0'
    for (const top of [116,150]) {
      ctx.fillRect(20,top,132,28)
      ctx.fillStyle='#b9ebce'
      for (let i=0;i<23;i++) ctx.fillRect(23+(i*41)%122,top+2+(i*7)%24,4,.8)
      ctx.fillStyle='#4aa7a0'
    }
  }
  if (!reached && route.length) {
    path(ctx,[location,...route])
    ctx.strokeStyle='#805523'
    ctx.lineJoin='round'
    ctx.lineCap='round'
    ctx.lineWidth=full ? 6:4
    ctx.stroke()
    ctx.strokeStyle='#ffb52b'
    ctx.lineWidth=full ? 4.4:2.8
    ctx.stroke()
    ctx.strokeStyle='#fff5b9'
    ctx.setLineDash([0.7,full ? 7:4])
    ctx.lineWidth=1.8
    ctx.stroke()
  }
  ctx.restore()
  const project = (p:Point, clamp=false) => {
    const dx=(p.x-cx)*ratio,dz=(p.z-cz)*ratio
    const n=clamp?Math.max(1,Math.hypot(dx,dz)/(size*.404)):1
    return [size/2+dx/n,size/2+dz/n] as const
  }
  if (!full) {
    ctx.save()
    ctx.lineWidth=2.3
    ctx.strokeStyle='#ffe8ac'
    for(const p of places) {
      if (p.id===target.id || distance(p,location)>60 || distance(p,location)<5) continue
      const [x,z]=project(p)
      ctx.fillStyle=p.kind==='peak'?'#134532':'#90502e'
      ctx.beginPath()
      ctx.arc(x,z,p.kind==='peak'?9:6,0,Math.PI*2)
      ctx.fill()
      ctx.stroke()
    }
    ctx.restore()
    if (!reached) {
      ctx.save()
      ctx.translate(...project(target,true))
      ctx.rotate(Math.PI/4)
      ctx.fillStyle='#ffa21c'
      ctx.strokeStyle='#fff4bb'
      ctx.shadowColor='#36431e'
      ctx.shadowBlur=6
      ctx.lineWidth=4
      ctx.fillRect(-12,-12,24,24)
      ctx.strokeRect(-12,-12,24,24)
      ctx.restore()
    }
  }
  ctx.save()
  ctx.translate(...project(location))
  ctx.rotate(location.yaw)
  ctx.fillStyle='#fffef5'
  ctx.strokeStyle='#164453'
  ctx.lineWidth=4
  ctx.lineJoin='round'
  ctx.shadowColor='#143424'
  ctx.shadowBlur=8
  ctx.beginPath()
  ctx.moveTo(0,-25)
  ctx.lineTo(-17,17)
  ctx.lineTo(0,10)
  ctx.lineTo(17,17)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

export function MiniMap() {
  const ref=useRef<HTMLCanvasElement>(null!)
  const { open,target,reached:arrived,mode,season }=useGame()
  const reached=arrived || mode==='boat'
  useEffect(()=>{
    let x=Infinity,z=Infinity,angle=Infinity,origin={x,z}
    let route:Point[]=[]
    const redraw=()=>{
      if (Math.hypot(x-location.x,z-location.z)<.12 && Math.abs(angle-location.yaw)<.008) return
      if (!reached && distance(origin,location)>3) {
        origin={x:location.x,z:location.z}
        route=routeTo(origin,target)
      }
      paintMap(ref.current,false,route,target,reached)
      x=location.x
      z=location.z
      angle=location.yaw
    }
    redraw()
    const timer=window.setInterval(redraw,65)
    return ()=>clearInterval(timer)
  },[target,reached,season])
  return <button className="minimap" onClick={()=>open('map')} aria-label="Mở bản đồ" title="Bản đồ Thất Sơn (M)">
    <canvas ref={ref} width="300" height="300" />
    <div className="north">B</div><kbd>M</kbd>
  </button>
}

function Pin({ place, active, select, visited }: {
  place:Place; active:boolean; select:()=>void; visited:boolean
}) {
  const Icon=icons[place.kind]
  const left=(place.x-bounds.west)*100/width
  const top=(place.z-bounds.north)*100/height
  return <button type="button" key={place.id} className={'pin pin-'+place.id}
    style={{left:left+'%',top:top+'%'}} aria-label={'Chọn '+place.name} onClick={select} aria-pressed={active}>
    <span className="medal"><Icon size={17}/>{visited && <Check size={12}/>}</span>
    <span className="pin-name">{place.kind==='peak'?place.alias:place.name}</span>
  </button>
}

export function Atlas() {
  const {target, visited, navigate, open}=useGame()
  const home=placeById[spotById[target.id]?.home ?? target.id]
  const [selected,select]=useState(home.id==='view'?places[0]:home)
  const [mountains,setMountains]=useState(home.id==='view'||home.kind==='peak')
  const ref=useRef<HTMLCanvasElement>(null!)
  const route=useMemo(()=>routeTo(location,selected),[selected])
  const list=places.filter(p=>(p.kind==='peak')===mountains)
  const rows=useRef<HTMLDivElement>(null!)
  useEffect(()=>{
    paintMap(ref.current,true,route,selected,false)
    const focus=rows.current.querySelector<HTMLButtonElement>('button[aria-pressed=true]')
    if (focus) {
      if (focus.offsetTop+focus.offsetHeight>rows.current.scrollTop+rows.current.clientHeight)
        rows.current.scrollTop=focus.offsetTop+focus.offsetHeight-rows.current.clientHeight
      if (focus.offsetTop<rows.current.scrollTop) rows.current.scrollTop=focus.offsetTop
    }
  },[route,selected,mountains])
  function filter(peaks:boolean) {
    setMountains(peaks)
    const group=places.filter(p=>(p.kind==='peak')===peaks)
    select(group.find(p=>p===home)??group[0])
    rows.current.scrollTop=0
  }
  return <div className="atlas">
    <div className="terrain-chart">
      <canvas ref={ref} width="1280" height="1280" aria-label="Đường đi trên bản đồ Thất Sơn" />
      <div className="rose" aria-hidden="true">B<i /></div>
      {list.map(p=><Pin key={p.id} place={p} active={selected===p} visited={visited.includes(p.id)} select={()=>select(p)} />)}
      <div className="scale"><span/>50 m</div>
    </div>
    <section className="atlas-side">
      <button className="close" aria-label="Đóng" onClick={()=>open(null)}><X size={23}/></button>
      <div className="book-title">An Giang</div>
      <h2 id="title">Bản đồ Thất Sơn</h2>
      <div className="atlas-tabs">
        <button aria-pressed={mountains} onClick={()=>filter(true)}><Mountain size={17}/>Bảy núi</button>
        <button aria-pressed={!mountains} onClick={()=>filter(false)}><Trees size={17}/>Cảnh quan</button>
      </div>
      <div className="place-list" ref={rows}>
        {list.map(p=>{
          const Icon=icons[p.kind]
          return <button key={p.id} aria-pressed={selected===p} onClick={()=>select(p)}>
            <span className="place-symbol">{visited.includes(p.id)?<Check size={19}/>:<Icon size={19}/>}</span>
            <span><strong>{p.name}</strong><small>{p.alias}</small></span>
            <span className="place-distance">{Math.round(distance(p,location))} m</span>
            {selected===p && <ChevronRight size={15}/>}
          </button>
        })}
      </div>
      <div className="actions">
        <p><b>{selected.name}</b> · {Math.round(distance(selected,location))} m</p>
        <div>
          <button onClick={()=>navigate(selected)}><Footprints size={17}/>Đặt đích</button>
          <button onClick={()=>navigate(selected,true)}><Navigation size={17}/>Đến gần</button>
        </div>
      </div>
    </section>
  </div>
}
