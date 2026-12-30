import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { useShallow } from 'zustand/react/shallow'
import { Vector3 } from 'three'
import { Interior } from './Interior'
import { Farmhouse } from './Farmhouse'
import { FarmYard } from './FarmYard'
import { YardDog } from './YardDog'
import { growthStage, tickFarm } from './farm'
import { Garden } from './Garden'
import { Pond } from './Pond'
import { grow } from './harvest'
import { Market } from './Market'
import { Residents } from './Residents'
import { Hamlet } from './Hamlet'
import { Commuters } from './Commuters'
import { dailyLife } from './village'
import { Discoveries } from './Discoveries'
import { calendar, tick } from './calendar'
import { evolveWeather, forecast, weather } from './weather'
import { rainSound } from './audio'
import { adapt, autoLevels, newBudget, pixelRatio, readings } from './performance'
import { Race } from './Race'
import { Sky, Sun } from './Sky'
import { Ground } from './Ground'
import { Atmosphere } from './Atmosphere'
import { Player, Obstacles } from './Player'
import { Flora } from './Flora'
import { Scenery } from './Scenery'
import { location, useGame } from './game'
import { floorAt, spawnY } from './terrain'

function FrameBudget() {
  const preset=useGame(s=>s.preset)
  const budget=useMemo(()=>({...newBudget(),level:useGame.getState().level}),[preset])
  const sample=useMemo(()=>({last:0,frames:0,elapsed:0}),[preset])
  useFrame(()=>{
    const {ready,panel,meter,room}=useGame.getState()
    if (!ready || panel || room || document.hidden || (!meter && preset!=='auto')) {
      sample.last=sample.frames=sample.elapsed=0
      return
    }
    const now=performance.now()
    const prev=sample.last
    sample.last=now
    const dt=now-prev
    if (!prev || dt>1000) return
    sample.frames++
    sample.elapsed+=dt
    if (sample.elapsed<1000) return
    const fps=sample.frames*1000/sample.elapsed
    Object.assign(readings,{fps:Math.round(fps),ms:Math.round(1000/fps)})
    sample.frames=sample.elapsed=0
    if (preset==='auto' && adapt(budget,fps)) {
      useGame.setState({level:budget.level,quality:autoLevels[budget.level].quality})
    }
  })
  return null
}

function Backyard() {
  const picked=useGame(useShallow(s=>Object.keys(s.harvest.wait)))
  return <Garden picked={picked}/>
}

function Farmstead() {
  const level=useGame(s=>s.farm.level)
  const hens=useGame(s=>s.farm.hens)
  const fed=useGame(s=>s.farm.feed>0)
  const eggs=useGame(s=>s.farm.nest)
  const plots=useGame(useShallow(s=>s.farm.plots.map(growthStage)))
  return <>
    <Farmhouse level={level}/>
    <YardDog/>
    <FarmYard plots={plots} hens={hens} fed={fed} eggs={eggs}/>
  </>
}

function Clock() {
  const elapsed=useRef(0)
  useFrame((_,dt)=>{
    const state=useGame.getState()
    if (!state.ready || state.panel) return
    const step=Math.min(dt,.15)
    tick(calendar,step)
    // Đồng hồ thu hoạch vẫn tạm dừng trong lượt thao tác đã chọn từ bảng.
    if (!state.chore) elapsed.current+=step
    if (elapsed.current>=1) {
      elapsed.current-=1
      const harvest=grow(state.harvest)
      const farm=tickFarm(state.farm)
      if (harvest!==state.harvest || farm!==state.farm) useGame.setState({harvest,farm})
    }
    evolveWeather(weather,forecast(calendar,state.weatherMode),step)
    rainSound(weather.rain)
    dailyLife(location,calendar.hour,weather.rain,step)
    if (state.season!==calendar.season) useGame.setState({season:calendar.season})
  },-2)
  return null
}

const destination = new Vector3()
const projected = new Vector3()
function Waypoint() {
  useFrame(({ camera, size }) => {
    const pin = document.getElementById('destination')
    if (!pin) return
    const target = useGame.getState().target
    destination.set(target.x,floorAt(target.x,target.z)+2.6,target.z)
    projected.copy(destination).project(camera)
    const nearSign = (target.kind==='farm' && location.meters<=8) || (target.kind==='market' && location.meters<=12) || (target.id==='garden-stove' && location.meters<=9)
    const visible = !nearSign && Math.abs(projected.x) < 0.93 && Math.abs(projected.y) < 0.86 && projected.z < 1
    pin.style.display = visible ? 'flex' : 'none'
    if (visible) {
      const x = (1 + projected.x) * size.width * 0.5, y = (1 - projected.y) * size.height * 0.5
      pin.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-100%)'
      const value = location.meters + ' m'
      if (pin.lastElementChild!.textContent !== value) pin.lastElementChild!.textContent = value
    }
  })
  return null
}

export function World({ onCanvasReady }: { onCanvasReady: () => void }) {
  const quality = useGame(s => s.quality)
  const racing = useGame(s => s.mode==='race')
  const inside=useGame(s=>!!s.room)
  const paused = useGame(s => !!s.panel)
  const preset=useGame(s=>s.preset)
  const level=useGame(s=>s.level)
  const ratio=()=>pixelRatio(preset,level,window.innerWidth,window.innerHeight,window.devicePixelRatio)
  const [dpr,setRatio]=useState(ratio)
  useEffect(()=>{
    const resize=()=>setRatio(ratio())
    resize()
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[preset,level])
  return <Canvas onCreated={onCanvasReady} shadows flat dpr={dpr} frameloop={paused ? 'demand' : 'always'}
    camera={{ fov: 58, near: 0.05, far: 620, position: [0, spawnY + 3, 43.6] }}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#9ed7dc']} />
    <fog attach="fog" args={['#9bdae4', 11, 203]} />
    <Suspense fallback={null}>
      <Physics timeStep={1 / 60} updatePriority={-1} paused={paused || inside} colliders={false}>
        <Ground />
        <Obstacles />
        <Player />
        {racing && <Race/>}
      </Physics>
      <Clock />
      <FrameBudget/>
      <Sky />
      <Sun />
      <Atmosphere />
      <Scenery />
      <Hamlet />
      <Market />
      <Pond />
      <Backyard />
      <Farmstead />
      <Residents />
      <Commuters />
      <Discoveries />
      <Flora quality={quality} />
      <Waypoint />
    </Suspense>
    {inside && <Interior/>}
  </Canvas>
}
