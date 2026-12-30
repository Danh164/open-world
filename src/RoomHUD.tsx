import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  Archive, Check, DoorOpen, Footprints, House, MousePointer2, PaintRoller,
  Plus, RotateCw, Shirt, Sofa, Undo2, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { useGame } from './game'
import { houses } from './farm'
import { align, catalogue, center, finishes, nudge, problem, rotate, suggest, type Kind, type Layout, type Piece } from './decor'
import { DecorIcon } from './DecorIcon'
import { normalDistance } from './roomCamera'
import { canSit } from './seating'
import { roomView, sitDown, standUp, useSeat } from './roomView'
import './interior.css'

const kinds=Object.keys(catalogue) as Kind[]
const palettes=Object.keys(finishes) as (keyof typeof finishes)[]
const arrows:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
const choose=(draft:Piece|null)=>useGame.setState({draft})

function RoomView({editing,onZoom}:{editing:boolean;onZoom?:(distance:number)=>void}) {
  const drag=useRef<{id:number;dx:number;dz:number}|null>(null)
  const look=useRef<{id:number;x:number;y:number;moved:boolean}|null>(null)
  function start(e:PointerEvent<HTMLDivElement>) {
    if (e.button!==0 || drag.current || look.current) return
    if (!editing) {
      look.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
      e.currentTarget.setPointerCapture(e.pointerId)
      return
    }
    const {layout,draft}=useGame.getState()
    const hit=roomView.pick(e.clientX,e.clientY,true)
    const selected=draft ?? layout.pieces.find(p=>p.id===hit.id)
    if (!selected) return
    const hold=hit.id===selected.id
    const point=center(selected)
    drag.current={id:e.pointerId,dx:hold?point.x-hit.x:0,dz:hold?point.z-hit.z:0}
    e.currentTarget.setPointerCapture(e.pointerId)
    choose(hold?selected:align(selected,hit))
  }
  function move(e:PointerEvent<HTMLDivElement>) {
    const l=look.current
    if (l && l.id===e.pointerId) {
      const dx=e.clientX-l.x,dy=e.clientY-l.y
      if (!l.moved && Math.hypot(dx,dy)<5) return
      l.moved=true
      const factor=e.pointerType==='touch'?1.4:1
      roomView.walk.turn(dx*factor,dy*factor)
      l.x=e.clientX
      l.y=e.clientY
      return
    }
    const d=drag.current
    const {draft}=useGame.getState()
    if (!d || d.id!==e.pointerId || !draft) return
    const hit=roomView.pick(e.clientX,e.clientY)
    const p=align(draft,{x:hit.x+d.dx,z:hit.z+d.dz})
    if (draft.x!==p.x || draft.z!==p.z) choose(p)
  }
  function release(e:PointerEvent<HTMLDivElement>) {
    const l=look.current
    if (editing || !l || l.id!==e.pointerId || l.moved || Math.hypot(e.clientX-l.x,e.clientY-l.y)>=5) return
    const hit=roomView.pick(e.clientX,e.clientY,true)
    const {pieces}=useGame.getState().layout
    const item=pieces.find(p=>p.id===hit.id)
    if (item?.kind==='wardrobe') return useGame.getState().open('wardrobe')
    if (item && canSit(item)) {
      if (useSeat.getState().phase==='sitting') standUp()
      else sitDown(pieces,item.id)
    } else if (Math.abs(hit.x)<4.5 && Math.abs(hit.z)<3) {
      standUp()
      roomView.destination=hit
    }
  }
  return <div id="room-view" aria-label={editing?'Chọn hoặc kéo đồ trên sàn':'Kéo để nhìn quanh, chạm sàn để đi, chạm ghế hoặc giường để ngồi'}
    onPointerDown={start} onPointerMove={move} onPointerUp={release}
    onWheel={e=>onZoom?.(roomView.walk.distance+e.deltaY*.004)}
    onContextMenu={e=>e.preventDefault()}
    onLostPointerCapture={e=>{
      if (drag.current?.id===e.pointerId) drag.current=null
      if (look.current?.id===e.pointerId) look.current=null
    }}/>
}

function Catalogue({layout,draft,commit}:{layout:Layout;draft:Piece|null;commit:(layout:Layout)=>void}) {
  return <aside className="decor-catalogue" aria-label="Kho nội thất">
    <div className="decor-heading">
      <Sofa/><h2>Nội thất</h2><small>{layout.pieces.length} món đã đặt</small>
    </div>
    <div className="decor-items">
      {kinds.map(kind=>{
        const placed=layout.pieces.filter(p=>p.kind===kind)
        const {name,max}=catalogue[kind]
        const full=placed.length===max
        return <button key={kind} data-kind={kind} aria-pressed={draft?.kind===kind}
          aria-label={(full?'Di chuyển ':'Thêm ')+name.toLowerCase()}
          onClick={()=>{
            if (!full && (draft?.kind!==kind || !placed.length)) return choose(suggest(kind,layout.pieces))
            const index=placed.findIndex(p=>p.id===draft?.id)
            if (!full && index===placed.length-1) choose(suggest(kind,layout.pieces))
            else choose(placed[(index+1)%placed.length])
          }}>
          <DecorIcon kind={kind}/><span>{name}</span>
          <i>{full?<Check/>:placed.length?placed.length+'/'+max:<Plus/>}</i>
        </button>
      })}
    </div>
    <div className="decor-themes">
      <span><PaintRoller size={16}/>Màu nhà</span>
      {palettes.map(theme=><button key={theme} data-theme={theme} aria-label={finishes[theme]}
        title={finishes[theme]} aria-pressed={layout.theme===theme} disabled={!!draft}
        onClick={()=>{if (theme!==layout.theme) commit({...layout,theme})}}>
        {layout.theme===theme && <Check size={17}/>}
      </button>)}
    </div>
  </aside>
}

function Editor() {
  const {layout,draft,changeRoom,saving}=useGame()
  const [history,setHistory]=useState<Layout[]>([])
  const existing=draft && layout.pieces.some(p=>p.id===draft.id)
  const error=draft ? problem(draft,layout.pieces) : ''
  function commit(next:Layout) {
    setHistory(prev=>[...prev.slice(-29),layout])
    useGame.setState({layout:next,draft:null})
  }
  function undo() {
    if (draft || !history.length) return
    useGame.setState({layout:history[history.length-1]})
    setHistory(prev=>prev.slice(0,-1))
  }
  function place() {
    if (!draft || error) return
    const pieces=existing ? layout.pieces.map(p=>p.id===draft.id?draft:p) : [...layout.pieces,draft]
    commit({...layout,pieces})
  }
  function store() {
    if (existing) commit({...layout,pieces:layout.pieces.filter(p=>p.id!==draft.id)})
  }
  useEffect(()=>{
    function key(e:KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      if (draft && Object.hasOwn(arrows,e.code)) {
        e.preventDefault()
        const [x,z]=arrows[e.code]
        choose(nudge(draft,x,z))
        return
      }
      if (e.repeat) return
      if (e.code==='Escape') draft?choose(null):changeRoom('walk')
      if (!draft && e.code==='KeyZ') undo()
      if (draft && e.code==='KeyR') choose(rotate(draft))
      if (draft && (e.code==='Delete' || e.code==='Backspace')) store()
      if (draft && e.code==='Enter' && !(e.target instanceof HTMLButtonElement && e.target.closest('.decor-tools') && e.target.matches(':focus-visible'))) {
        e.preventDefault()
        place()
      }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  })
  return <>
    <RoomView editing/>
    <div className="room-bar">
      <div className="room-title"><PaintRoller/><div><h1>Trang trí</h1>
        <small>{saving?'Tự lưu khi đặt đồ':'Chỉ lưu trong phiên này'}</small>
      </div></div>
      {!draft && <div className="room-actions">
        <button aria-label="Hoàn tác" title="Hoàn tác (Z)" disabled={!history.length} onClick={undo}><Undo2/></button>
        <button className="room-primary" onClick={()=>changeRoom('walk')}><Check/>Xong</button>
      </div>}
      {draft && <div className={'decor-selection'+(error?' blocked':'')} role="status">
        {error?<X/>:<Check/>}<span>{catalogue[draft.kind].name}<small>{error || 'Có thể đặt'}</small></span>
      </div>}
    </div>
    <div className="decor-bottom">
      {draft?<div className="decor-tools">
        <button onClick={()=>choose(null)}><X/>Hủy</button>
        {existing && <button onClick={store}><Archive/>Cất</button>}
        <button onClick={()=>choose(rotate(draft))}><RotateCw/>Xoay<kbd>R</kbd></button>
        <button className="room-primary" onClick={place} disabled={!!error}><Check/>Đặt</button>
      </div>:<div className="room-hint"><MousePointer2/>Chọn đồ trong kho hoặc kéo đồ trong phòng</div>}
    </div>
    <Catalogue layout={layout} draft={draft} commit={commit}/>
  </>
}

function toggleSeat() {
  if (useSeat.getState().route) standUp()
  else sitDown(useGame.getState().layout.pieces)
}

function SeatAction() {
  const {phase,route}=useSeat()
  const hasSeat=useGame(s=>s.layout.pieces.some(canSit))
  useEffect(()=>{
    if (phase!=='blocked') return
    const timer=window.setTimeout(standUp,2400)
    return ()=>clearTimeout(timer)
  },[phase])
  if (!hasSeat) return null
  const label=phase==='approach'?'Dừng lại':route?'Đứng dậy':'Ngồi'
  return <div className="room-seat" data-phase={phase}>
    {phase==='blocked' && <span role="status">Chỗ ngồi bị chắn lối</span>}
    <button onClick={toggleSeat} disabled={phase==='rising'}>
      {route?<Footprints/>:<Sofa/>}{label}<kbd>C</kbd>
    </button>
  </div>
}

function Home() {
  const {farm,changeRoom,layout}=useGame()
  const {phase,route}=useSeat()
  const [close,setClose]=useState(()=>roomView.walk.distance<2.2)
  function zoom(distance:number) {
    roomView.walk.zoom(distance)
    setClose(roomView.walk.distance<2.2)
  }
  function toggleZoom() {
    zoom(roomView.walk.distance>=2.2?1.72:normalDistance)
  }
  useEffect(()=>{
    function key(e:KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return
      if (e.code==='KeyC') toggleSeat()
      if (e.code==='KeyE') roomView.tapUntil=performance.now()+175
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) standUp()
      if (e.code==='Escape' && useSeat.getState().route) return standUp()
      if (e.code==='KeyT') changeRoom('decorate')
      if (e.code==='KeyZ') toggleZoom()
      if (e.code==='Escape' || e.code==='KeyF') changeRoom(null)
    }
    // Giữ phím E để quay sang phải, vẫn nhận thao tác nhấn nhanh để ngồi.
    function release(e:KeyboardEvent) {
      if (e.code!=='KeyE') return
      if (performance.now()<=roomView.tapUntil) toggleSeat()
      roomView.tapUntil=0
    }
    window.addEventListener('keydown',key)
    window.addEventListener('keyup',release)
    return ()=>{
      roomView.tapUntil=0
      window.removeEventListener('keydown',key)
      window.removeEventListener('keyup',release)
    }
  },[changeRoom])
  return <>
    <RoomView editing={false} onZoom={zoom}/>
    <div className="room-bar">
      <div className="room-title"><House/><div><h1>Nhà mình</h1>
        <small>{houses[farm.level-1].name} · Cấp {farm.level}</small></div></div>
      <div className="room-actions">
        <button className="room-primary" onClick={()=>changeRoom('decorate')}><PaintRoller/>Trang trí<kbd>T</kbd></button>
        <button data-wardrobe onClick={()=>useGame.getState().open('wardrobe')}><Shirt/>Tủ đồ<kbd>L</kbd></button>
        <button onClick={()=>changeRoom(null)}><DoorOpen/>Ra sân<kbd>F</kbd></button>
      </div>
    </div>
    <SeatAction/>
    <button className="room-zoom" title="Đổi khoảng cách (Z)" onClick={toggleZoom}>
      {close?<ZoomOut/>:<ZoomIn/>}{close?'Lùi xa':'Nhìn gần'}<kbd>Z</kbd>
    </button>
    <div key={phase} className="room-walk-tip room-hint">
      {route?<><Sofa/>{phase==='approach'?'Đang đi đến '+catalogue[route.seat.piece.kind].name.toLowerCase():
        phase==='rising'?'Đang đứng dậy':'Chạm sàn hoặc di chuyển để đứng dậy'}</>:
        <><Footprints/><kbd>W A S D</kbd><span>Di chuyển</span><i/>{layout.pieces.some(canSit)?'Kéo để nhìn quanh · Chạm ghế để ngồi':'Kéo để nhìn quanh · Chạm sàn để đi'}</>}
    </div>
  </>
}

export function RoomHUD({children}:{children:ReactNode}) {
  const editing=useGame(s=>s.room==='decorate')
  return <main className={'room-hud'+(editing?' decorating':'')}>
    {editing?<Editor/>:<Home/>}
    {children}
  </main>
}
