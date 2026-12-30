import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Check, ChevronLeft, ChevronRight, RotateCcw, Shirt, X } from 'lucide-react'
import { useGame } from './game'
import { newOutfit, slots, wardrobe, type Outfit } from './outfit'
import { createRig, disposeRig } from './Traveler'
import './wardrobe.css'

type Slot=keyof Outfit
const labels:Record<Slot,string>={hat:'Nón',shirt:'Áo',pants:'Quần',scarf:'Khăn',pack:'Ba lô'}

function Garment({slot,index}:{slot:Slot;index:number}) {
  const {color,trim}=wardrobe[slot][index]
  return <svg viewBox="0 0 48 48" stroke="#462919" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" fill={color || 'none'} aria-hidden>
    {!color ? <g stroke="#93876a" strokeWidth="2"><circle cx="24" cy="24" r="13"/><path d="M15 33 33 15"/></g> :
    slot==='shirt'?<>
      <path d="M16 6 4 14 8 24 13 22 12 41H36L35 22 40 24 44 14 32 6 24 10Z"/>
      <path fill={trim} d="M16 6Q24 19 32 6H28Q24 10 20 6Z M4 14 8 24 11 22 7 12Z M44 14 40 24 37 22 41 12Z"/>
      {index===2?<path stroke={trim} strokeWidth="2.7" d="M15 20H33 M15 25H33 M15 30H33 M15 35H33"/>:
        <path fill={trim} stroke="none" d="M26 18H33V23L29 25 26 23Z M15 37H33V39H15Z"/>}
    </>:slot==='pants'?<>
      <path d="M12 5H36L39 42H27L24 20 21 42H9Z"/>
      <path fill={trim} d="M12 5H36V10H12Z M9 38H21V42H9Z M27 38H39V42H27Z"/>
      <path fill="none" d="M13 16 18 11M35 16 30 11"/><circle fill="#ffcc68" cx="24" cy="8" r="1.5"/>
    </>:slot==='scarf'?<>
      <path fill={trim} d="M25 16 38 34 29 40 19 21Z"/>
      <path d="M14 16Q18 29 8 39L20 42Q27 32 24 17Z"/>
      <path d="M8 10Q25 3 40 10L39 20Q29 29 9 21Z"/>
      <path fill={trim} d="M8 10Q24 5 40 10 26 17 8 10Z"/>
      <path fill="none" stroke="#ffefbe" strokeWidth="2" d="M12 35 21 38M14 31 22 34M30 33 34 30 M12 17Q24 22 36 17"/>
    </>:slot==='pack'?<>
      <path fill="none" strokeWidth="3" d="M17 10Q24-2 31 10"/>
      <rect x="6" y="19" width="36" height="19" rx="4" fill={trim}/>
      <rect x="10" y="8" width="28" height="34" rx="6"/>
      <path fill={wardrobe.pack[index].flap} d="M10 18V14Q10 8 17 8H31Q38 8 38 14V18Q25 26 10 18Z"/>
      <rect x="15" y="26" width="18" height="13" rx="3" fill={trim}/>
      <path stroke="#fdd783" d="M17 30H31"/>
      <circle cx="24" cy="17" r="4" fill="#ffdb7c"/>
    </>:index===0?<>
      <ellipse cx="24" cy="32" rx="21" ry="5" fill={trim}/>
      <path d="M24 9 3 32Q24 39 45 32Z"/>
      <path fill="none" stroke="#bc7532" d="M11 25Q24 30 37 25 M16 19Q24 22 32 19 M24 10 17 33 M24 10 31 33"/>
    </>:index===1?<>
      <ellipse cx="24" cy="30" rx="21" ry="7"/>
      <path d="M12 28 14 14Q24 7 34 14L36 28Q24 33 12 28Z"/>
      <path fill={trim} d="M12 28V23Q24 27 36 23V28Q24 33 12 28Z"/>
    </>:index===2?<>
      <path d="M5 28Q6 8 21 9 36 10 37 28L16 33Z"/>
      <path fill={trim} d="M14 30 34 26Q52 32 41 35 25 37 14 30Z"/>
      <circle cx="29" cy="19" r="4" fill="#ffdb7c"/>
    </>:<>
      <path d="M11 19 3 33 11 32 16 42 18 22Z"/>
      <path d="M6 13Q22 19 42 12L40 24Q24 30 8 24Z"/>
      <path stroke={trim} strokeWidth="2" fill="none" d="M10 18Q23 23 38 17"/>
    </>}
  </svg>
}

function Model({outfit,angle}:{outfit:Outfit;angle:number}) {
  const rig=useMemo(()=>{
    const avatar=createRig(false,outfit)
    avatar.ribbon.rotation.set(-.62,.03,-1.03)
    avatar.head.rotation.set(-.04,.06,-.035)
    for (const {s,hip,shoulder,elbow} of avatar.sides) {
      shoulder.rotation.set(-.09,0,.18*s)
      elbow.rotation.x=.24
      hip.rotation.set(.045*s,0,.08*s)
    }
    avatar.syncPose(true,false)
    return avatar
  },[outfit])
  useEffect(()=>()=>disposeRig(rig),[rig])
  return <primitive object={rig.root} rotation-y={angle}/>
}

function Preview({outfit,angle,turn}:{outfit:Outfit;angle:number;turn:(value:number)=>void}) {
  const drag=useRef<{id:number;x:number;angle:number}|null>(null)
  return <div className="wardrobe-stage">
    <div className="wardrobe-preview" aria-label="Kéo để xoay nhân vật"
      onPointerDown={e=>{
        if (drag.current || e.button!==0) return
        drag.current={id:e.pointerId,x:e.clientX,angle}
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={e=>{
        const d=drag.current
        if (d && d.id===e.pointerId) turn(d.angle+(e.clientX-d.x)*.019)
      }}
      onLostPointerCapture={()=>{drag.current=null}}>
      <Canvas flat frameloop="demand" dpr={[1,1.75]} camera={{position:[0,1.65,-4.8],fov:27}}
        onCreated={({camera})=>camera.lookAt(0,.97,0)}>
        <hemisphereLight args={['#fff9e7','#eacdab',1.75]}/>
        <directionalLight position={[-3,5,-4]} color="#ffe6c3" intensity={2.05}/>
        <directionalLight position={[4,3,2]} color="#ffeecc" intensity={1.25}/>
        <mesh position-y={-.018} rotation-x={-Math.PI/2} scale={[.45,.32,1]}>
          <circleGeometry args={[1,28]}/><meshBasicMaterial transparent opacity={.22} color="#543b28"/>
        </mesh>
        <Model outfit={outfit} angle={angle}/>
      </Canvas>
    </div>
    <div className="wardrobe-turn">
      <button aria-label="Xoay trái" onClick={()=>turn(angle-Math.PI/4)}><ChevronLeft/></button>
      <span>Kéo để xoay</span>
      <button aria-label="Xoay phải" onClick={()=>turn(angle+Math.PI/4)}><ChevronRight/></button>
    </div>
  </div>
}

export function Wardrobe() {
  const open=useGame(s=>s.open)
  const wear=useGame(s=>s.wear)
  const outfit=useGame(s=>s.outfit)
  const [draft,setDraft]=useState(outfit)
  const [angle,turn]=useState(.36)
  const choose=(slot:Slot,index:number)=>{
    setDraft({...draft,[slot]:index})
    if (slot==='pack') turn(Math.PI-.36)
    else if (Math.cos(angle)<0) turn(.36)
  }
  return <div className="wardrobe" role="dialog" aria-modal="true" aria-labelledby="wardrobe-title">
    <div className="wardrobe-sheet">
      <div className="wardrobe-top">
        <Shirt/><h2 id="wardrobe-title">Tủ đồ của mình</h2>
        <button className="wardrobe-close" aria-label="Đóng" onClick={()=>open(null)}><X/></button>
      </div>
      <Preview outfit={draft} angle={angle} turn={turn}/>
      <div className="wardrobe-options">
        {slots.map(slot=><div key={slot} role="group" aria-label={labels[slot]} className="wardrobe-row">
          <div><strong>{labels[slot]}</strong><span>{wardrobe[slot][draft[slot]].name}</span></div>
          {wardrobe[slot].map((item,index)=>
            <button key={index} data-slot={slot} data-option={index} aria-pressed={index===draft[slot]}
              aria-label={labels[slot]+' · '+item.name} title={item.name} onClick={()=>choose(slot,index)}>
              <Garment slot={slot} index={index}/>
              {index===draft[slot] && <i><Check/></i>}
            </button>)}
        </div>)}
      </div>
      <div className="wardrobe-bottom">
        <button className="wardrobe-reset" onClick={()=>{setDraft(newOutfit());turn(.36)}}><RotateCcw/>Mặc định</button>
        <button className="wardrobe-apply" onClick={()=>{wear(draft);open(null)}}><Check/>Mặc bộ này</button>
      </div>
    </div>
  </div>
}
