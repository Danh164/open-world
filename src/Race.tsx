import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useBeforePhysicsStep } from '@react-three/rapier'
import { CanvasTexture, Color, DoubleSide, Group, SRGBColorSpace, Vector3 as V } from 'three'
import { gates, heat, playerLane, raceLength, raceStart, raceStep, rivalLane } from './activities'
import { input, location, useGame } from './game'
import { randomSequence } from './terrain'
import { Batch } from './Flora'
import { OxTeam } from './OxTeam'

const floor=2.26, end=raceStart+raceLength, mid=(playerLane+rivalLane)/2
const gold=new Color('#ffbd28'), bamboo=new Color('#966334'), red=new Color('#e53922')
const colors=[red,gold,new Color('#108780'),new Color('#e96926'),new Color('#f6ecc2')]

function festival() {
  const g=new Batch(), rnd=randomSequence(652)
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
        g.stem(new V(px,-.05,pz),new V(px,.78,pz),.23,.17,new Color('#3c4858'))
        g.stem(new V(px,.7,pz),new V(px,h-.18,pz),.25,.255,shirt)
        g.clump(new V(px,h,pz),new V(.17,.21,.17),new Color('#ba7044'),rnd)
        g.stem(new V(px,h+.12,pz),new V(px,h+.41,pz),.4,.02,new Color('#f1cc85'))
        for (const side of [-1,1]) {
          const hand=new V(px+.39*side,h-.44+rnd()*.85,pz+.03)
          g.stem(new V(px,h-.34,pz),hand,.087,.065,shirt)
          g.clump(hand,new V(.075,.091,.078),new Color('#d8965e'),rnd)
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
  return g.geometry()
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

function Course() {
  const field=useMemo(festival,[]), sign=useMemo(finishSign,[])
  useEffect(()=>()=>{field.dispose(); sign.dispose()},[field,sign])
  const marks=useRef<Group>(null!)
  useFrame(()=>{
    marks.current.children.forEach((arch,i)=>{
      arch.visible=i>=heat.gate
      arch.children[0].position.y=2.62+.12*Math.sin(heat.time*4+i)
    })
  })
  return <group position-y={floor}>
    <mesh geometry={field} castShadow receiveShadow><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh position={[end-.15,5.45,mid]} rotation-y={-Math.PI/2}>
      <planeGeometry args={[16,2]}/><meshBasicMaterial map={sign}/>
    </mesh>
    <group ref={marks}>
      {gates.map(({at,offset})=><group key={at} position={[raceStart+at,0,playerLane+offset]}>
        <mesh rotation-y={Math.PI/4}>
          <octahedronGeometry args={[.42]}/><meshStandardMaterial color="#ffcf35" emissive="#eb8f0a" emissiveIntensity={.82} flatShading/>
        </mesh>
        {[-1,1].map(side=><group key={side} position-z={side*1.82}>
          <mesh position-y={1}><cylinderGeometry args={[.054,.082,2,6]}/><meshBasicMaterial color="#ffd342"/></mesh>
          <mesh position-y={1.86} rotation-x={-side*.38}>
            <boxGeometry args={[.09,.83,.37]}/><meshBasicMaterial color="#ffac17"/>
          </mesh>
        </group>)}
        <mesh position-y={.033} rotation-x={-Math.PI/2}>
          <planeGeometry args={[1.35,3.64]}/><meshBasicMaterial color="#ffe33e" transparent opacity={.55}/>
        </mesh>
      </group>)}
    </group>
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
    Object.assign(location,{x,y:floor,z,yaw:Math.PI/2})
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
