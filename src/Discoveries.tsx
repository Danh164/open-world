import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard } from '@react-three/drei'
import { Group, MathUtils, type BufferGeometry } from 'three'
import { floorAt } from './terrain'
import { useGame, location } from './game'
import { isDone, spots, type Spot } from './story'
import { Keepsake } from './Keepsake'
import { Local } from './Locals'
import { contactMarker } from './contactMarker'
import { giftReady } from './postcards'

function Discovery({ spot, marker }: { spot:Spot; marker?:BufferGeometry }) {
  const ref=useRef<Group>(null!), actor=useRef<Group>(null!)
  const { x,z,person,model }=spot
  useFrame((_,dt)=>{
    const dx=location.x-x, dz=location.z-z, d=dx*dx+dz*dz
    ref.current.visible=d<(person ? 64*64 : 38*38)
    if (!person || d>30*30 || d<.05) return
    const now=actor.current.rotation.y
    const angle=Math.atan2(-dx,-dz)-now
    actor.current.rotation.y=MathUtils.damp(now,now+Math.atan2(Math.sin(angle),Math.cos(angle)),8,dt)
  })
  return <group ref={ref} position={[x,floorAt(x,z),z]}>
    {model && <Keepsake kind={model} />}
    {person && <>
      <group ref={actor} rotation-y={Math.PI}><Local role={person.role}/></group>
      <Billboard position-y={2.13}>
        <mesh geometry={marker}><meshBasicMaterial vertexColors/></mesh>
      </Billboard>
    </>}
  </group>
}

export function Discoveries() {
  const game=useGame()
  const markers=useMemo(()=>[contactMarker(false).geometry(),contactMarker(true).geometry()],[])
  useEffect(()=>()=>markers.forEach(m=>m.dispose()),[markers])
  return <>{spots.map(spot=>spot.person || !isDone(game,spot.id)
    ? <Discovery key={spot.id} spot={spot} marker={spot.person ? markers[giftReady(game,spot.id)?1:0] : undefined}/>
    : null)}</>
}
