import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Fog, Float32BufferAttribute, Group, IcosahedronGeometry,
  Mesh, type MeshLambertMaterial,
} from 'three'
import { floodLevel } from './calendar'
import { weather } from './weather'
import { useGame } from './game'
import { heightAt, quarryDistance, randomSequence, smooth, taPa } from './terrain'
import { trailDistance } from './trails'

type Point = [number, number, number]
type Boulder = { x: number; z: number; r: number; h: number }
const tau = Math.PI * 2
const { x: cx, z: cz, rx, rz } = taPa

// Tìm bờ theo cùng đường đồng mức mà địa hình đã dùng để khoét lòng hồ.
function shore(angle: number, level: number) {
  const dx = Math.cos(angle)*rx, dz = Math.sin(angle)*rz
  let a = .54, b = 1.62
  for (let i = 0; i < 10; i++) {
    const t = (a+b)*.5
    if (quarryDistance(cx+dx*t, cz+dz*t) < level) a=t
    else b=t
  }
  return { x: cx+dx*b, z: cz+dz*b }
}

function layout() {
  const rocks: Boulder[] = []
  const rnd = randomSequence(378)
  const place = (x:number, z:number, r:number, h:number) => {
    if (x-r < -157 || x+r > -63 || z-r < 96 || z+r > 175 || trailDistance(x,z) < 3.5+r) return
    if (heightAt(x,z) > .1) rocks.push({x,z,r,h})
  }
  for (let i=0;i<31;i++) {
    const angle = 1.13 + (i+rnd()*.38)*.128
    const r = 2.22+1.78*rnd()
    const { x,z } = shore(angle,1.055+rnd()*.11)
    const ridge = smooth(-81,-107,x)
    const h = r*(.53+.6*rnd()) + ridge*(1.6+4*rnd())
    place(x,z,r,h)
    if (i%2) {
      const p = shore(angle+.07,1.31)
      place(p.x,p.z,r*.89,r*(.45+1.09*rnd()))
    }
  }
  for (const [x,z,r,h] of [[-66,134,1.36,1.06],[-67,133,1.14,.72],[-65,148,1.44,1.28],
    [-69,151,1.72,1.9],[-80,158,2.13,1.5],[-79,124,2.7,2.6],[-75,126,1.78,1.05]]) place(x,z,r,h)
  return rocks
}

export const quarryObstacles = layout()

class Batch {
  positions: number[] = []
  colors: number[] = []
  tint = new Color()
  face(color: number, a: Point, b: Point, c: Point, d?: Point) {
    const {r,g,b:blue} = this.tint.setHex(color)
    this.positions.push(...a,...b,...c)
    this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    if (d) {
      this.positions.push(...a,...c,...d)
      this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    }
  }
  build() {
    const g = new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(this.positions,3))
    g.setAttribute('color',new Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

// Tô màu đỉnh theo độ sâu và bóng vách núi trên mặt hồ.
function surface() {
  const rnd = randomSequence(819)
  const points: number[] = [], colors: number[] = [], faces: number[] = []
  const deep = new Color('#168e90'), jade = new Color('#1ab6a1')
  const shallows = new Color('#74e0ba'), shade = new Color('#175f61')
  const stride = 41
  for (let j=0;j<=30;j++) {
    for (let i=0;i<stride;i++) {
      const x = cx + (i-20)*1.95 + (i===0 || i===40 ? 0 : (rnd()-.5)*1.3)
      const z = cz + (j-15)*2 + (rnd()-.5)*1.1
      const q = quarryDistance(x,z)
      const reflection = smooth(-73,-95,x) * smooth(.58,.93,q+.043*Math.cos(z*3.3)+rnd()*.074)
      const color = deep.clone().lerp(jade,.38+.25*Math.sin(z*.38+x*.17)+.28*rnd())
        .lerp(shallows,smooth(.69,1,q)).lerp(shade,reflection*.79)
      points.push(x,0,z)
      colors.push(color.r,color.g,color.b)
      if (!i || !j) continue
      const k=j*stride+i
      if (rnd()<.5) faces.push(k-stride-1,k-1,k,k-stride-1,k,k-stride)
      else faces.push(k-1,k,k-stride,k-1,k-stride,k-stride-1)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(points,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setIndex(faces)
  g.computeVertexNormals()
  return g
}

function scenery() {
  const rnd = randomSequence(354)
  const choose = (list: number[]) => list[Math.floor(rnd()*list.length)]
  const stone = new Batch(), plants = new Batch(), glints = new Batch()
  const shape = new IcosahedronGeometry(1,0).getAttribute('position')
  const lump = (x:number,y:number,z:number,r:number,h:number,c:number) => {
    const at = (i:number): Point => [x+r*shape.getX(i),y+h*shape.getY(i),z+.84*r*shape.getZ(i)]
    for (let i=0;i<shape.count;i+=3) stone.face(c,at(i),at(i+1),at(i+2))
  }
  const palette = [0x958d80,0xb2a486,0xb9aca2,0x817a76,0x8f8980]
  const bushes = [0x477440,0x699937,0x397246,0x87a846]
  for (const {x,z,r,h} of quarryObstacles) {
    const y = heightAt(x,z)
    const width = Array.from({length:7},()=>.82+rnd()*.34)
    const ring = (scale:number,lift:number,tilt:number) => width.map((v,k): Point => {
      const a=tau*k/width.length+x*.5
      return [x+Math.cos(a)*r*scale*v, y+lift+tilt*(rnd()-.5), z+Math.sin(a)*r*scale*v]
    })
    // Các vết gãy lệch cao độ tạo những lớp đá dọc theo bờ.
    const layers = [ring(1.27,-y-1,0),ring(1.15,-y*.52,r*.53),ring(1.09,-y*.46,r*.54),
      ring(1.04,h*.18,r*.28),ring(1,h*.36,r*.22),
      ring(.98,h*.395,r*.14),ring(.94,h*.82,r*.24),ring(.74,h,r*.17)]
    const hue = choose(palette)
    for (let k=0;k<width.length;k++) {
      const n=(k+1)%width.length
      const base = rnd()>.29 ? hue : choose(palette)
      const tints=[0x67645e,0xa8937a,hue,base,0xcfb698,base,0xc8b99d]
      for (let j=0;j<layers.length-1;j++) {
        const a=layers[j], b=layers[j+1]
        stone.face(tints[j],a[k],a[n],b[n],b[k])
      }
      stone.face(0xc7b898,layers[7][k],layers[7][n],[x,y+h+r*.09,z])
    }
    if (r>1.7 && rnd()>.24) {
      for (let i=0;i<4;i++) {
        const s=(.19+rnd()*.48)*r
        lump(x+(rnd()-.5)*r,y+h+s*.26,z+(rnd()-.5)*r,s,s*.65,choose(bushes))
      }
    }
    if (h>3.4) {
      const a = Math.atan2(cz-z,cx-x)
      const vegetation = rnd()>.46
      for (let i=0;i<6;i++) {
        const b = a + (rnd()-.5)*1.3
        const s = r*(.16+rnd()*.24)
        const u = x + r*1.03*Math.cos(b), v = z + r*1.03*Math.sin(b)
        lump(u,y+h*.17,v,s*1.21,s*.72,vegetation ? choose(bushes) : choose(palette))
      }
    }
  }
  for (let i=0;i<148;i++) {
    const {x,z} = shore(rnd()*tau,.974+rnd()*.16)
    const y = heightAt(x,z)
    if (y < -.32 || x > -64 || trailDistance(x,z)<4 || y>1.7) continue
    const s=.16+rnd()*.47
    lump(x,y,z,s,s*.8,choose(palette))
  }
  for (let i=0;i<76;i++) {
    const {x,z} = shore((i<42 ? rnd()-.5 : rnd()*tau), .98+rnd()*.1)
    if (trailDistance(x,z)<4 || x > -64 || x < -98 || Math.abs(z-141)<3.7) continue
    for (let k=0;k<24;k++) {
      const u=x+(rnd()-.5)*1.65, v=z+(rnd()-.5)*1.65
      const y=heightAt(u,v)-.15
      if (y<-.55) continue
      const h=.5+rnd()*1.03, a=rnd()*tau
      const dx=Math.cos(a), dz=Math.sin(a)
      const left: Point=[u-.065*dz,y,v+.065*dx], right: Point=[u+.065*dz,y,v-.065*dx]
      plants.face(choose([0x96ae32,0x499043,0x9bb836,0x619b42]),left,right,[u+dx*h*.41,y+h,v+dz*h*.41])
      if (k%5===0) {
        plants.face(0x82a340,left,right,[u,y+h+.17,v])
        plants.face(0xc8933e,[u,y+h-.08,v],[u-.05,y+h+.08,v+.063],[u,y+h+.31,v],[u+.05,y+h+.08,v-.063])
      }
    }
  }
  for (let i=0;i<625;i++) {
    const x=cx+(rnd()-.5)*rx*2, z=cz+(rnd()-.5)*rz*2
    if (quarryDistance(x,z)>.95) continue
    const w=.027+rnd()*.092, d=.19+.96*rnd(), h=.016+rnd()*.015
    const tint=choose([0x79dbc7,0x307f80,0xb3fae2,0xd4fff1,0x4bbaba])
    glints.face(tint,[x-w,h,z],[x,h,z+d],[x+w,h,z],[x,h,z-d])
  }
  return { water:surface(), stone:stone.build(), plants:plants.build(), glints:glints.build() }
}

export function Quarry() {
  const {water,stone,plants,glints} = useMemo(scenery,[])
  const flood = useGame(s => s.season === 'flood')
  const level = flood ? floodLevel : 0
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh<BufferGeometry,MeshLambertMaterial>>(null!)
  const reeds = useRef<Mesh>(null!)
  useFrame(({camera,scene})=>{
    const d=(camera.position.x-cx)**2+(camera.position.z-cz)**2
    group.current.visible = d < (scene.fog instanceof Fog ? scene.fog.far+40 : 240)**2
    if (!group.current.visible) return
    reeds.current.visible = d < 96**2
    ripples.current.visible = d < 129**2
    if (!ripples.current.visible) return
    const t = weather.elapsed
    ripples.current.position.x = .36*Math.sin(.79*t)
    ripples.current.position.z = .24*Math.cos(.57*t)
    ripples.current.material.opacity = (.49+.12*Math.sin(t*1.32))*(1-.65*weather.rain)
  })
  return <group ref={group}>
    <mesh geometry={water} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors color={flood ? '#c0eaff' : '#fff'} />
    </mesh>
    <mesh geometry={stone} receiveShadow castShadow><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={plants} ref={reeds}><meshLambertMaterial vertexColors side={DoubleSide} /></mesh>
    <mesh geometry={glints} ref={ripples} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors transparent depthWrite={false} />
    </mesh>
  </group>
}
