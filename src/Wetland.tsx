import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Fog,
  Group, IcosahedronGeometry, Mesh, MeshLambertMaterial, OctahedronGeometry, SRGBColorSpace, Vector3,
} from 'three'
import { bridgeX, channelX, heightAt, randomSequence, tram, tramDistance } from './terrain'
import { floodLevel } from './calendar'
import { useGame } from './game'
import { weather } from './weather'

type P = [number, number, number]
type Random = () => number
const turn = Math.PI * 2
const { x: cx, z: cz } = tram
const width = (tram.rx + 8) * 2, length = (tram.rz + 8) * 2
const full = new IcosahedronGeometry(1).getAttribute('position')
const reduced = new OctahedronGeometry(1).getAttribute('position')
const shift = ([x,y,z]: P, dx: number, dy: number, dz: number): P => [x+dx,y+dy,z+dz]
const radial = (p: P, a: number, r: number, y: number) => shift(p, Math.sin(a)*r, y, Math.cos(a)*r)
const choose = (rand: Random, colors: number[]) => colors[Math.floor(rand()*colors.length)]

// Ba dải chỉ số nối tiếp nhau: hình khối chính, chi tiết vừa và chi tiết gần.
// Mỗi ô chỉ cần một bộ đỉnh và một lần vẽ, kể cả lúc đổi mức chi tiết.
type Tier = 0 | 1 | 2
class Patch {
  vertices: number[] = []
  colors: number[] = []
  color = new Color()
  indices: number[][] = [[],[],[]]

  face(tint: number, a: P, b: P, c: P, d?: P, tier: Tier = 0) {
    const color = this.color.setHex(tint)
    const i = this.vertices.length / 3
    this.vertices.push(...a, ...b, ...c)
    this.indices[tier].push(i,i+1,i+2)
    const r = Math.round(255*color.r), g = Math.round(255*color.g), blue = Math.round(255*color.b)
    this.colors.push(r,g,blue,r,g,blue,r,g,blue)
    if (d) {
      this.vertices.push(...d)
      this.colors.push(r,g,blue)
      this.indices[tier].push(i,i+2,i+3)
    }
  }

  pole(tint: number, a: P, b: P, ra: number, rb = ra, n = 4, tier: Tier = 0) {
    const dir = new Vector3(...b).sub(new Vector3(...a)).normalize()
    const u = new Vector3(0,0,1)
    if (Math.abs(dir.z) > 0.9) u.set(1,0,0)
    u.cross(dir).normalize()
    const v = dir.cross(u)
    let start = shift(a, u.x*ra, u.y*ra, u.z*ra)
    let end = shift(b, u.x*rb, u.y*rb, u.z*rb)
    for (let i = 1; i <= n; i++) {
      const f = i * turn / n, c = Math.cos(f), s = Math.sin(f)
      const x = u.x*c + v.x*s, y = u.y*c + v.y*s, z = u.z*c + v.z*s
      const p = shift(a, x*ra, y*ra, z*ra), q = shift(b, x*rb, y*rb, z*rb)
      this.face(tint,start,p,q,end,tier)
      start = p
      end = q
    }
  }

  clump(tint: number, [x,y,z]: P, rx: number, ry: number, rz: number, tier: Tier = 0, small = false) {
    const shape = small || rx < .14 ? reduced : full
    const point = (i: number): P => [x+rx*shape.getX(i),y+ry*shape.getY(i),z+rz*shape.getZ(i)]
    for (let i = 0; i < shape.count; i += 3) this.face(tint,point(i),point(i+1),point(i+2),undefined,tier)
  }

  geometry() {
    const g = new BufferGeometry()
    const [base, mid, near] = this.indices
    g.setIndex(base.concat(mid,near))
    g.userData.ends = [base.length, base.length+mid.length, g.index!.count]
    g.setAttribute('position', new Float32BufferAttribute(this.vertices,3))
    g.setAttribute('color', new BufferAttribute(new Uint8Array(this.colors),3,true))
    g.computeVertexNormals()
    // Mỗi thành phần của màu và pháp tuyến chỉ chiếm một byte.
    const raw = g.getAttribute('normal').array
    const normals = new Int8Array(raw.length)
    for (let i=0;i<raw.length;i++) normals[i] = Math.round(127*raw[i])
    g.setAttribute('normal',new BufferAttribute(normals,3,true))
    g.computeBoundingSphere()
    return g
  }
}

// Tạo thảm bèo và các khoảng nước hở ở đúng tọa độ của luồng xuồng.
function waterTexture() {
  const rnd = randomSequence(286)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 768
  const ctx = canvas.getContext('2d')!
  ctx.scale(canvas.width / width, canvas.height / length)
  ctx.translate(width/2-cx, length/2-cz)
  function oval(color: string, x: number, z: number, rx: number, rz: number) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x,z,rx,rz,0,0,turn)
    ctx.fill()
  }
  ctx.fillStyle = '#426e4a'
  ctx.fillRect(cx-width/2,cz-length/2,width,length)
  const moss = ['#8aa934','#5a8c3b','#a2bd3b','#47763d','#bdcd4a','#327447']
  for (let i = 0; i < 1800; i++) {
    const x = cx+(rnd()-0.5)*width, z = cz+(rnd()-0.5)*length
    const radius = 0.55+3.8*rnd(), color = moss[Math.floor(rnd()*moss.length)]
    for (let k = 0; k < 6; k++) {
      oval(color,x+radius*(rnd()-0.5),z+radius*(rnd()-0.5),radius*rnd(),radius*0.57)
    }
  }
  for (const [tint,r] of [['#326d54',4.5],['#1e766e',3.8],['#23857b',3.4],['#45a798',1.6]] as const) {
    ctx.beginPath()
    for (const side of [1,-1]) {
      for (let j = 0; j <= length*4; j++) {
        const z = cz + (j/4-length/2)*side
        const ripple = 0.42*Math.sin(z*0.65)+0.22*Math.cos(z*0.93)
        ctx.lineTo(channelX(z) + side*(r+0.35*rnd())+ripple,z)
      }
    }
    ctx.fillStyle = tint
    ctx.fill()
  }
  for (let i = 0; i < 7500; i++) {
    const z = cz+(rnd()-0.5)*length, dist = (rnd()-0.5)*46
    const x = channelX(z)+dist
    if (Math.abs(dist) < 3.5) {
      if (rnd() < 0.33) oval('#95e6c6',x,z,0.05+rnd()*0.6,0.033)
      continue
    }
    oval(rnd()<0.5 ? '#d3ed5888' : '#34693477',x,z,0.07+0.23*rnd(),0.05+0.12*rnd())
  }
  for (let i=0;i<730;i++) {
    const z = cz+(rnd()-0.5)*111
    const x = channelX(z)+(rnd()<0.5 ? 1 : -1)*(2.45+rnd()*9)
    const tint = rnd() < 0.64 ? '#c5df46a6' : '#4c913ca6'
    for (let k=0;k<5;k++) oval(tint,x+rnd()-0.5,z+rnd()-0.5,0.08+0.26*rnd(),0.16)
  }
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function paperbark(g: Patch, x: number, z: number, rand: Random, close: boolean) {
  const h = 8.5+rand()*5.8, r = 0.15+rand()*0.14
  const lean = rand()*2.2-1.1
  const foot: P = [x,-0.35,z]
  const fork: P = [x+lean,h*0.52,z+rand()-0.5]
  const bark = choose(rand,[0xe7d7ad,0xffedc5,0xd7c79e,0xf1e6c8])
  const leaves = [0x28704c,0x236547,0x4d9148,0x699e3d,0x468440,0x8aae3e]
  g.pole(close ? bark : 0xbda97d,foot,fork,r,r*0.65,close ? 5 : 3)
  if (close) {
    // Lớp vỏ sáng tách thành mảng, gốc sẫm màu ở mực nước.
    g.pole(0x655539,foot,shift(foot,lean*0.17,1,0),r*1.65,r*1.12,5,1)
    for (let i = 0; i < 14; i++) {
      const f = 0.13+rand()*0.73, a = rand()*turn, radius = r*(1.035-0.35*f)
      const p: P = [x+lean*f,foot[1]+(fork[1]-foot[1])*f,z+f*(fork[2]-z)]
      const at = radial(p,a,radius,0)
      const edge = radial(p,a+0.49,radius,0.2)
      g.face(i%3 ? 0xc2a47b : 0xfff4ce,at,edge,shift(at,0.06,0.22+rand()*0.73,0.05),undefined,2)
    }
  }
  for (let i = 0; i < (close ? 4 : 2); i++) {
    const a = i*2.4+lean*2, reach = 1.1 + rand()*2.5
    const branch = radial(fork,a,reach,(0.32 + 0.13*rand())*h)
    const color = choose(rand,leaves)
    const tier = i < (close ? 2 : 1) ? 0 : 1
    g.pole(bark,fork,branch,r*0.63,r*0.15,3,tier)
    const s = 1.9 + rand()*1.8
    g.clump(color,branch,s,s*0.65,s*1.23,tier,!close || i>1)
    if (close) {
      const twig = radial(branch,a+1.4,1.7,0.25-rand()*1.55)
      g.clump(choose(rand,leaves),twig,s*0.66,s*0.51,s*0.55,2,true)
    }
  }
}

// Những tán thấp hai bên luồng nước. Cành vươn qua cầu luôn nằm trên đầu người chơi.
function archingTree(g: Patch, x: number, z: number, dir: number, rand: Random) {
  const h = 6.05+1.1*rand()
  const bend = rand()*0.8
  const elbow: P = [x+dir*bend*0.42,2.67+1.48*rand(),z+0.23]
  const fork: P = [x+dir*bend,h,z-0.19]
  g.pole(0x795835,[x,-0.28,z],[x,0.74,z],0.47,0.28,6)
  g.pole(0xe3c492,[x,0.69,z],elbow,0.28,0.22,7)
  g.pole(0xf7dfb0,elbow,fork,0.22,0.18,6)
  for (let i=0;i<7;i++) {
    const a = turn*i/7
    g.pole(0x845e38,radial([x,0,z],a,0.98,-0.05),[x,0.52,z],0.052,0.19,3,2)
  }
  for (let i=0;i<4;i++) {
    const a = i*2.4+dir
    const bough = radial(fork,a,1.9,1.65+rand())
    const tier = i%2 ? 1 : 0
    g.pole(0xf0d8a7,fork,bough,0.146,0.051,4,tier)
    g.clump(i%2 ? 0x306f3c : 0x438540,bough,2.6,1.85,2.3,tier)
  }
  const start = dir < 0 ? fork : elbow
  const tip = shift(start,dir*(dir<0 ? 3.3 : 2.9),0.65,-0.46)
  g.pole(0xbd955a,start,tip,0.16,0.059,6)
  for (let i=0;i<8;i++) {
    const f = i/7
    const end = shift(tip,dir*(f*2.9-2.2),rand()*1.1,(i%2 ? 1 : -1)*(1.6*rand()+0.45))
    const tint = choose(rand,[0x3a8442,0x8eb53f,0x4a942d,0x387835,0x679f2d])
    const tier = i%3 ? 1 : 0
    g.pole(0x956c43,tip,end,0.06,0.025,3,tier)
    g.clump(tint,end,1.13,0.78,1.05,tier,i%3!==0)
    for (let j=0;j<7;j++) {
      const a = j*turn/7
      const stem = radial(end,a,0.7,-0.28)
      const dl = dir>0 ? 0.75 : 0.49
      g.face(tint,stem,radial(stem,a+0.3,0.48,-0.23),radial(stem,a,0.68,-dl-rand()*0.4),radial(stem,a-0.3,0.48,-0.23),j%3 ? 2 : 1)
    }
  }
}

function rushes(g: Patch, x: number, z: number, rand: Random) {
  const colors = [0x337347,0x4f8c32,0x539a32,0x8fba2d,0xabc534,0x2d7040]
  for (let k=0;k<3;k++) {
    const q = radial([x,0,z],2.4*k,rand()*0.68,0)
    for (let j=0;j<13;j++) {
      const a = 2.4*j, r = 0.2+rand()*0.45
      const end = radial(q,a,r,1.26-r+rand()*0.14)
      const edge = radial(q,a,0.16,0)
      const tint = choose(rand,colors)
      g.face(tint,q,radial(edge,a+1,0.083,0.17),end,radial(edge,a-1,0.083,0.17),j%2 ? 2 : 1)
    }
    if (k===0) {
      const stem = radial(q,rand()*turn,0.2,1.03)
      g.pole(0x5c9939,q,stem,0.017,0.017,3,1)
      g.pole(0x915927,stem,shift(stem,0,0.25,0),0.044,0.044,3,1)
    }
  }
}

function lotus(g: Patch, x: number, z: number, rand: Random) {
  for (let j = 0; j < 7; j++) {
    const c = radial([x,0.025+rand()*0.04,z],j*2.4,rand()*1.1,0)
    const r = 0.16 + rand()*0.26
    const tint = choose(rand,[0x348953,0x1b7754,0x63ac55,0x448c4c])
    const leaf = (i: number) => radial(c,j+i*0.76,r,0.04+0.07*Math.sin(i*0.76))
    for (let i = 0; i < 8; i++) g.face(tint,c,leaf(i),leaf(i+1),undefined,j<3 ? 1 : 2)
  }
  const tip: P = [x,0.31+rand()*0.43,z]
  g.pole(0x71a846,[x,0,z],tip,0.018)
  for (let k = 0; k < 12; k++) {
    const a = k * 2.4, r = k < 7 ? 0.25 : 0.15
    const b = radial(tip,a-0.64,r*0.59,0.08), c = radial(tip,a+0.64,r*0.59,0.08)
    const p = radial(tip,a,r,k<7 ? 0.16 : 0.24)
    g.face(k%2 ? 0xec3872 : 0xff7e9f,tip,b,c,undefined,k<7 ? 0 : 2)
    g.face(k%2 ? 0xff97b5 : 0xffcee2,b,p,c,undefined,k<7 ? 0 : 2)
  }
  g.clump(0xffce39,shift(tip,0,0.13,0),0.065,0.044,0.065)
}

function egret(g: Patch, x: number, z: number, side: number) {
  const p = (dx: number,y: number,dz = 0): P => [x+dx*side,y,z+dz]
  for (const sign of [-1,1]) {
    g.pole(0x563c28,p(0,0.49,sign*0.055),p(-0.043,0.24,sign*0.057),0.018)
    g.pole(0x654229,p(-0.043,0.24,sign*0.057),p(sign*0.1,0,0.06*sign),0.014)
  }
  g.clump(0xffffff,p(0,0.51),0.31,0.135,0.15)
  g.clump(0xf6f8ee,p(-0.1,0.51),0.27,0.109,0.18)
  g.pole(0xfdfbf4,p(0.14,0.52),p(0.24,0.67),0.11,0.047,6)
  g.pole(0xfdfbf4,p(0.24,0.67),p(0.12,0.87),0.055,0.046,6)
  g.pole(0xffffff,p(0.12,0.87),p(0.22,0.98),0.046,0.06,6)
  g.clump(0xffffff,p(0.26,0.98),0.115,0.073,0.072)
  g.pole(0xffaa23,p(0.34,0.98),p(0.61,0.952),0.036,0.002)
  for (const sign of [-1,1]) g.clump(0x152c25,p(0.29,0.99,sign*0.067),0.016,0.016,0.009)
}

// Nội suy theo đúng các đoạn va chạm dài 2 m trên cầu.
function deckX(z: number) {
  const a = Math.floor(z/2)*2
  return bridgeX(a)+(bridgeX(a+2)-bridgeX(a))*(z-a)/2
}

function boardwalk(g: Patch, a: number, b: number, rnd: Random) {
  const deck = (z: number, side: number, y: number): P => [deckX(z)+side,y,z]
  for (let z = a; z < b; z += 2) {
    const plank = choose(rnd,[0x98522c,0x864429,0xa05e39])
    g.face(0x633119,deck(z,-1.5,1.31),deck(z+2,-1.5,1.31),deck(z+2,1.5,1.31),deck(z,1.5,1.31))
    for (let i = 0; i < 8; i++) {
      const lo = z+i*0.25, hi = lo+0.239
      const w = 1.5+rnd()*0.03
      const color = choose(rnd,[0xc98548,0xb36c3d,0xdf9d58,0xcf884a,0xbf753e])
      g.face(color,deck(lo,-w,1.4),deck(hi,-w,1.4),deck(hi,w,1.4),deck(lo,w,1.4))
      g.face(plank,deck(lo,-w,1.4),deck(lo,w,1.4),deck(lo,w,1.31),deck(lo,-w,1.31),1)
      const u = rnd()*2-1
      g.face(plank,deck(lo+0.06,u-0.44,1.402),deck(lo+0.085,u-0.22,1.402),deck(lo+0.09,u+0.41,1.402),undefined,2)
    }
    for (const side of [-1,1]) {
      const dx = 1.49*side
      g.face(plank,deck(z,dx,1.4),deck(z,dx,1.22),deck(z+2,dx,1.22),deck(z+2,dx,1.4))
      g.pole(0x774223,deck(z,dx,-0.25),deck(z,dx,2.28),0.146,0.105,5)
      g.clump(0xf2bf78,deck(z,dx,2.28),0.12,0.028,0.12,1)
      for (const y of [2.04,2.16]) g.pole(0xe7ba78,deck(z,dx,y),deck(z,dx,y+0.044),0.123,0.123,5,2)
      if (side > 0 || Math.abs(z+4) > 4 && Math.floor(z/6)%3 !== 0) {
        g.pole(0xc08746,deck(z,dx,2.12),deck(z+2,dx,2.12),0.069,0.069,6)
      }
    }
  }
}

function sampan(g: Patch) {
  const z = cz-6
  const x = channelX(z)+1.15
  const tilt = (channelX(z+2)-channelX(z-2))*0.25
  const at = (u: number,h: number,t: number): P => [x+u+tilt*t,h,z+t]
  const rim = (i: number, side: number, band: number) => {
    const f = i/6 - 1
    return at((0.81-0.77*f**2)*side*(0.46+band*0.18), -0.12+band*0.18+0.32*f**4,f*3.1)
  }
  for (let i = 0; i < 12; i++) {
    for (const side of [-1,1]) {
      for (let j = 0; j < 3; j++) {
        const color = [0x542b1e,0x9d522e,0xc6763e][j]
        g.face(color,rim(i,side,j),rim(i+1,side,j),rim(i+1,side,j+1),rim(i,side,j+1))
      }
      g.pole(0x6c3324,rim(i,side,3),rim(i+1,side,3),0.047)
    }
    g.face(0x72402a,rim(i,-1,1),rim(i,1,1),rim(i+1,1,1),rim(i+1,-1,1))
  }
  for (const end of [0,12]) {
    g.face(0xb77436,rim(end,-1,1),rim(end,1,1),rim(end,1,3),rim(end,-1,3))
    const seat = end===0 ? 1 : 11
    g.face(0xd99853,rim(end,-1,3),rim(end,1,3),rim(seat,1,3),rim(seat,-1,3))
  }
  for (const t of [-1.86,-0.86,0.86,1.86]) {
    const s = 0.79-0.074*t*t
    g.face(0xd59351,at(-s,0.4,t-0.13),at(-s,0.4,t+0.13),at(s,0.4,t+0.13),at(s,0.4,t-0.13))
  }
  g.pole(0xf7ce74,at(0.13,0.44,1.86),at(-0.49,0.48,-1.1),0.031)
  g.face(0xf7bf5d,at(-0.45,0.47,-0.89),at(-0.74,0.48,-1.56),at(-0.51,0.48,-1.63))
  g.pole(0xfac778,rim(10,1,3),[deckX(z+2)-1.49,0.67,z+2],0.022)
}

function forestSign() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 250
  const ctx = canvas.getContext('2d')!
  const wood = ctx.createLinearGradient(0,0,0,250)
  wood.addColorStop(0,'#b3793b')
  wood.addColorStop(0.16,'#734020')
  wood.addColorStop(0.6,'#592815')
  wood.addColorStop(1,'#874623')
  ctx.fillStyle = wood
  ctx.fillRect(0,0,768,250)
  const rand = randomSequence(147)
  for (let i=0;i<140;i++) {
    const x = rand()*995-320, y=rand()*250
    ctx.strokeStyle = i%2 ? '#ffcf852e' : '#29090047'
    ctx.lineWidth = 0.6+rand()*2.2
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.bezierCurveTo(x+45,y+6,x+174,y-8,x+230+rand()*160,y)
    ctx.stroke()
  }
  ctx.strokeStyle = '#e1ac59'
  ctx.strokeRect(14,14,740,222)
  ctx.shadowColor = '#240e05'
  ctx.shadowOffsetY = 4
  ctx.font = 'bold 46px Arial, sans-serif'
  ctx.fillStyle = '#ffcc6c'
  ctx.textAlign = 'center'
  ctx.fillText('RỪNG TRÀM',384,79)
  ctx.font = 'bold 140px Georgia, serif'
  ctx.fillStyle = '#fff2c9'
  ctx.fillText('Trà Sư',384,199)
  for (const x of [80,688]) {
    ctx.fillStyle = '#efbf64'
    ctx.beginPath()
    ctx.moveTo(x,101)
    ctx.lineTo(x+14,125)
    ctx.lineTo(x,149)
    ctx.lineTo(x-14,125)
    ctx.fill()
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function marsh() {
  const rand = randomSequence(9407)
  // Chia hai bờ theo chiều dọc để bộ lọc vùng nhìn bỏ được rừng sau lưng.
  const shores = Array.from({length: 4},() => new Patch())
  const details = Array.from({length: 8},() => new Patch())
  const tile = (z: number) => details[Math.min(7,Math.max(0, Math.floor((z+76)/18)))]
  // Tách hoa, lá sen và cò ven luồng khỏi thân tràm, chân cầu và lau sậy bám đất.
  const floating = Array.from({length: 4},() => new Patch())
  const raft = (z: number) => floating[Math.floor((z+76)/36)]
  for (let i = 0; i < 435; i++) {
    const z = cz+(rand()-0.5)*2*tram.rz
    const x = cx+(rand()-0.5)*2*tram.rx
    const d = x-channelX(z)
    if (tramDistance(x,z)>0.945 || heightAt(x,z)>0.05 || (d > -6 && d < 10)) continue
    const close = Math.abs(d)<16
    const shore = (d < 0 ? 0 : 2) + (z < cz ? 0 : 1)
    paperbark(close ? tile(z) : shores[shore],x,z,rand,close)
  }
  for (let z=-76; z<68; z+=18) boardwalk(tile(z),z,z+18,rand)
  for (let i=0;i<15;i++) {
    const z = cz-52+i*7.4+(rand()-0.5)*3.2
    const east = z+3+(rand()-0.5)*2.2
    archingTree(tile(z),channelX(z)-5.59-rand()*1.95,z,1,rand)
    archingTree(tile(east),channelX(east)+8.68+rand()*0.85,east,-1,rand)
  }
  for (let i=0;i<129;i++) {
    const z = cz+(rand()-0.5)*105
    const d = i%2 ? -4.55-rand()*4 : 7.08+rand()*3
    rushes(tile(z),channelX(z)+d,z,rand)
  }
  for (let i = 0; i < 86; i++) {
    const z = cz+100*(rand()-0.5)
    const x = channelX(z)+(i%2 ? 1 : -1)*(2.83+rand()*(i%2 ? 0.6 : 2.6))
    if (Math.abs(z-cz+6) > 3.2 || x<channelX(z)) lotus(raft(z),x,z,rand)
    if (i%4===0) lotus(raft(z),channelX(z)+7.07,z,rand)
  }
  for (const z of [-42,-11,-6,16,31,34]) {
    const side = z%2 || z===-6 ? 1 : -1
    egret(raft(z),channelX(z)-side*3.13,z,side)
  }
  const boat = new Patch()
  sampan(boat)
  const core = tile(-6)
  const foot: P = [deckX(-6)+2.6,0,-6]
  core.pole(0x81401f,foot,shift(foot,0,3.71,0),0.17,0.139,8)
  core.clump(0xca8b48,shift(foot,0,3.71,0),0.146,0.055,0.146)
  for (const y of [2.4,2.46,2.52,3.49,3.55,3.61]) {
    core.pole(0xe6b868,shift(foot,0,y,0),shift(foot,0,y+0.05,0),0.165,0.165,8)
  }
  const glints = new Patch()
  for (let i = 0; i < 220; i++) {
    const z = cz+(rand()-0.5)*102
    const p: P = [channelX(z)+(rand()-0.5)*5,0.023,z]
    const r = 0.09+rand()*0.55
    glints.face(0xc8f6df,shift(p,-r,0,0),shift(p,0,0,-0.045),shift(p,r,0,0),shift(p,0,0,0.045))
  }
  const banks = shores.map(g=>g.geometry()), accents = details.map(g=>g.geometry())
  const rafts = floating.map(g=>g.geometry()), moored = boat.geometry(), sparkle = glints.geometry()
  const map = waterTexture(), sign = forestSign()
  const paint = new MeshLambertMaterial({ vertexColors:true, side:DoubleSide,
    polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-1 })
  return { banks, accents, rafts, moored, sparkle, map, sign, paint, dispose() {
    for (const asset of [...banks,...accents,...rafts,moored,sparkle,map,sign,paint]) asset.dispose()
  } }
}

const detailRanges = {
  low: { near:0, mid:32, floating:36 },
  medium: { near:18, mid:40, floating:52 },
  high: { near:40, mid:68, floating:78 },
}

function rangeLimit(fog: unknown) {
  return fog instanceof Fog ? Math.min(192, fog.far + 76) : 192
}

function WaterAndTrees() {
  const quality = useGame(s => s.quality)
  const flood = useGame(s => s.season === 'flood')
  const sailing = useGame(s => s.mode === 'boat' && s.waterway === 'trasu')
  const level = flood ? floodLevel : 0
  const data = useMemo(marsh,[])
  const { banks,accents,rafts,moored,sparkle,map,sign,paint } = data
  const group = useRef<Group>(null!)
  const ripples = useRef<Mesh<BufferGeometry,MeshLambertMaterial>>(null!)
  useEffect(() => () => data.dispose(),[data])
  useFrame(({camera,scene}) => {
    const d = (camera.position.x-cx)**2 + (camera.position.z-cz)**2
    group.current.visible = d < rangeLimit(scene.fog)**2
    if (!group.current.visible) return
    ripples.current.position.x = 0.32*Math.sin(weather.elapsed*0.76)
    ripples.current.material.opacity = .55 - .36*weather.rain
    ripples.current.visible = d < 90**2
    const { near,mid,floating } = detailRanges[quality]
    const far = scene.fog instanceof Fog ? scene.fog.far : 203
    for (const mesh of group.current.children) {
      if (!(mesh instanceof Mesh) || !mesh.userData.tile) continue
      const { center, radius } = mesh.geometry.boundingSphere
      const distance = camera.position.distanceToSquared(center)
      const limit = mesh.userData.tile === 'raft' ? floating : far+radius
      mesh.visible = distance < limit**2
      if (!mesh.visible) continue
      const shore = mesh.userData.tile === 'shore'
      const tier = distance < near**2 ? 2 : distance < (shore ? mid+16 : mid)**2 ? 1 : 0
      mesh.geometry.setDrawRange(0, mesh.geometry.userData.ends[tier])
      mesh.castShadow = quality !== 'low' && !shore && distance < 44**2
    }
  })
  return <group ref={group}>
    <mesh position={[cx,level,cz]} rotation-x={-Math.PI/2} receiveShadow>
      <planeGeometry args={[width,length]} />
      <meshLambertMaterial map={map} color={flood ? '#d1f3ff' : '#fff'} />
    </mesh>
    <group position={[deckX(-6)+2.6,3,-6]} rotation-y={-0.34}>
      <mesh position-z={0.16} castShadow>
        <boxGeometry args={[2.28,0.78,0.16]} />
        <meshLambertMaterial color="#864528" />
      </mesh>
      <mesh position-z={0.243}>
        <planeGeometry args={[2.26,0.75]} />
        <meshLambertMaterial map={sign} />
      </mesh>
    </group>
    {banks.map(g => <mesh key={g.uuid} geometry={g} material={paint} userData={{tile:'shore'}} />)}
    {accents.map(g => <mesh key={g.uuid} geometry={g} material={paint} userData={{tile:'canal'}} receiveShadow />)}
    {rafts.map(g => <mesh key={g.uuid} geometry={g} material={paint} position-y={level} userData={{tile:'raft'}} receiveShadow />)}
    <mesh geometry={moored} material={paint} position-y={level} visible={!sailing} castShadow receiveShadow />
    <mesh geometry={sparkle} ref={ripples} position-y={level} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} transparent opacity={0.55} depthWrite={false} />
    </mesh>
  </group>
}

export function Wetland() {
  const [loaded,setLoaded] = useState(false)
  useFrame(({camera,scene}) => {
    if (!loaded && (camera.position.x-cx)**2+(camera.position.z-cz)**2<rangeLimit(scene.fog)**2) setLoaded(true)
  })
  return loaded ? <WaterAndTrees /> : null
}
