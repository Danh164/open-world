import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useBeforePhysicsStep } from '@react-three/rapier'
import {
  BoxGeometry, CanvasTexture, Color, DoubleSide, Fog, Group, InstancedMesh, Matrix4, Mesh,
  SRGBColorSpace, Vector3 as V,
} from 'three'
import { gates, heat, playerLane, raceLength, raceStart, raceStep, rivalLane } from './activities'
import { input, location, useGame } from './game'
import { randomSequence } from './terrain'
import { Batch } from './Flora'
import { OxTeam } from './OxTeam'

const floor=2.26, end=raceStart+raceLength, mid=(playerLane+rivalLane)/2
const gold=new Color('#ffbd28'), bamboo=new Color('#966334'), red=new Color('#e53922')
const colors=[red,gold,new Color('#108780'),new Color('#e96926'),new Color('#f6ecc2')]

// Xếp lưới khán giả theo chiều chạy. Mỗi khung hình chỉ cần đổi khoảng đỉnh được vẽ.
function crowd(sections: Batch[]) {
  const all = new Batch(), offsets = [0]
  for (const section of sections) {
    all.positions.push(...section.positions)
    all.colors.push(...section.colors)
    offsets.push(all.positions.length/3)
  }
  const geometry=all.geometry()
  function span(first:number, last:number) {
    const count = offsets[last]-offsets[first]
    geometry.setDrawRange(offsets[first],count)
    return count>0
  }
  return { geometry, span }
}

function festival() {
  const g=new Batch(), rnd=randomSequence(652)
  const full=Array.from({length:16},()=>new Batch()), far=Array.from({length:16},()=>new Batch())
  const pants=new Color('#3c4858'), skin=new Color('#ba7044'), straw=new Color('#f1cc85'), palm=new Color('#d8965e')
  for (const z of [117,mid,138]) {
    const outer=z!==mid
    for (let i=0;i<=16;i++) {
      const x=22+8*i
      const high=outer && i%2===0
      const h=high?4.3:.92
      g.stem(new V(x,-.15,z),new V(x,h,z),.074,.045,bamboo)
      g.stem(new V(x,h-.18,z),new V(x,h+.05,z),.068,.068,red)
      if (i===16) break
      g.stem(new V(x,.68,z),new V(x+8,.68,z),.026,.026,colors[4])
      if (high) {
        const top=(k:number)=>new V(x+k,4.16-.015*k*(16-k),z)
        for (let k=0;k<16;k++) {
          const a=top(k), b=top(k+1)
          g.stem(a,b,.018,.018,bamboo,3)
          const tip=top(k+.66)
          tip.y-=.82+rnd()*.36
          tip.z+=.22
          g.face(a,b,tip,colors[(k+i)%5])
        }
      }
      if (!outer || rnd()<.2) continue
      for (let k=0;k<5;k++) {
        const px=x+1+1.3*k, pz=z+(z<mid?-1:1)*(1.2+rnd()*.85)
        const h=1.36+rnd()*.4, shirt=colors[Math.floor(rnd()*5)]
        const near=full[i], lite=far[i]
        const feet=new V(px,-.05,pz), hips=new V(px,.78,pz), chest=new V(px,.7,pz)
        const shoulder=new V(px,h-.18,pz), face=new V(px,h,pz)
        const brim=new V(px,h+.12,pz), tip=new V(px,h+.41,pz)
        near.stem(feet,hips,.23,.17,pants)
        near.stem(chest,shoulder,.25,.255,shirt)
        near.clump(face,new V(.17,.21,.17),skin,rnd)
        near.stem(brim,tip,.4,.02,straw)
        lite.stem(feet,hips,.23,.17,pants,3)
        lite.stem(chest,shoulder,.25,.255,shirt,4)
        lite.stem(shoulder,brim,.145,.171,skin,3)
        lite.stem(brim,tip,.4,.02,straw,4)
        for (const side of [-1,1]) {
          const hand=new V(px+.39*side,h-.44+rnd()*.85,pz+.03)
          const arm=new V(px,h-.34,pz)
          near.stem(arm,hand,.087,.065,shirt)
          near.clump(hand,new V(.075,.091,.078),palm,rnd)
          lite.stem(arm,hand,.087,.065,shirt,3)
        }
      }
    }
  }
  for (const z of [117,138]) {
    g.stem(new V(end,0,z),new V(end,6.8,z),.235,.175,red)
    for (let y=1;y<7;y++) g.stem(new V(end,y,z),new V(end,y+.2,z),.25,.25,gold)
  }
  g.stem(new V(end,6.1,116),new V(end,6.1,139),.18,.18,bamboo)
  for (let j=0;j<42;j++) for (let i=0;i<2;i++) {
    const corner=(a:number,b:number)=>new V(end+(i+a)*.5,.025,117+(j+b)*.5)
    const c=(i+j)%2?new Color('#1a392d'):colors[4]
    g.face(corner(0,0),corner(0,1),corner(1,0),c)
    g.face(corner(0,1),corner(1,1),corner(1,0),c)
  }
  return { field:g.geometry(), near:crowd(full), far:crowd(far) }
}

function finishSign() {
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=128
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#a82518'
  ctx.fillRect(0,0,1024,128)
  ctx.strokeStyle=ctx.fillStyle='#ffe387'
  ctx.lineWidth=5
  ctx.strokeRect(6,6,1012,116)
  ctx.font='bold 64px "Be Vietnam Pro", sans-serif'
  ctx.textAlign='center'
  ctx.fillText('◆   ĐUA BÒ BẢY NÚI   ◆',512,88)
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  return map
}

// Mỗi cặp cọc và hai lá cờ là một mẫu dùng chung cho mọi cổng.
function gateFrame() {
  const g = new Batch(), yellow = new Color('#ffd342'), orange = new Color('#ffac17')
  for (const side of [-1,1]) {
    const z=side*1.82
    g.stem(new V(0,0,z),new V(0,2,z),.082,.054,yellow,6)
    const flag=new BoxGeometry(.09,.83,.37).rotateX(-side*.38).translate(0,1.86,z)
    const p=flag.getAttribute('position'), index=flag.getIndex()!
    const vertex=(i:number)=>new V().fromBufferAttribute(p,index.getX(i))
    for (let i=0;i<index.count;i+=3) g.face(vertex(i),vertex(i+1),vertex(i+2),orange)
    flag.dispose()
  }
  return g.geometry()
}

function Course() {
  const { field,near,far } = useMemo(festival,[])
  const quality = useGame(s => s.quality)
  const sign = useMemo(finishSign,[]), frame = useMemo(gateFrame,[])
  const detailed = useRef<Mesh>(null!), distant = useRef<Mesh>(null!)
  const arches = useRef<InstancedMesh>(null!), gems = useRef<InstancedMesh>(null!), strips = useRef<InstancedMesh>(null!)
  const matrix = useMemo(()=>new Matrix4(),[])
  const previous=useRef(-1)
  useEffect(()=>()=>{
    field.dispose()
    near.geometry.dispose()
    far.geometry.dispose()
    frame.dispose()
    sign.dispose()
  },[field,near,far,frame,sign])
  useFrame(({size,scene})=>{
    const x=raceStart+heat.run-(size.width/size.height>1.15 ? 9.55 : 10.6)
    const range=scene.fog instanceof Fog ? scene.fog.far : 205
    const detail=quality==='high' ? range : Math.min(range,quality==='medium' ? 55 : 32)
    const first=Math.max(0,Math.min(16,Math.floor((x-22-(quality==='low'?2:12))/8)))
    const split=Math.max(first,Math.min(16,Math.ceil((x+detail-22)/8)))
    const last=Math.max(split,Math.min(16,Math.ceil((x+range-22)/8)))
    detailed.current.visible=near.span(first,split)
    distant.current.visible=far.span(split,last)

    const bar=arches.current, mark=gems.current, patch=strips.current
    const changed=previous.current!==heat.gate
    let count=0
    for (let i=heat.gate; i<gates.length; i++) {
      const x=raceStart+gates[i].at, z=playerLane+gates[i].offset
      if (changed) {
        bar.setMatrixAt(count,matrix.makeTranslation(x,0,z))
        patch.setMatrixAt(count,matrix.makeRotationX(-Math.PI/2).setPosition(x,.033,z))
      }
      mark.setMatrixAt(count++,matrix.makeRotationY(Math.PI/4).setPosition(x,2.62+.12*Math.sin(heat.time*4+i),z))
    }
    if (changed) {
      previous.current=heat.gate
      bar.visible=mark.visible=patch.visible=count>0
      bar.count=mark.count=patch.count=count
      bar.instanceMatrix.needsUpdate=patch.instanceMatrix.needsUpdate=true
    }
    mark.instanceMatrix.needsUpdate=true
  })
  return <group position-y={floor}>
    <mesh geometry={field} castShadow receiveShadow><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh ref={detailed} geometry={near.geometry} castShadow receiveShadow><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh ref={distant} geometry={far.geometry}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh position={[end-.15,5.45,mid]} rotation-y={-Math.PI/2}>
      <planeGeometry args={[16,2]}/><meshBasicMaterial map={sign}/>
    </mesh>
    <instancedMesh ref={arches} args={[frame,undefined,gates.length]} frustumCulled={false}>
      <meshBasicMaterial vertexColors side={DoubleSide}/>
    </instancedMesh>
    <instancedMesh ref={gems} args={[undefined,undefined,gates.length]} frustumCulled={false}>
      <octahedronGeometry args={[.42]}/>
      <meshStandardMaterial color="#ffcf35" emissive="#eb8f0a" emissiveIntensity={.82} flatShading/>
    </instancedMesh>
    <instancedMesh ref={strips} args={[undefined,undefined,gates.length]} frustumCulled={false}>
      <planeGeometry args={[1.35,3.64]}/>
      <meshBasicMaterial color="#ffe33e" transparent opacity={.55}/>
    </instancedMesh>
  </group>
}

export function Race() {
  const team=useRef<Group>(null!), opponent=useRef<Group>(null!)
  const [own,rival]=useMemo(()=>[{speed:0,paused:false},{speed:0,paused:false}],[])
  useBeforePhysicsStep(()=>{
    const state=useGame.getState()
    if (state.panel || state.mode!=='race') return
    const keys=input.keys
    const turn=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))+input.stickX
    const push=input.action || keys.has('Space') || keys.has('KeyW') || keys.has('ArrowUp')
    raceStep(heat,turn,push,1/60)
    if (heat.finished) state.finishRace()
  })
  useFrame(({camera,size})=>{
    const x=raceStart+heat.run, z=playerLane+heat.offset
    own.paused=rival.paused=!!useGame.getState().panel
    own.speed=heat.speed
    rival.speed=heat.rivalSpeed
    team.current.position.set(x,floor,z)
    team.current.rotation.y=-Math.PI/2-.117*heat.sideSpeed
    opponent.current.position.set(raceStart+heat.rival,floor,rivalLane)
    location.x=x
    location.y=floor
    location.z=z
    location.yaw=Math.PI/2
    const wide=size.width/size.height>1.15
    const side=wide?2.9:.32
    camera.position.set(x-(wide?9.55:10.6),floor+(wide?4.6:5.4),z+side)
    camera.lookAt(x+5.6,floor+.69,playerLane+side+(wide?.43:.82)*heat.offset)
    camera.updateMatrixWorld()
  })
  return <>
    <Course/>
    <group ref={team}><OxTeam rival={false} motion={own}/></group>
    <group ref={opponent} rotation-y={-Math.PI/2}><OxTeam rival motion={rival}/></group>
  </>
}
