import { Suspense, useLayoutEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { DirectionalLight, PCFSoftShadowMap, Vector3 } from 'three'
import { Discoveries } from './Discoveries'
import { Sky } from './Sky'
import { Ground } from './Ground'
import { Player, Obstacles } from './Player'
import { Flora } from './Flora'
import { Scenery } from './Scenery'
import { location, useGame } from './game'
import { floorAt, spawnY } from './terrain'

function Sun() {
  const light = useRef<DirectionalLight>(null!)
  const quality = useGame(s => s.quality)
  const size = quality === 'high' ? 2048 : 1024
  const gl = useThree(s => s.gl)
  useLayoutEffect(() => {
    gl.shadowMap.enabled = quality !== 'low'
    gl.shadowMap.type = PCFSoftShadowMap
    const shadow = light.current.shadow
    shadow.map?.dispose()
    shadow.map = null
    shadow.mapSize.set(size, size)
  }, [gl, quality, size])
  useFrame(() => {
    const sun = light.current
    const x = Math.round(location.x), z = Math.round(location.z - 5)
    const y = Math.round(location.y)
    sun.position.set(x - 32, y + 27, z - 16)
    sun.target.position.set(x, y, z)
    sun.target.updateMatrixWorld()
  })
  return <>
    <hemisphereLight args={['#fff9f3', '#efd8bb', 1.89]} />
    <directionalLight ref={light} color="#fff2ce" intensity={2.46} castShadow={quality !== 'low'}
      shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}
      shadow-camera-near={1} shadow-camera-far={85} shadow-bias={-0.00032} shadow-normalBias={0.018} />
  </>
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
      </Physics>
      <Sky />
      <Sun />
      <Scenery />
      <Discoveries />
      <Flora quality={quality} />
      <Waypoint />
    </Suspense>
  </Canvas>
}
