import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronRight, House, Eye, Footprints, Landmark, Mountain, Navigation, Store, Trees, Waves, Wheat, X } from 'lucide-react'
import { location, useGame } from './game'
import { bounds } from './terrain'
import { width, height, path } from './chart'
import { farmSites } from './homestead'
import { chartImage } from './mapSource'
import { spotById } from './story'
import { distance, placeById, places, routeTo, type Place, type Point } from './trails'
import './map.css'

const farmPin={...farmSites.home,alias:'Trồng bắp · Nuôi gà · Chăm cún'}
const atlasPlaces=[...places,farmPin]
const icons = { peak:Mountain, temple:Landmark, water:Waves, field:Wheat, forest:Trees, view:Eye, market:Store, garden:Trees, farm:House }

function paintMap(canvas: HTMLCanvasElement, full: boolean, route:Point[], target:Place, reached:boolean) {
  const chart=chartImage()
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
  const home=target.kind==='farm' && target.id!==farmSites.trade.id ? farmPin
    : target.kind==='garden' || target.kind==='farm' ? placeById.market : placeById[spotById[target.id]?.home ?? target.id]
  const [selected,select]=useState(home.id==='view'?places[0]:home)
  const [mountains,setMountains]=useState(home.id==='view'||home.kind==='peak')
  const ref=useRef<HTMLCanvasElement>(null!)
  const route=useMemo(()=>routeTo(location,selected),[selected])
  const list=atlasPlaces.filter(p=>(p.kind==='peak')===mountains)
  const rows=useRef<HTMLDivElement>(null!)
  useEffect(()=>{
    paintMap(ref.current,true,route,selected,false)
    // Hộp thoại chỉ có chiều cao sau showModal và khi xoay điện thoại.
    const container=rows.current
    const observer=new ResizeObserver(()=>{
      const focus=container.querySelector<HTMLButtonElement>('button[aria-pressed=true]')
      if (!focus || !container.clientHeight) return
      const bottom=focus.offsetTop+focus.offsetHeight
      if (bottom>container.scrollTop+container.clientHeight) container.scrollTop=bottom-container.clientHeight
      if (focus.offsetTop<container.scrollTop) container.scrollTop=focus.offsetTop
    })
    observer.observe(container)
    return ()=>observer.disconnect()
  },[route,selected,mountains])
  function filter(peaks:boolean) {
    setMountains(peaks)
    const group=atlasPlaces.filter(p=>(p.kind==='peak')===peaks)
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
          return <button key={p.id} style={{height:100/list.length+'%'}} aria-pressed={selected===p} onClick={()=>select(p)}>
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
