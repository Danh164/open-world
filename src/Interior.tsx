import { memo, useLayoutEffect, useMemo, useRef } from 'react'
import { createPortal, useFrame, useThree } from '@react-three/fiber'
import { DirectionalLight, Group, HemisphereLight, MathUtils, PointLight, Scene } from 'three'
import { footfall } from './audio'
import { center, cols, problem, rows, sizeOf, walkable, type Piece } from './decor'
import { input, useGame } from './game'
import { houseNight } from './Farmhouse'
import { weather } from './weather'
import { RoomFurniture } from './RoomFurniture'
import { RoomShell } from './RoomShell'
import { entryPoint } from './roomCamera'
import type { SeatRoute } from './seating'
import { roomView, standUp, useSeat } from './roomView'
import { Part, Traveler } from './Traveler'

// Bệ đất quanh nhà và các cụm lá thấp ở mép hiên, gộp thành một lần vẽ.
function littleYard() {
  const p=new Part()
  let seed=79
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  p.box('#574830',[0,-.61,0],[10.12,.25,7.44])
  p.box('#798541',[0,-.477,0],[10.16,.09,7.48])
  p.box('#a5ac52',[0,-.416,0],[10.1,.05,7.43])
  for (let side=-1;side<2;side+=2) {
    for (let i=0;i<54;i++) {
      const x=side*(i<25?4.81+random()*.18:1.3+random()*3.45)
      const z=i<25?random()*6.34-3.12:3.23+random()*.32
      const tall=i<25?.3:.1
      if (i%5===0) p.oval('#b9a482',[x,-.37,z],[.16,.095,.14],5)
      for (let a=0;a<4;a++) {
        const size=random()*.2+tall
        const angle=random()*Math.PI*2
        const tip:[number,number,number]=[x+Math.cos(angle)*size,-.36+size*.7+random()*.23,z+Math.sin(angle)*size]
        const base:[number,number,number]=[x,-.4,z]
        const tint=['#357260','#52864c','#8aaa3c','#bfbe49'][a]
        p.quad(tint,base,[x+.08,-.27,z+.06],tip,[x-.08,-.27,z-.06])
        p.quad(tint,base,[x-.08,-.27,z-.06],tip,[x+.08,-.27,z+.06])
      }
      if (i%3===1) p.oval(i%2?'#ffb02e':'#fff3ac',[x,tall-.17,z],[.065,.068,.07],5)
    }
  }
  return p.geometry()
}

const Surroundings=memo(function Surroundings() {
  const yard=useMemo(littleYard,[])
  return <>
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2,2]}/>
      <shaderMaterial depthWrite={false} depthTest={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv=uv;
            gl_Position=vec4(position.xy,0.,1.);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          void main() {
            vec2 d=vUv-vec2(.42,.56);
            float glow=1.-smoothstep(0.,.8,length(d));
            vec3 base=mix(vec3(.035,.137,.15),vec3(.24,.428,.369),glow);
            gl_FragColor=vec4(base,1.);
          }
        `}/>
    </mesh>
    <mesh geometry={yard}><meshLambertMaterial vertexColors flatShading/></mesh>
    <mesh position={[0,-.82,.04]} rotation-x={-Math.PI/2}>
      <planeGeometry args={[14,11]}/>
      <shaderMaterial transparent depthWrite={false}
        vertexShader={`varying vec2 vUv;
          void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec2 vUv;
          void main(){
            vec2 d=abs(vUv-.5)-vec2(.311,.29);
            gl_FragColor=vec4(.012,.052,.041,.63*(1.-smoothstep(.0,.165,length(max(d,0.)))));
          }`}/>
    </mesh>
  </>
})

function Walker({editing}:{editing:boolean}) {
  const pieces=useGame(s=>s.layout.pieces)
  const avatar=useRef<Group>(null!)
  const motion=useMemo(()=>({speed:0,grounded:true,vertical:0,paused:false,sit:0,seatHeight:0,visibility:1}),[])
  const nextStep=useRef(0)
  const lastRoute=useRef<SeatRoute|null>(null)
  useLayoutEffect(()=>{
    const p=entryPoint(pieces)
    avatar.current.position.set(p.x,.018,p.z)
    return ()=>roomView.reset()
  },[])
  useLayoutEffect(()=>{
    const position=avatar.current.position
    motion.paused=editing
    roomView.avatar=editing?null:position
    if (editing) {
      const {phase,route}=useSeat.getState()
      if (route && (phase==='sitting' || phase==='rising')) {
        const {x,z}=route.seat.approach
        position.set(x,.018,z)
      }
      roomView.destination=null
      motion.speed=motion.sit=0
      useSeat.setState({phase:'idle',route:null})
    } else if (!walkable(position.x,position.z,pieces)) {
      const p=entryPoint(pieces)
      position.set(p.x,.018,p.z)
    }
  },[editing,pieces,motion])
  useFrame((_,delta)=>{
    if (editing) return
    const dt=Math.min(delta,.05)
    const right=input.keys.has('KeyE') && performance.now()>roomView.tapUntil
    roomView.walk.yaw+=(Number(right)-Number(input.keys.has('KeyQ')))*2.35*dt
  },-3)
  useFrame((_,delta)=>{
    if (editing) return
    const body=avatar.current
    const dt=Math.min(delta,.05)
    const held=(a:string,b:string)=>Number(input.keys.has(a) || input.keys.has(b))
    const side=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')+input.stickX
    const back=held('KeyS','ArrowDown')-held('KeyW','ArrowUp')+input.stickY
    let {x:dx,z:dz}=roomView.walk.movement(side,back)
    const {x,z}=body.position
    let stride=dt*2.45
    motion.speed=0
    if (!dt) return
    if (dx || dz) {
      roomView.destination=null
      if (useSeat.getState().route) standUp()
    }
    const {phase,route}=useSeat.getState()
    if (route) {
      const {seat,path}=route
      if (lastRoute.current!==route) {
        lastRoute.current=route
        nextStep.current=0
      }
      if (phase==='approach' && nextStep.current<path.length) {
        const goal=path[nextStep.current]
        const vx=goal.x-x, vz=goal.z-z
        const remaining=Math.hypot(vx,vz)
        if (remaining<=stride) nextStep.current++
        if (remaining>.001) {
          const step=Math.min(stride,remaining)
          body.position.x+=vx*step/remaining
          body.position.z+=vz*step/remaining
          motion.speed=step/dt
          const angle=Math.atan2(-vx,-vz)-body.rotation.y
          body.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*MathUtils.damp(0,1,17,dt)
        }
        return
      }
      // Xoay lưng về ghế trước khi hạ hông, đứng lên theo đúng lối vừa tới.
      const angle=seat.yaw-body.rotation.y
      const turn=Math.atan2(Math.sin(angle),Math.cos(angle))
      if (phase==='approach') {
        body.rotation.y+=turn*MathUtils.damp(0,1,15,dt)
        if (Math.abs(turn)>.06) return
        useSeat.setState({phase:'sitting'})
      }
      body.rotation.y=seat.yaw
      motion.seatHeight=seat.height-body.position.y
      motion.sit=MathUtils.clamp(motion.sit+(phase==='rising'?-dt:dt)/.48,0,1)
      const blend=MathUtils.smoothstep(motion.sit,0,1)
      body.position.x=MathUtils.lerp(seat.approach.x,seat.spot.x,blend)
      body.position.z=MathUtils.lerp(seat.approach.z,seat.spot.z,blend)
      if (phase==='rising' && motion.sit===0) useSeat.setState({phase:'idle',route:null})
      return
    }
    if (roomView.destination) {
      dx=roomView.destination.x-x
      dz=roomView.destination.z-z
      stride=Math.min(stride,Math.hypot(dx,dz))
    }
    const length=Math.hypot(dx,dz)
    if (length<.016) {
      roomView.destination=null
      return
    }
    const scale=stride/(roomView.destination?length:Math.max(1,length))
    const nx=x+dx*scale, nz=z+dz*scale
    if (walkable(nx,z,pieces)) body.position.x=nx
    if (walkable(body.position.x,nz,pieces)) body.position.z=nz
    const turn=Math.atan2(-dx,-dz)-body.rotation.y
    body.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*MathUtils.damp(0,1,17,dt)
    motion.speed=Math.hypot(x-body.position.x,z-body.position.z)/dt
    if (motion.speed<.01) roomView.destination=null
  },-2)
  useFrame((_,delta)=>{
    if (!editing) motion.visibility=roomView.walk.follow(avatar.current.position,motion.sit,Math.min(delta,.06))
  },-1)
  return <group ref={avatar} visible={!editing} name="traveler-at-home">
    <mesh rotation-x={-Math.PI/2} position-y={.009} scale={[1,.8,1]}>
      <circleGeometry args={[.345,18]}/>
      <meshBasicMaterial color="#39200d" transparent opacity={.33} depthWrite={false}/>
    </mesh>
    <Traveler motion={motion} onStep={()=>footfall('step',motion.speed)}/>
  </group>
}

function Squares() {
  const grid=useMemo(()=>{
    const pts=[]
    for(let i=1;i<cols;i++) pts.push(i/2-4.5,0,-3,i/2-4.5,0,3)
    for(let i=1;i<rows;i++) pts.push(-4.5,0,i/2-3,4.5,0,i/2-3)
    return new Float32Array(pts)
  },[])
  return <lineSegments position-y={.025}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[grid,3]}/></bufferGeometry>
    <lineBasicMaterial color="#fffbe2" transparent opacity={.36} depthWrite={false}/>
  </lineSegments>
}

function Footprint({piece,valid}:{piece:Piece;valid:boolean}) {
  const {w,d}=sizeOf(piece)
  const {x,z}=center(piece)
  const color=valid?'#83ffbf':'#ff5646'
  return <group position={[x,.038,z]}>
    <mesh rotation-x={-Math.PI/2}>
      <planeGeometry args={[w/2,d/2]}/>
      <meshBasicMaterial color={color} transparent opacity={.4} depthWrite={false}/>
    </mesh>
    {[-1,1].map(sign=><group key={sign}>
      <mesh position-x={sign*w/4}>
        <boxGeometry args={[.04,.045,d/2+.04]}/><meshBasicMaterial color={color}/>
      </mesh>
      <mesh position-z={sign*d/4}>
        <boxGeometry args={[w/2,.045,.04]}/><meshBasicMaterial color={color}/>
      </mesh>
    </group>)}
  </group>
}

function RoomLights() {
  const ambient=useRef<HemisphereLight>(null!)
  const sun=useRef<DirectionalLight>(null!)
  const light=useRef<PointLight>(null!)
  useFrame(()=>{
    const night=houseNight()
    const cloud=weather.rain*.55
    ambient.current.intensity=1.66-night*.82
    ambient.current.color.setRGB(1-night*.64,.905-night*.42,.77+night*.23)
    sun.current.intensity=1.95*(1-night*.85)*(1-cloud)
    light.current.intensity=night*25+cloud*8
  })
  return <>
    <hemisphereLight ref={ambient} args={['#fff4e3','#e4ba96',1.66]}/>
    <directionalLight ref={sun} position={[-3,7,4]} color="#ffedcd" intensity={1.95}/>
    <directionalLight position={[3,3,-4]} color="#cfeeff" intensity={.8}/>
    <pointLight ref={light} position={[1.6,3.3,.6]} color="#ffc17d" distance={7}/>
  </>
}

function Lantern() {
  const bulb=useRef<PointLight>(null!)
  useFrame(()=>{bulb.current.intensity=houseNight()*4.5})
  return <pointLight ref={bulb} position={[0,1.25,.34]} color="#ffab3c" distance={3.6}/>
}

const Item=memo(function Item({piece,lift}:{piece:Piece;lift:boolean}) {
  const {x,z}=center(piece)
  return <group position={[x,lift?.115:0,z]} rotation-y={-piece.turn*Math.PI/2} userData={{id:piece.id}}>
    <RoomFurniture kind={piece.kind}/>
    {piece.kind==='lamp' && <Lantern/>}
  </group>
})

function InteriorScene() {
  const level=useGame(s=>s.farm.level)
  const layout=useGame(s=>s.layout)
  const draft=useGame(s=>s.draft)
  const editing=useGame(s=>s.room==='decorate')
  const furniture=useRef<Group>(null!)
  const size=useThree(s=>s.size)
  useLayoutEffect(()=>{
    roomView.objects=furniture.current
    if (!editing) {
      roomView.walk.measure(furniture.current)
      roomView.fit(new DOMRect(),size.width,size.height,false)
      return ()=>{roomView.objects=null}
    }
    const area=document.getElementById('room-view')
    if (!area) return
    const fit=()=>roomView.fit(area.getBoundingClientRect(),size.width,size.height,editing)
    fit()
    const resize=new ResizeObserver(fit)
    resize.observe(area)
    return ()=>{
      roomView.objects=null
      resize.disconnect()
    }
  },[size,editing])
  const items=draft?[...layout.pieces.filter(p=>p.id!==draft.id),draft]:layout.pieces
  return <>
    <RoomLights/>
    {editing && <Surroundings/>}
    <RoomShell level={level} theme={layout.theme} enclosed={!editing}/>
    <group ref={furniture}>
      {items.map(piece=><Item key={piece.id} piece={piece} lift={piece.id===draft?.id}/>)}
    </group>
    {editing && <Squares/>}
    <Walker editing={editing}/>
    {draft && <Footprint piece={draft} valid={!problem(draft,layout.pieces)}/>}
  </>
}

export function Interior() {
  // Giữ nguyên thế giới bên ngoài, chỉ vẽ cảnh trong nhà mỗi khung hình.
  const scene=useMemo(()=>new Scene(),[])
  useFrame(({gl})=>gl.render(scene,roomView.lens),1)
  return createPortal(<InteriorScene/>,scene)
}
