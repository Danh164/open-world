import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, CircleGeometry, Color, DynamicDrawUsage, Group, InstancedMesh,
  Matrix4, MeshBasicMaterial, MeshLambertMaterial, Object3D,
} from 'three'
import { Part } from './Traveler'
import { calendar } from './calendar'
import { useGame } from './game'
import { stalls, villageY, marketOpen, walkers } from './village'
import { vendors } from './vendors'
import { contactMarker } from './contactMarker'
import { giftReady } from './postcards'
import { weather } from './weather'

const skin='#e8a06b', hair='#38272b', navy='#243749', straw='#f6bc68'
const shirts=['#ce4432','#258579','#6a62a9','#4278ad','#27899b','#bf5174','#cd6b32','#699444']
const white='#ffffff'

function residents() {
  const root=new Group()
  const paint=new MeshLambertMaterial({vertexColors:true})
  const ink=new MeshBasicMaterial({vertexColors:true})
  const shade=new MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false})
  const meshes:InstancedMesh[]=[]
  function batch(part:Part,flat=false) {
    const item=new InstancedMesh(part.geometry(),flat?ink:paint,16)
    item.instanceMatrix.setUsage(DynamicDrawUsage)
    item.frustumCulled=false
    item.receiveShadow=!flat
    meshes.push(item)
    root.add(item)
    return item
  }
  const shirt=new Part()
  shirt.loft(white,[[-.12,.238,.174],[.16,.185,.135],[.385,.229,.155],[.45,.18,.129],[.49,.09,.08]],10,.78)
  shirt.box('#d8ccb1',[0,.2,-.151],[.024,.39,.019])
  shirt.rod('#f9dd98',[-.14,.449,-.092],[0,.36,-.157],.018,5)
  shirt.rod('#f9dd98',[0,.36,-.157],[.14,.449,-.092],.018,5)
  const torso=batch(shirt)

  const face=new Part()
  face.rod(skin,[0,-.205,0],[0,-.117,0],.078)
  face.loft(skin,[[-.155,.085,.102,-.046],[-.09,.149,.15,-.026],[.078,.17,.163],[.15,.137,.13]],10)
  face.loft(hair,[[.059,.176,.169],[.154,.163,.162],[.206,.068,.078]],10)
  face.oval(hair,[0,.026,.082],[.163,.159,.111])
  face.oval(skin,[0,-.042,-.173],[.024,.029,.02],5)
  face.box('#913b38',[0,-.098,-.175],[.063,.012,.008])
  for(const s of [-1,1]) {
    face.oval(hair,[s*.073,.004,-.159],[.018,.022,.014],5)
    face.oval(skin,[s*.153,-.032,-.003],[.028,.041,.034],5)
    face.rod(hair,[s*.051,.046,-.16],[s*.092,.047,-.145],.009,5)
  }
  const heads=batch(face)
  const hat=new Part()
  hat.loft(straw,[[.108,.342,.342],[.125,.346,.346],[.319,.035,.035]],16)
  hat.loft('#ad5231',[[.109,.347,.347],[.124,.347,.347]],16)
  hat.loft('#ffdf8c',[[.167,.282,.282],[.181,.26,.26]],16)
  for(const s of [-1,1]) hat.rod('#ad5231',[s*.25,.11,-.033],[s*.038,-.164,-.092],.012,4)
  const hats=batch(hat)
  const leg=new Part()
  leg.loft(navy,[[-.698,.09,.09],[-.31,.09,.098],[-.045,.114,.129],[.03,.092,.097]],7)
  leg.loft('#533427',[[-.787,.093,.144,-.045],[-.754,.094,.145,-.045],[-.683,.08,.095]],8)
  leg.loft('#aa6337',[[-.788,.096,.146,-.045],[-.766,.096,.146,-.045]],8)
  const legs=batch(leg)
  const sleeve=new Part(), lower=new Part()
  sleeve.loft(white,[[-.307,.074,.076],[-.267,.085,.085],[.003,.09,.094],[.069,.048,.048]],7)
  sleeve.loft('#d6bd9c',[[-.29,.085,.085],[-.27,.087,.087]],7)
  lower.rod(skin,[0,0,0],[0,-.257,0],.055,6)
  lower.oval(skin,[0,-.28,0],[.065,.079,.066],6)
  const arms=batch(sleeve), hands=batch(lower)
  const basket=new Part()
  basket.loft('#bd6e30',[[-.27,.135,.106],[-.092,.208,.137]],10)
  basket.loft(straw,[[-.135,.204,.141],[-.083,.214,.146]],10)
  for (const s of [-1,1]) {
    basket.rod(straw,[s*.159,-.118,0],[s*.062,.026,0],.016,5)
    basket.oval('#99b73b',[s*.075,-.089,0],[.077,.082,.077],6)
  }
  basket.oval('#ff9d36',[0,-.074,-.045],[.076,.081,.074],6)
  const baskets=batch(basket)
  const markers=batch(contactMarker(false),true)
  const gifts=batch(contactMarker(true),true)

  const disc=new CircleGeometry(.47,12).rotateX(-Math.PI/2)
  const tint=new Float32Array(disc.getAttribute('position').count*4)
  tint[3]=.46
  disc.setAttribute('color',new BufferAttribute(tint,4))
  const shadows=new InstancedMesh(disc,shade,8)
  shadows.frustumCulled=false
  root.add(shadows)
  meshes.push(shadows)
  const pose=new Object3D(),base=new Object3D()
  const matrix=new Matrix4(),elbow=new Matrix4()
  const colors=shirts.map(s=>new Color(s))
  function put(mesh:InstancedMesh,x:number,y:number,z:number,rx=0,ry=0,rz=0,color?:Color,parent=base.matrix) {
    pose.position.set(x,y,z)
    pose.rotation.set(rx,ry,rz,'YXZ')
    pose.updateMatrix()
    matrix.multiplyMatrices(parent,pose.matrix)
    if (color) mesh.setColorAt(mesh.count,color)
    mesh.setMatrixAt(mesh.count++,matrix)
  }
  function update(cx:number,cz:number,lite:boolean) {
    root.visible=Math.abs(cx-88)<84 && Math.abs(cz-51)<63
    if (!root.visible) return
    const game=useGame.getState()
    for (const mesh of meshes) mesh.count=0
    for (let i=0;i<8;i++) {
      const counter=stalls[i],walker=walkers[i-4]
      const selling=i<4
      if (selling ? !marketOpen(calendar.hour) : !walker.visible) continue
      const {x,z}=selling ? counter : walker
      const dx=cx-x, dz=cz-z, dist=dx*dx+dz*dz
      if (dist>(lite?27:42)**2) continue
      const t=weather.elapsed+i*1.57
      const swinging=!selling && walker.walking
      const stride=swinging ? Math.sin(walker.travel*5.36) : 0
      const yaw=selling ? -counter.face*Math.PI/2 : walker.yaw
      const size=[1,.98,.95,1.04,.95,.98,1.04,.99][i]
      // Đứng lệch tâm quầy để vành nón của người chơi không che mặt người bán.
      base.position.set(x,villageY,selling ? z+.96 : z)
      base.rotation.y=yaw
      base.scale.setScalar(size)
      base.updateMatrix()
      put(shadows,0,.019,0)
      const y=.788-.042*stride*stride
      const work=selling?.5+.5*Math.sin(t*1.7):0
      put(torso,0,y,0,-work*.089,.07*stride,0,colors[i])
      put(heads,0,y+.659,-.049*work,-.075*work,.21*Math.sin(t*.89))
      if (i===0 || i===2 || i===4 || i===5 || i===7 || (!selling && weather.rain>.2)) {
        put(hats,0,y+.659,-.049*work,-.075*work,.21*Math.sin(t*.89))
      }
      for(const s of [-1,1]) {
        put(legs,s*.105,y,0,s*stride*.39)
        const carry=!selling && s===1
        const pitch=selling ? .42+.34*work*s : -.06-.38*s*stride
        put(arms,s*.209,y+.387,0,pitch,0,s*(carry?.33:.16),colors[i])
        elbow.copy(matrix)
        put(hands,0,-.282,0,selling ? .78+.23*Math.sin(3*t+s) : carry?.19:.27,0,-s*.115,undefined,elbow)
        if (carry) put(baskets,.398,y-.174,-.032+.17*stride,0,.45)
      }
      if (selling && dist<19*19) {
        const {role}=vendors[i]
        const ready=giftReady(game,role)
        if (ready || !game.met.includes(role))
          put(ready?gifts:markers,.32*counter.face,1.85+.04*Math.sin(t*2),-1.55,0,Math.atan2(dx,dz-.96)-yaw)
      }
    }
    for(const mesh of meshes) {
      mesh.visible=mesh.count>0
      if (!mesh.visible) continue
      mesh.instanceMatrix.needsUpdate=true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate=true
    }
  }
  return {root,update,dispose(){
    for(const m of meshes) { m.dispose(); m.geometry.dispose() }
    paint.dispose()
    ink.dispose()
    shade.dispose()
  }}
}

export function Residents() {
  const set=useMemo(residents,[])
  const low=useGame(s=>s.quality==='low')
  useEffect(()=>set.dispose,[set])
  useFrame(({camera})=>set.update(camera.position.x,camera.position.z,low))
  return <primitive object={set.root}/>
}
