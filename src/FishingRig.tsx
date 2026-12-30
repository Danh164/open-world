import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color, DoubleSide, Group, InstancedMesh, MathUtils, Mesh, MeshBasicMaterial, Object3D,
  Vector3,
} from 'three'
import { AnglerFish } from './AnglerFish'
import { castTime, fishingPose, landTime, nibbleTime, pullForce, type Phase } from './angling'
import { angler, location, tickFishing } from './game'
import { fishingSound } from './audio'
import { villageY } from './village'
import { Part } from './Traveler'

const tau=2*Math.PI, up=new Vector3(0,1,0)
const mix=MathUtils.lerp
const ease=(t:number)=>MathUtils.smoothstep(t,0,1)
const shaft=20, thread=12
const fiber=new Color('#fff6cb')
const brass=new Color('#e7af58')
function tools() {
  const handle=new Part()
  handle.rod('#65402a',[0,0,.27],[0,0,-.29],.031,10)
  for (let i=0;i<13;i++) handle.rod(i%3?'#ad6c35':'#e6b661',[0,0,.257-i*.024],[0,0,.236-i*.024],.033)
  handle.rod('#e6ad43',[0,0,-.24],[0,0,-.26],.035)
  handle.rod('#233a36',[0,0,.09],[0,-.063,.14],.015)
  handle.rod('#234641',[-.023,-.063,.14],[.032,-.063,.14],.063,12)
  handle.rod('#d59c45',[-.025,-.063,.14],[-.029,-.063,.14],.048,12)
  const bobber=new Part()
  bobber.rod('#422b1b',[0,-.12,0],[0,.28,0],.012)
  bobber.oval('#fbf0ce',[0,.034,0],[.085,.124,.085],12)
  bobber.rod('#18372f',[0,.044,0],[0,.062,0],.087,12)
  bobber.oval('#ff3f14',[0,.1,0],[.084,.098,.084],12)
  bobber.rod('#ffcc47',[0,.205,0],[0,.237,0],.017)
  bobber.rod('#ff3813',[0,.238,0],[0,.31,0],.022)
  const shadow=new Part()
  shadow.oval('#114c4c',[-.23,0,0],[.28,.006,.091],9)
  for (const s of [-1,1]) shadow.quad('#154f4f',[-.39,0,0],[-.58,0,s*.092],[-.52,0,0],[-.47,0,-s*.03])
  return {
    handle:handle.geometry(),bobber:bobber.geometry(),shadow:shadow.geometry(),
    colors:Array.from({length:shaft},(_,i)=>new Color(i%4===0?'#643d29':i<8?'#c48136':'#f0b75e')),
    from:new Vector3(),to:new Vector3(),tip:new Vector3(),end:new Vector3(),delta:new Vector3(),
    pose:new Object3D(), last:'' as Phase|'',reelSound:0, secondNibble:false,
  }
}

const cues={casting:'cast',waiting:'plop',nibble:'nibble',bite:'bite',fight:'hook',landing:'land',broken:'snap'} as const
function sounds(r:ReturnType<typeof tools>,phase:Phase,t:number,held:boolean) {
  if (phase!==r.last) {
    r.last=phase
    r.secondNibble=false
    if (phase in cues) fishingSound(cues[phase as keyof typeof cues])
  }
  if (phase==='nibble' && t>.45 && !r.secondNibble) {
    r.secondNibble=true
    fishingSound('nibble')
  }
  if (phase==='fight' && held && angler.clock>r.reelSound) {
    r.reelSound=angler.clock+.16+.055*angler.line.tension
    fishingSound('reel')
  }
}

// Mọi vị trí đều tính trong hệ trục ở chân nhân vật. Cán cần, tay, dây và phao
// đi theo cùng một chuyển động, kể cả lúc đổi hướng nhìn hoặc cá bơi ngược.
export function FishingRig() {
  const r=useMemo(tools,[])
  const handle=useRef<Mesh>(null!),bobber=useRef<Mesh>(null!),shade=useRef<Mesh>(null!)
  const pole=useRef<InstancedMesh>(null!), drops=useRef<InstancedMesh>(null!)
  const fish=useRef<Group>(null!)
  const rings=useRef<Mesh[]>([])
  useFrame((_,delta)=>{
    tickFishing(delta)
    if (!fishingPose.active) return
    const {line,clock}=angler
    const {phase,time:t,seed,tension,progress}=line
    const held=angler.held.size>0
    const {from,to,tip,end,pose}=r
    sounds(r,phase,t,held)
    const casting=phase==='casting', nibble=phase==='nibble', bite=phase==='bite'
    const fight=phase==='fight', landed=phase==='landing'||phase==='caught'
    const inWater=phase==='waiting'||nibble||bite||fight
    const cast=casting?t/castTime:1
    const land=phase==='caught'?1:landed?ease(t/landTime):0
    const force=fight?pullForce(t,seed):0
    const tug=nibble?Math.sin(t/nibbleTime*tau)**4:0
    const snap=fight?Math.sin(Math.PI*Math.min(t/.36,1)):0
    const strain=fight?.26+.49*tension+.24*force:landed?.48-.31*land:bite?.25:tug*.08
    const flick=casting?.77*ease(cast/.29)-1.03*ease((cast-.29)/.27)+.26*ease((cast-.56)/.44):0
    const bend=fight?.13+.31*tension+.08*force+.20*snap:landed?.37+land*.22:0
    const pitch=.295+flick+bend+.012*Math.sin(clock*2.9)
    fishingPose.pitch=pitch
    fishingPose.strain=strain
    const grip=fishingPose.grip
    grip.y=1.04+.245*pitch
    grip.z=-.391+.082*pitch
    if (fight && held) fishingPose.reel+=Math.min(delta,.1)*14
    handle.current.position.set(grip.x,grip.y,grip.z)
    handle.current.rotation.x=pitch

    let index=0
    function segment(a:Vector3,b:Vector3,radius:number,color:Color) {
      const direction=r.delta.subVectors(b,a), length=direction.length()
      pose.position.lerpVectors(a,b,.5)
      pose.quaternion.setFromUnitVectors(up,direction.normalize())
      pose.scale.set(radius,length+.005,radius)
      pose.updateMatrix()
      pole.current.setMatrixAt(index,pose.matrix)
      pole.current.setColorAt(index++,color)
    }
    // Tay quay của máy câu chạy theo vòng xoay bàn tay trái.
    from.set(-.03,-.063,.14).applyQuaternion(handle.current.quaternion).add(handle.current.position)
    to.set(grip.x-.045,grip.y-.135*Math.sin(pitch)+.025*Math.sin(fishingPose.reel),
      grip.z+.135*Math.cos(pitch)-.025*Math.cos(fishingPose.reel))
    segment(from,to,.011,brass)
    from.copy(to)
    to.x-=.045
    segment(from,to,.017,r.colors[0])
    from.copy(handle.current.position)
    for (let i=0;i<shaft;i++) {
      const k=(i+.5)/shaft
      const flex=pitch-(.125+strain*1.11)*k*k
      const lateral=fight?.086*k*force*Math.sin(t*4.1):0
      to.set(lateral,Math.sin(flex),-Math.cos(flex)).setLength(.16).add(from)
      segment(from,to,(.027-.019*k)*(i%4===0?1.12:1),r.colors[i])
      from.copy(to)
    }
    tip.copy(from)
    const surface=villageY+.035-location.y
    const range=Math.max(5.65,location.x-63.4)+seed*.63
    const near=Math.max(1.83,location.x-67.43)
    const travel=mix(range,near,progress)
    const x=.26+(seed-.5)*.84+.092*Math.sin(clock*1.55)
    const swim=fight?Math.sin(t*3.41+seed)*(.24+.34*force)*(1-progress):0
    // Phao bay theo quỹ đạo ném rồi chạm mặt nước.
    if (casting) {
      const u=Math.max(0,(cast-.28)/.72)
      const fall=.5*9.81*(castTime*.72)**2
      end.set(mix(.1,x,u),mix(3.32,surface,u)+fall*u*(1-u),-mix(1.99,range,u))
      if (cast<.28) end.copy(tip).add(r.delta.set(0,-.72,0))
    } else if (landed) {
      end.set(mix(x,.4+Math.sin(clock*3.7)*.085,land),
        mix(surface+.04,1.47+.055*Math.sin(clock*3.3),land)+.24*Math.sin(land*Math.PI),
        -mix(near,1.69+.095*Math.sin(clock*2.24),land))
    } else if (inWater) {
      end.set(x+swim,surface+.028*Math.sin(clock*4.2)-.10*tug-(bite?.34*ease(t/.18):0),-travel+.10*Math.sin(clock*1.61))
    } else end.copy(tip).add(r.delta.set(.09,-1.32,.14*Math.sin(clock*3)))

    const float=bobber.current
    float.visible=!landed && phase!=='broken' && phase!=='full'
    float.position.copy(end)
    float.rotation.z=.065*Math.sin(clock*3.4)+.21*tug+(bite?.54:0)+swim*.73
    float.rotation.x=fight?.75-.22*force:0
    const slack=inWater?.16*(1-strain):casting?.19:.042
    if (phase!=='broken' && phase!=='full') for (let i=1;i<=thread;i++) {
      const u=i/thread
      to.lerpVectors(tip,end,u)
      to.y+=u*(landed?0:.095)-slack*4*u*(1-u)
      segment(from,to,.0085,fiber)
      from.copy(to)
    }
    pole.current.count=index
    pole.current.instanceMatrix.needsUpdate=true
    if (pole.current.instanceColor) pole.current.instanceColor.needsUpdate=true

    // Bóng cá lượn đến mồi trước khi phao chìm. Mặt nước che phần thân ngập nước.
    const nearBait=nibble||bite||fight
    const approach=phase==='waiting'?ease(t/1.28):1
    shade.current.visible=inWater
    shade.current.position.set(x+swim+.08,surface+.024,-travel-.13-1.85*(1-approach))
    const heading=-Math.PI/2+Math.sin(clock*4)*.31+swim
    shade.current.rotation.y=heading
    shade.current.scale.setScalar(nearBait?1.1:.8)
    fish.current.visible=fight||landed
    fish.current.scale.setScalar(.82+.54*seed)
    fish.current.position.copy(end)
    if (fight) fish.current.position.y+=.04+.14*force
    fish.current.rotation.set(Math.sin(clock*13)*.13,heading*(1-land)+.4*land,
      .12+land*(1.47+.094*Math.sin(clock*7)),'YXZ')

    const splash=phase==='waiting'||bite||phase==='landing'
    const impulse=splash?Math.max(0,1-t/.64):force
    rings.current.forEach((mesh,i)=>{
      const age=((splash?t:clock)*1.25+i/3)%1
      const radius=.105+age*(.49+impulse*.52+strain*.48)
      mesh.position.set(end.x,surface+.026+i*.001,-travel)
      mesh.scale.setScalar(radius)
      mesh.visible=inWater||phase==='landing'
      ;(mesh.material as MeshBasicMaterial).opacity=(1-age)*(.53+.36*impulse)
    })
    const spray=drops.current
    spray.count=0
    if (impulse>.12) for(let i=0;i<15;i++) {
      const angle=i*2.4
      const u=splash?t/(.34+.07*(i%5)):(clock*2.75+i*.38)%1
      if (u>=1) continue
      const distance=u*(.29+.09*(i%4))
      pose.position.set(end.x+Math.cos(angle)*distance,surface+.025+u*(1-u)*(1+i%4*.16),-travel+Math.sin(angle)*distance)
      pose.scale.setScalar((1-u)*.044)
      pose.scale.y*=1.9
      pose.rotation.set(.35,angle,u*1.5)
      pose.updateMatrix()
      spray.setMatrixAt(spray.count++,pose.matrix)
    }
    spray.instanceMatrix.needsUpdate=true
  },-1.5)
  useFrame(({camera,size})=>{
    if (angler.line.phase!=='bite') return
    const pin=document.getElementById('bite-pin')
    if (!pin) return
    const p=bobber.current.getWorldPosition(r.to)
    p.y=villageY+.24
    p.project(camera)
    pin.style.transform='translate3d('+((1+p.x)*size.width*.5-15)+'px,'+((1-p.y)*size.height*.5-37)+'px,0)'
    pin.style.visibility='visible'
  })
  return <>
    <mesh ref={handle} geometry={r.handle}><meshStandardMaterial vertexColors/></mesh>
    <instancedMesh ref={pole} args={[undefined,undefined,shaft+thread+2]} frustumCulled={false}>
      <cylinderGeometry args={[1,1,1,7]}/><meshBasicMaterial/>
    </instancedMesh>
    <mesh ref={bobber} geometry={r.bobber}><meshBasicMaterial vertexColors/></mesh>
    <mesh ref={shade} geometry={r.shadow}>
      <meshBasicMaterial vertexColors side={DoubleSide} transparent opacity={.68} depthWrite={false}/>
    </mesh>
    {[0,1,2].map(i=><mesh key={i} ref={mesh=>{if (mesh) rings.current[i]=mesh}} rotation-x={-Math.PI/2}>
      <ringGeometry args={[.961,1,36]}/>
      <meshBasicMaterial color="#efffd5" transparent depthWrite={false}/>
    </mesh>)}
    <instancedMesh ref={drops} args={[undefined,undefined,15]} frustumCulled={false}>
      <octahedronGeometry/><meshBasicMaterial color="#e4fffa"/>
    </instancedMesh>
    <group ref={fish}><AnglerFish/></group>
  </>
}
