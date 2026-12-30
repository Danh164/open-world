import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Bone, BufferAttribute, CircleGeometry, DoubleSide, DynamicDrawUsage, Group,
  IcosahedronGeometry, InstancedMesh, MathUtils, MeshBasicMaterial, MeshLambertMaterial,
  Object3D, Skeleton, SkinnedMesh, Sphere, TorusGeometry, Vector3,
} from 'three'
import { Part } from './Traveler'
import { useGame } from './game'
import { traffic, villageY } from './village'

const rubber='#292831', silver='#bdccc9', metal='#506168', gold='#ffc55b'
const ink='#35252a', pants='#26374d', straw='#e59c43', tan='#884323'
const colors = [
  { frame:'#078d85', shirt:'#aa4159', trim:'#ffcc6b', skin:'#db9465' },
  { frame:'#cb4926', shirt:'#277078', trim:'#ffda73', skin:'#d98e56' },
  { frame:'#bd3830', shirt:'#76519f', trim:'#f7b6a2', skin:'#ea9c72' },
  { frame:'#3c699a', shirt:'#e39c23', trim:'#fff1bb', skin:'#bd7448' },
]
type Palette = typeof colors[number]
type Point = [number,number,number]
const turn = Math.PI*2

function vehicle(p:Part, bicycle:boolean, frame:string, radius:number) {
  for (const s of [-1,1]) {
    p.rod(silver,[s*.059,radius,-.55],[s*.059,.746,-.458],bicycle?.015:.029,6)
    p.rod(frame,[s*.056,radius,.55],[s*.056,.497,.128],.023,6)
    p.rod(metal,[s*.056,radius,.55],[s*.083,.736,.608],.014,5)
    p.rod(rubber,[s*.165,1,-.375],[s*.31,1,-.335],.024,6)
  }
  p.rod(silver,[-.23,1,-.375],[.23,1,-.375],.017)
  p.rod(frame,[0,.672,-.475],[0,.99,-.377],bicycle?.021:.066)
  p.box(metal,[0,.733,.578],[.316,.038,.41])
  p.box('#ff4622',[0,.698,.781],[.108,.051,.03])
  if (bicycle) {
    p.rod(frame,[0,.288,-.026],[0,.723,-.454],.024)
    p.rod(frame,[0,.288,-.026],[0,.815,.142],.025)
    p.rod(frame,[0,.604,.071],[0,.78,-.45],.022)
    p.rod(frame,[-.008,.304,-.032],[0,radius,.55],.027)
    p.rod(silver,[0,.719,.097],[0,.842,.143],.017)
    p.loft(ink,[[.787,.057,.09,.114],[.831,.127,.16,.114]],8,.6)
    p.rod(metal,[-.046,.288,-.026],[.046,.288,-.026],.081,10)
    // Giỏ tre gắn trước ghi đông.
    p.loft(straw,[[.723,.158,.119,-.632],[.954,.206,.161,-.632]],10,.72)
    p.loft(tan,[[.933,.209,.166,-.632],[.957,.211,.168,-.632]],10,.72)
  } else {
    p.loft(frame,[[.19,.106,.148,.039],[.47,.156,.215,.126],[.635,.152,.36,.254]],10,.6)
    p.loft('#fde2a8',[[.23,.096,.072,-.155],[.677,.167,.085,-.384],[.835,.091,.07,-.421]],10,.6)
    p.loft(ink,[[.613,.157,.35,.254],[.708,.149,.357,.254]],10,.65)
    p.rod(metal,[-.139,.284,.01],[.139,.284,.01],.106,10)
    p.rod(silver,[.146,.193,.073],[.146,.264,.726],.053,9)
    p.rod(frame,[0,.965,-.371],[0,.965,-.548],.11,12)
    p.rod('#fff7bf',[0,.965,-.546],[0,.965,-.56],.086,12)
    p.rod(rubber,[-.236,.154,-.142],[.236,.154,-.142],.021)
    for (const s of [-1,1]) {
      p.rod(silver,[s*.222,1,-.374],[s*.327,1.197,-.436],.011,5)
      p.oval(metal,[s*.327,1.197,-.436],[.064,.046,.024],6)
      p.rod(silver,[s*.093,.279,.55],[s*.093,.567,.408],.03,5)
      p.rod(gold,[s*.148,.964,-.403],[s*.148,.964,-.465],.037,6)
    }
    p.box(frame,[0,.623,.70],[.2,.109,.131])
    p.box('#f7e7b8',[0,.52,.763],[.164,.104,.012])
  }
}

function rider(p:Part, bicycle:boolean, hip:number, palette:Palette) {
  const { shirt,skin,trim,frame }=palette
  p.loft(pants,[[hip-.069,.139,.103,.122],[hip+.083,.179,.154,.122]],10,.68)
  p.loft(shirt,[[hip+.018,.181,.163,.123],[hip+.327,.189,.142,.045],
    [hip+.436,.208,.121,.014],[hip+.51,.095,.083,-.004]],10,.79)
  p.loft(trim,[[hip+.43,.147,.127,.008],[hip+.489,.173,.121,.005],[hip+.523,.101,.1]],10)
  const y=hip+.665
  p.oval(ink,[0,y+.013,.026],[.179,.189,.161],10)
  p.oval(skin,[0,y,-.057],[.166,.177,.166],10)
  p.oval('#c37650',[0,y-.034,-.219],[.019,.013,.017],5)
  for (const s of [-1,1]) {
    p.rod('#863930',[0,y-.083,-.202],[s*.035,y-.074,-.204],.006,5)
    p.oval(ink,[s*.07,y+.002,-.205],[.017,.024,.014],5)
    p.oval('#ee926f',[s*.096,y-.044,-.183],[.026,.011,.011],5)
    p.rod(ink,[s*.046,y+.051,-.213],[s*.10,y+.054,-.185],.008,4)
    const strap=bicycle ? '#b53536' : ink
    p.rod(strap,[s*.177,y+.101,-.048],[s*.143,y-.091,-.095],.012,5)
    p.rod(strap,[s*.143,y-.091,-.095],[0,y-.183,-.105],.012,5)
    const elbow:Point=[s*.265,hip+.219,-.098]
    const hand:Point=[s*.246,1,-.356]
    p.rod(shirt,[s*.16,hip+.377,.014],elbow,.083)
    p.rod(shirt,elbow,[s*.25,1.016,-.292],.067)
    p.rod(trim,[s*.254,1.02,-.265],[s*.25,1.016,-.301],.071)
    p.oval(skin,hand,[.06,.055,.079],6)
  }
  if (bicycle) {
    p.loft('#8e4c2b',[[y+.085,.365,.365,-.021],[y+.106,.367,.367,-.021]],20)
    p.loft('#f4c36d',[[y+.105,.368,.368,-.021],[y+.329,.025,.025,-.021]],20)
    p.oval(ink,[0,y-.078,.16],[.104,.104,.083],7)
  } else {
    p.loft(frame,[[y+.029,.201,.207,-.018],[y+.128,.207,.213,-.018],
      [y+.219,.158,.164,-.018],[y+.27,.072,.073,-.018]],12)
    p.loft('#fff1d7',[[y+.096,.21,.217,-.018],[y+.126,.212,.217,-.018]],12)
    p.oval(ink,[0,y+.072,-.209],[.177,.021,.101],8)
  }
}

function cargo(p: Part, bicycle:boolean, id:number) {
  const w=bicycle?.248:.334, z=.586
  for (let j=0;j<3;j++) {
    const y=.757+j*.091, a=w-.037+j*.021, b=.185+j*.017
    p.loft(j===2 ? gold : straw,[[y,a,b,z],[y+.031,a+.004,b+.004,z]],10,.56)
  }
  // Sọt cam, bưởi hoặc thanh long, thêm lá và gói buộc lạt.
  const fruit=['#ff9725','#96b53a','#df3861','#e9ac33'][id]
  for (let i=-1;i<=1;i++) for (const side of [-1,1]) {
    const x=i*w*.556, b=z+.081*side
    p.add(fruit,new IcosahedronGeometry(.093,0),[x,.987,b])
    p.rod('#528331',[x,1.056,b],[x+.042,1.092,b+.03],.019,4)
  }
  p.add(fruit,new IcosahedronGeometry(.089,0),[-.055,1.083,z])
  if (bicycle) {
    p.box('#65954a',[0,.975,-.64],[.213,.105,.175])
    p.box('#ffe0a1',[0,.975,-.64],[.025,.111,.18])
    p.box('#ffe0a1',[0,.975,-.64],[.22,.116,.019])
    for (const s of [-1,1]) {
      p.rod(silver,[s*.076,.346,-.55],[s*.102,.741,-.662],.009,4)
      p.rod(silver,[s*.072,.369,.535],[s*.078,.691,.112],.015,5)
    }
  } else {
    for (const s of [-1,1]) {
      p.box('#378681',[s*.237,.561,z],[.182,.367,.309])
      p.box('#175756',[s*.237,.65,z],[.193,.08,.319])
      p.box('#ffde8a',[s*.237,.566,z],[.027,.377,.334])
    }
  }
}

function mudguard(p:Part,frame:string,radius:number) {
  const edge=(s:number,a:number):Point=>[s*.066,radius+.342*Math.cos(a),-.55+.342*Math.sin(a)]
  for (let i=0;i<12;i++) {
    const a=-1.08+i*.20
    p.quad(frame,edge(-1,a),edge(1,a),edge(1,a+.2),edge(-1,a+.2))
    for(const s of [-1,1]) p.rod(silver,edge(s,a),edge(s,a+.2),.008,4)
  }
}

// Xe, người lái và hai bánh dùng chung một lưới với mười khớp.
function commuter(kind:typeof traffic[number]['kind'],id:number) {
  const bicycle=kind==='bicycle', radius=bicycle?.333:.284
  const hip=bicycle?.892:.771, palette=colors[id%colors.length]
  const p=new Part()
  const bones=Array.from({length:10},()=>new Bone())
  const joints:number[]=[]
  function bind(index:number) {
    while(joints.length<p.vertexCount) joints.push(index)
  }
  vehicle(p,bicycle,palette.frame,radius)
  rider(p,bicycle,hip,palette)
  const w=bicycle?.248:.334
  p.loft('#b86b34',[[.749,w-.045,.177,.586],[.964,w,.213,.586]],10,.56)
  bind(0)
  const tube=bicycle?.025:.047
  for (let i=1;i<=2;i++) {
    p.add(rubber,new TorusGeometry(radius-tube,tube,5,20).rotateY(Math.PI/2))
    p.add(silver,new TorusGeometry(radius-2*tube,.011,4,20).rotateY(Math.PI/2))
    bind(i)
  }
  if (bicycle) {
    for (const s of [-1,1]) p.rod(metal,[s*.062,0,0],[s*.127,s*.151,0],.015,5)
    bind(3)
  }
  const width=bicycle?.136:.183
  for (let side=0;side<2;side++) {
    const i=4+side*3
    p.loft(pants,[[-.361,.068,.067],[-.25,.079,.076],[.03,.089,.087]],7)
    bind(i)
    p.loft(pants,[[-.337,.069,.061],[.027,.079,.076]],7)
    p.rod(palette.skin,[0,-.372,0],[0,-.302,0],.044,5)
    bind(i+1)
    p.box(ink,[0,-.043,-.043],[.128,.051,.225])
    p.box(tan,[0,-.014,-.066],[.134,.048,.13])
    bind(i+2)
  }
  const simple=p.vertexCount
  cargo(p,bicycle,id)
  if (!bicycle) mudguard(p,palette.frame,radius)
  bind(0)
  for (let i=1;i<=2;i++) {
    const inner=radius-tube*2
    p.rod(metal,[-.061,0,0],[.061,0,0],bicycle?.031:.057,7)
    for (let j=0;j<12;j++) {
      const a=j*turn/12
      p.rod(silver,[0,0,0],[0,inner*Math.cos(a),inner*Math.sin(a)],bicycle?.005:.009,4)
    }
    p.box(gold,[0,inner*.78,0],[.022,.029,.053])
    bind(i)
  }
  const geometry=p.geometry(), full=p.vertexCount
  const indices=new Uint16Array(joints.length*4), weights=new Float32Array(joints.length*4)
  for (let i=0;i<joints.length;i++) {
    indices[i*4]=joints[i]
    weights[i*4]=1
  }
  geometry.setAttribute('skinIndex',new BufferAttribute(indices,4))
  geometry.setAttribute('skinWeight',new BufferAttribute(weights,4))
  const material=new MeshLambertMaterial({vertexColors:true,flatShading:true,side:DoubleSide})
  const mesh=new SkinnedMesh(geometry,material)
  mesh.add(...bones)
  mesh.bind(new Skeleton(bones))
  mesh.boundingSphere=new Sphere(new Vector3(0,1,0),1.6)
  mesh.receiveShadow=true
  mesh.name=bicycle?'Xe đạp chở hàng':'Xe máy chở hàng'
  bones[1].position.set(0,radius,-.55)
  bones[2].position.set(0,radius,.55)
  bones[3].position.set(0,.288,-.026)
  // Tìm vị trí đầu gối trong mặt phẳng đứng để chân luôn bám bàn đạp.
  function pose(travel:number,speed:number,near:boolean) {
    geometry.setDrawRange(0,near ? full : simple)
    const angle=-travel/(radius*2.08)
    if (near) bones[1].rotation.x=bones[2].rotation.x=-travel/radius
    bones[3].rotation.x=angle
    const rolling=MathUtils.smoothstep(speed,.04,1.15)
    mesh.rotation.z=bicycle?.023*Math.sin(angle)*rolling:0
    for (let side=0;side<2;side++) {
      const s=side*2-1, i=4+side*3, x=width*s
      const rest=!bicycle && side===0 ? 1-rolling : 0
      const y=bicycle ? .365+.151*s*Math.cos(angle) : .253-.174*rest
      const z=bicycle ? .021+.151*s*Math.sin(angle) : -.091+.159*rest
      const dy=y-hip, dz=z-.122
      const height=Math.sqrt(Math.max(0,.361**2/(dy*dy+dz*dz)-.25))
      const kneeY=hip+.5*dy-height*dz, kneeZ=.122+.5*dz+height*dy
      bones[i].position.set(x,hip,.122)
      bones[i].rotation.x=Math.atan2(.122-kneeZ,hip-kneeY)
      bones[i+1].position.set(x,kneeY,kneeZ)
      bones[i+1].rotation.x=Math.atan2(kneeZ-z,kneeY-y)
      bones[i+2].position.set(x,y,z)
    }
  }
  return {mesh,pose}
}

function fleet() {
  const root=new Group()
  const vehicles=traffic.map((v,i)=>commuter(v.kind,i))
  const shadow=new CircleGeometry(1,16).rotateX(-Math.PI/2)
  const shades=new Float32Array(shadow.getAttribute('position').count*4)
  shades[3]=.43
  shadow.setAttribute('color',new BufferAttribute(shades,4))
  const paint=new MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false})
  const contact=new InstancedMesh(shadow,paint,vehicles.length)
  contact.frustumCulled=false
  contact.instanceMatrix.setUsage(DynamicDrawUsage)
  const stamp=new Object3D()
  stamp.scale.set(.57,1,1.21)
  root.add(contact,...vehicles.map(v=>v.mesh))
  function update(x:number,z:number,low:boolean) {
    let count=0
    for (let i=0;i<vehicles.length;i++) {
      const {mesh,pose}=vehicles[i], v=traffic[i]
      const d2=(v.x-x)**2+(v.z-z)**2
      mesh.visible=v.visible && d2<(low?44:66)**2
      if (!mesh.visible) continue
      mesh.position.set(v.x,villageY,v.z)
      mesh.rotation.y=v.yaw
      pose(v.travel,v.speed,d2<(low?18:32)**2)
      stamp.position.set(v.x,villageY+.017,v.z)
      stamp.rotation.y=v.yaw
      stamp.updateMatrix()
      contact.setMatrixAt(count++,stamp.matrix)
    }
    contact.visible=count>0
    contact.count=count
    if (count) contact.instanceMatrix.needsUpdate=true
  }
  function dispose() {
    for (const {mesh} of vehicles) {
      mesh.geometry.dispose()
      mesh.material.dispose()
      mesh.skeleton.dispose()
    }
    contact.dispose()
    shadow.dispose()
    paint.dispose()
  }
  return {root,update,dispose}
}

export function Commuters() {
  const models=useMemo(fleet,[])
  const low=useGame(s=>s.quality==='low')
  useEffect(()=>models.dispose,[models])
  useFrame(({camera})=>models.update(camera.position.x,camera.position.z,low))
  return <primitive object={models.root}/>
}
