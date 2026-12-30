import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferAttribute, BufferGeometry, DoubleSide, DynamicDrawUsage, Mesh, type MeshBasicMaterial } from 'three'
import { calendar } from './calendar'
import { useGame } from './game'
import { randomSequence, smooth } from './terrain'

type WaterMotion={
  level:number; depth:number; swim:number; stroke:number; speed:number; impact:number
}

const tau=Math.PI*2
const waveCount=9, dropCount=40, segments=8

// Cả gợn nước lẫn giọt bắn dùng một lưới. Chỉ cập nhật phần bộ đệm đang có hình.
function makeWake() {
  const geo=new BufferGeometry()
  const strips=waveCount*3+2
  const vertices=strips*(segments+1)*2+dropCount*6
  const pos=new BufferAttribute(new Float32Array(vertices*3),3).setUsage(DynamicDrawUsage)
  const tint=new BufferAttribute(new Float32Array(vertices*4),4).setUsage(DynamicDrawUsage)
  const index=new BufferAttribute(new Uint16Array(strips*segments*6+dropCount*24),1).setUsage(DynamicDrawUsage)
  geo.setAttribute('position',pos)
  geo.setAttribute('color',tint)
  geo.setIndex(index)
  geo.setDrawRange(0,0)
  let count=0, end=0
  function vertex(x:number,y:number,z:number,alpha:number,shade:number) {
    pos.setXYZ(count,x,y,z)
    tint.setXYZW(count++,shade,.88+.12*shade,1,alpha)
  }
  function tri(a:number,b:number,c:number) {
    index.array[end++]=a
    index.array[end++]=b
    index.array[end++]=c
  }
  function arc(x:number,z:number,r:number,w:number,angle:number,span:number,alpha:number) {
    for (let i=0;i<=segments;i++) {
      const t=i/segments, a=angle+span*t
      const c=Math.cos(a), s=Math.sin(a)
      const width=w*(1-(2*t-1)**2)
      const j=count
      vertex(x+r*c,0,z+r*s,alpha,.95)
      vertex(x+(r-width)*c,0,z+(r-width)*s,alpha*.76,.34)
      if (i) {
        tri(j-2,j-1,j)
        tri(j,j-1,j+1)
      }
    }
  }
  const random=randomSequence(6321)
  const waves=Array.from({length:waveCount},()=>({x:0,z:0,age:2,angle:0,drive:0,power:0}))
  const drops=Array.from({length:dropCount},()=>({x:0,z:0,vx:0,vz:0,vy:0,age:1,size:0}))
  let wi=0, di=0, timer=0, step=0, lastImpact=0, lastPhase=0
  function reset() {
    for (const w of waves) w.age=2
    for (const d of drops) d.size=0
    timer=lastImpact=lastPhase=0
  }
  function spray(x:number,z:number,angle:number,energy:number,n:number,spread:number) {
    for(let i=0;i<n;i++) {
      const d=drops[di++%dropCount]
      const a=angle+spread*(random()-.5)
      const c=Math.cos(a),s=Math.sin(a),v=.52+random()*1.12
      d.x=x+c*.085
      d.z=z+s*.085
      d.vx=c*v
      d.vz=s*v
      d.vy=energy*(.52+.48*random())
      d.age=0
      d.size=.016+.023*random()
    }
  }
  // Lưu tâm gợn và vận tốc giọt theo tọa độ thế giới để vệt cũ nằm lại
  // trên mặt hồ cả khi người chơi đang đổi hướng.
  function draw(water:WaterMotion,x:number,z:number,yaw:number,dt:number) {
    count=end=0
    const {depth,swim,speed,impact,stroke}=water
    const wet=smooth(.005,.2,depth)
    const drive=smooth(.04,2.8,speed)
    const enter=impact>lastImpact+.025
    const phase=(stroke/tau)%1
    const c=Math.cos(yaw),s=Math.sin(yaw)
    if (enter) spray(x,z,yaw,1.3+impact*2.25,8+Math.floor(20*impact),tau)
    if(swim>.4) {
      // Đồng bộ hai lần tung nước với lúc dang tay và đạp chân trong Traveler.
      const arms=phase>=.3 && lastPhase<.3
      const kick=phase>=.78 && lastPhase<.78
      if (arms || kick && drive>.2) {
        for(let i=-1;i<=1;i+=2) {
          const dx=i*(arms?.56:.22), dz=arms?-.33-.28*drive:.63
          spray(x+c*dx-s*dz,z+s*dx+c*dz,yaw+(arms?.68:1.16)*i+(i<0?Math.PI:0),.78+drive*1.13,arms?5:3,1.6)
        }
      }
    }
    timer-=dt
    if(timer<=0 || enter) {
      const w=waves[wi++%waveCount]
      const offset=swim<.4 && speed>.2 ? ((step++%2)*2-1)*.11 : 0
      w.x=x+c*offset
      w.z=z+s*offset
      w.angle=yaw
      w.age=0
      w.drive=enter?0:drive
      w.power=enter?impact:0
      if(offset && !enter) spray(w.x,w.z,yaw+1.57,1.05+drive*.7,5,2.65)
      timer=.78-.59*Math.sqrt(drive)
    }
    lastPhase=phase
    lastImpact=impact
    for(const w of waves) {
      if(w.age>=1.38) continue
      w.age+=dt
      const t=w.age/1.38
      const radius=.19+(.91+.74*w.power)*t
      const width=(.053+.034*w.power)*(1-.65*t)
      const a=(.47+.19*w.drive+.29*w.power)*(1-smooth(.08,1,t))
      const dx=w.x-x,dz=w.z-z
      arc(dx,dz,radius,width,w.angle-1.03,1.93,a)
      arc(dx,dz,radius,width,w.angle+2.24,1.93,a)
      if (w.drive<.78) arc(dx,dz,radius,width,w.angle+4.27,.85,a*(1-w.drive))
    }
    if (drive>.01 && swim>.15) {
      const bow=.38+.05*Math.cos(stroke)
      arc(s*.25,-c*.25,bow,.078,yaw+3.43,1.25,drive*swim*.85)
      arc(s*.25,-c*.25,bow,.078,yaw+4.74,1.25,drive*swim*.85)
    }
    for (const d of drops) {
      if(!d.size) continue
      d.age+=dt
      const t=d.age,y=t*(d.vy-4.9*t)
      if (y<-.09) {d.size=0; continue}
      const dx=d.x+d.vx*t-x,dz=d.z+d.vz*t-z
      const foam=y<=.02, r=d.size*(foam?1.65:1),h=foam?.008:r*1.55
      const j=count,b=Math.max(.006,y)
      vertex(dx,b+h,dz,.98,1)
      vertex(dx,b-h,dz,.85,.18)
      vertex(dx+r,b,dz,.88,.74)
      vertex(dx,b,dz+r,.88,.5)
      vertex(dx-r,b,dz,.88,.4)
      vertex(dx,b,dz-r,.88,.8)
      for(let i=0;i<4;i++) {
        const u=j+2+i,v=j+2+(i+1)%4
        tri(j,u,v)
        tri(j+1,v,u)
      }
    }
    geo.setDrawRange(0,end)
    pos.addUpdateRange(0,count*3)
    tint.addUpdateRange(0,count*4)
    index.addUpdateRange(0,end)
    pos.needsUpdate=tint.needsUpdate=index.needsUpdate=true
    return wet
  }
  return {geo,reset,draw}
}

export function SwimWake({water}:{water:WaterMotion}) {
  const wake=useMemo(makeWake,[])
  const ref=useRef<Mesh<BufferGeometry,MeshBasicMaterial>>(null!)
  useEffect(()=>()=>wake.geo.dispose(),[wake])
  useFrame((_,delta)=>{
    const mesh=ref.current
    if(water.depth<=.005 || useGame.getState().mode!=='foot') {
      if(mesh.visible) wake.reset()
      mesh.visible=false
      return
    }
    const {panel,room}=useGame.getState()
    if (panel || room) return
    const parent=mesh.parent!
    parent.getWorldQuaternion(mesh.quaternion).invert()
    const e=parent.matrixWorld.elements
    mesh.position.y=water.level-e[13]+.024
    mesh.visible=true
    const noon=smooth(5.45,7.35,Math.min(calendar.hour,24-calendar.hour))
    mesh.material.color.setScalar(.18+.82*noon)
    mesh.material.opacity=wake.draw(water,e[12],e[14],Math.atan2(e[2],e[0]),Math.min(.06,delta))
  })
  return <mesh ref={ref} geometry={wake.geo} name="Vệt sóng" frustumCulled={false}>
    <meshBasicMaterial vertexColors transparent depthWrite={false} side={DoubleSide} forceSinglePass/>
  </mesh>
}
