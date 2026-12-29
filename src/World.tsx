import { Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Vector3 } from 'three'
import { Discoveries } from './Discoveries'
import { calendar, tick } from './calendar'
import { Race } from './Race'
import { Sky, Sun } from './Sky'
import { Ground } from './Ground'
import { Player, Obstacles } from './Player'
import { Flora } from './Flora'
import { Scenery } from './Scenery'
import { location, useGame } from './game'
import { floorAt, spawnY } from './terrain'

function Clock() {
  useFrame((_,dt)=>{
    const state=useGame.getState()
    if (!state.ready || state.panel) return
    tick(calendar,Math.min(dt,.15))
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
    const visible = Math.abs(projected.x) < 0.93 && Math.abs(projected.y) < 0.86 && projected.z < 1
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
  const paused = useGame(s => !!s.panel)
  const dpr = { low: 0.76, medium: 1.0, high: 1.5 }[quality]
  return <Canvas onCreated={onCanvasReady} shadows flat dpr={[0.7, dpr]} frameloop={paused ? 'demand' : 'always'}
    camera={{ fov: 58, near: 0.05, far: 620, position: [0, spawnY + 3, 43.6] }}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
    <color attach="background" args={['#9ed7dc']} />
    <fog attach="fog" args={['#9bdae4', 11, 203]} />
    <Suspense fallback={null}>
      <Physics timeStep={1 / 60} updatePriority={-1} paused={paused} colliders={false}>
        <Ground />
        <Obstacles />
        <Player />
        {racing && <Race/>}
      </Physics>
      <Clock />
      <Sky />
      <Sun />
      <Scenery />
      <Discoveries />
      <Flora quality={quality} />
      <Waypoint />
    </Suspense>
  </Canvas>
}
