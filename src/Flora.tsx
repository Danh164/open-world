import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, Color, DoubleSide, Fog, Group, Float32BufferAttribute, IcosahedronGeometry,
  InstancedMesh, Matrix4, Vector2, Vector3 as V, type MeshLambertMaterial,
} from 'three'
import { goal, heightAt, inField, onDeck, pathX, pathWidth, peaks, post, randomSequence, tower } from './terrain'
import { clearingAt, deck, trailDistance, trails } from './trails'
import type { Quality } from './game'
import { weather } from './weather'
import { inVillage } from './village'

const turn = Math.PI * 2
const radial = (a: number, d = 1, h = 0) => new V(d * Math.cos(a), h, d * Math.sin(a))
const base = (x: number, z: number) => new V(x, heightAt(x, z) - 0.055, z)
const pick = <T,>(list: T[], rnd: () => number) => list[Math.floor(rnd() * list.length)]
const rockColors = [0x917d68, 0x817465, 0xa89879, 0x857d6c, 0x71675e]
const crownColors = [0x518843, 0x467738, 0x80a63f, 0x69973a, 0x337449, 0x609340]
const stone = new IcosahedronGeometry(1, 0).getAttribute('position')
const rounded = new IcosahedronGeometry(1, 1).getAttribute('position')

// Cây và đá dùng chung tọa độ với khối va chạm Rapier.
type Plant = { x: number; z: number; size: number; kind: 'palm' | 'tree' | 'rock' }
const layout: Plant[] = []
function place(x: number, z: number, size: number, kind: Plant['kind']) {
  if (heightAt(x, z) > 0.6) layout.push({ x, z, size, kind })
}
function clearing(x: number, z: number) {
  return clearingAt(x,z) || Math.hypot(x, z + 54) < 7 || Math.hypot(x - tower.x - 3, z - tower.z) < 10
    || Math.hypot(x - post.x, z - post.z) < 1.5 || Math.hypot(x - goal.x, z - goal.z) < 3
}

place(-5.8, 29, 6.65, 'palm')
place(-10.55, 29, 7.55, 'palm')
place(-6.2, 12, 6.15, 'palm')
place(8.3, 33.5, 6.6, 'tree')
place(10.5, 27, 7.2, 'tree')
place(12.6, 19, 5.8, 'tree')
place(-4, 36, 1, 'rock')
place(5.8, 35.8, 1.25, 'rock')
place(7, 30, 0.9, 'rock')
place(-4, 26, 1.08, 'rock')

function populate() {
  const rnd = randomSequence(683)
  for (let i = 0; i < 2000 && layout.length < 145; i++) {
    const z = -143 + rnd() * 237
    const x = i % 3 ? pathX(z) + (rnd() < 0.5 ? -1 : 1) * (4 + rnd() * 18) : rnd() * 226 - 113
    if (clearing(x, z) || Math.abs(x - pathX(z)) < pathWidth(z) + 1.6) continue
    if (trailDistance(x,z) < 3.8) continue
    if (x > -25 && x < 12 && z > 8 && z < 45) continue
    if (layout.some(p => Math.hypot(p.x - x, p.z - z) < 5.6)) continue
    const kind = rnd() < 0.3 ? 'rock' : rnd() < 0.28 ? 'palm' : 'tree'
    place(x, z, kind === 'rock' ? 0.7 + rnd() * 1.2 : 3.4 + rnd() * 3.4, kind)
  }
}
populate()
export const trunks = layout.map(({ x, z, size, kind }) => ({
  x, z, r: size * (kind === 'rock' ? 0.78 : kind === 'palm' ? 0.035 : 0.057),
}))

// Mỗi cụm cây dùng một lưới. Pháp tuyến riêng trên từng mặt giữ nét gấp khúc.
export class Batch {
  positions: number[] = []
  colors: number[] = []

  face(a: V, b: V, c: V, color: Color, light = 1) {
    this.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
    for (let i = 0; i < 3; i++) this.colors.push(color.r * light, color.g * light, color.b * light)
  }

  stem(a: V, b: V, r1: number, r2: number, color: Color, sides = 6) {
    const axis = b.clone().sub(a).normalize()
    const u = axis.clone().cross(Math.abs(axis.z) < 0.92 ? new V(0, 0, 1) : new V(1, 0, 0)).normalize()
    const v = axis.clone().cross(u)
    const rim = (i: number) => u.clone().multiplyScalar(Math.cos(turn * i / sides))
      .addScaledVector(v, Math.sin(turn * i / sides))
    let start = rim(0)
    for (let i = 1; i <= sides; i++) {
      const end = rim(i)
      const p = a.clone().addScaledVector(start, r1), q = a.clone().addScaledVector(end, r1)
      const r = b.clone().addScaledVector(end, r2), s = b.clone().addScaledVector(start, r2)
      this.face(p, q, r, color)
      this.face(p, r, s, color)
      start = end
    }
  }

  clump(p: V, scale: V, color: Color, rnd: () => number, smooth = false) {
    const shape = smooth ? rounded : stone
    const yaw = rnd() * turn, cos = Math.cos(yaw), sin = Math.sin(yaw)
    const point = (i: number) => {
      const x = shape.getX(i), y = shape.getY(i), z = shape.getZ(i)
      return new V((x * cos + z * sin) * scale.x, y * scale.y, (z * cos - x * sin) * scale.z).add(p)
    }
    for (let i = 0; i < shape.count; i += 3) {
      const a = point(i), b = point(i + 1), c = point(i + 2)
      const lift = ((a.y + b.y + c.y) / 3 - p.y) / scale.y
      this.face(a, b, c, color, 0.82 + lift * 0.35 + rnd() * 0.22)
    }
  }

  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    return g
  }
}

export function palm(g: Batch, origin: V, h: number, rnd: () => number, detailed: boolean) {
  const lean = radial(rnd() * turn, h * 0.075)
  let tip = origin.clone().add(new V(0, -0.38, 0))
  const n = detailed ? 22 : 8
  for (let i = 1; i <= n; i++) {
    const t = i / n
    const next = origin.clone().addScaledVector(lean, t * (2 - t))
    next.y += t * h
    const width = h * (0.026 + 0.022 * (1 - t) ** 6 + 0.014 * t ** 8)
    g.stem(tip, next, width * 1.08, width, new Color(i > n * 0.8 ? 0x4e3928 : i % 3 ? 0x604534 : 0x725239))
    tip = next
  }
  // Lá thốt nốt dạng quạt, từng lá chét tỏa ra từ đầu cuống.
  const count = detailed ? 29 : 19
  const size = h / 6.6
  for (let i = 0; i < count; i++) {
    const yaw = i * 2.39996
    const angle = -1.13 + i * 2.6 / count + rnd() * 0.15
    const dir = radial(yaw, Math.cos(angle), Math.sin(angle))
    const side = radial(yaw + Math.PI / 2)
    const length = (1.1 + rnd() * 0.47) * size
    const hub = tip.clone().addScaledVector(dir, (0.52 + rnd() * 0.26) * size)
    g.stem(tip, hub, 0.055 * size, 0.029 * size, new Color(0x828437), 3)
    const color = new Color(pick([0x2b6b42, 0x467734, 0x548635, 0x688c2c], rnd))
      .multiplyScalar(0.72 + i / count * 0.67)
    const blades = detailed ? 11 : 7
    const edge = (k: number, ratio: number) => {
      const theta = (k / blades - 0.5) * 2.05
      const point = hub.clone().addScaledVector(side, Math.sin(theta) * ratio * length)
        .addScaledVector(dir, Math.cos(theta) * ratio * length)
      point.y -= (0.27 + Math.abs(theta) * 0.27) * size * ratio ** 2
      return point
    }
    for (let j = 0; j < blades; j++) {
      const a = edge(j, 0.66), b = edge(j + 1, 0.66)
      const end = edge(j + 0.5, 0.88 + rnd() * 0.22)
      g.face(hub, a, b, color, j % 2 ? 1.08 : 0.89)
      g.face(a, end, b, color, j % 2 ? 1 : 0.84)
    }
  }
}

function broadleaf(g: Batch, origin: V, h: number, rnd: () => number, detailed: boolean) {
  const bark = new Color(0x60402a)
  const trunk = origin.clone().add(radial(rnd() * turn, h * 0.07, h * 0.37))
  g.stem(origin.clone().add(new V(0, -0.6, 0)), trunk, h * 0.087, h * 0.05, bark, 8)
  const leaves = new Color(pick(crownColors, rnd))
  const count = detailed ? 8 : 5
  for (let i = 0; i < count; i++) {
    const angle = i * 2.39996
    const f = i / count
    const elbow = trunk.clone().add(radial(angle, h * (0.19 - f * 0.1), h * (0.12 + f * 0.22)))
    const end = trunk.clone().add(radial(angle + 0.24, h * (0.4 - f * f * 0.36), h * (0.26 + f * 0.37)))
    g.stem(trunk, elbow, h * 0.036, h * 0.022, bark, 5)
    g.stem(elbow, end, h * 0.022, h * 0.01, bark, 5)
    const color = leaves.clone().multiplyScalar(0.6 + f * 0.7 + rnd() * 0.22)
    const radius = h * (0.215 + rnd() * 0.09)
    g.clump(end, new V(1.18, 0.81, 1).multiplyScalar(radius), color, rnd, detailed)
    for (let j = 0; j < (detailed ? 6 : 2); j++) {
      const off = radial(j * 2.4, radius * 0.8, (rnd() - 0.48) * radius)
      g.clump(end.clone().add(off), new V(1, 0.77, 1).multiplyScalar(radius * (0.28 + 0.4 * rnd())),
        color.clone().multiplyScalar(0.76 + 0.54 * rnd()), rnd)
    }
  }
}

function groves() {
  const patches = new Map<string, {near:Batch;far:Batch}>()
  const rnd = randomSequence(441), distant=randomSequence(269)
  for (const { x, z, size, kind } of layout) {
    const key = Math.floor(x / 48) + ',' + Math.floor(z / 48)
    const patch = patches.get(key) ?? {near:new Batch(),far:new Batch()}
    patches.set(key, patch)
    const {near:g,far}=patch
    const p = base(x, z)
    // Tán cây phía xa giữ chiều cao và vị trí, bỏ cành nhỏ và sỏi dưới gốc.
    if (kind==='rock') far.clump(p,new V(1.07,.87,.9).multiplyScalar(size),new Color(rockColors[0]),distant)
    else {
      const palmTree=kind==='palm'
      const top=p.clone().add(new V(0,size*(palmTree?1:.71),0))
      far.stem(p.clone().add(new V(0,-.35,0)),top,size*(palmTree?.033:.08),size*.03,new Color(0x614530),4)
      const scale=palmTree?new V(.31,.26,.31):new V(.58,.48,.58)
      far.clump(top,scale.multiplyScalar(size),new Color(pick(crownColors,distant)),distant)
    }
    const near = Math.abs(x) < 17 && z > 8 && z < 44
    if (kind === 'palm') palm(g, p, size, rnd, near)
    if (kind === 'tree') broadleaf(g, p, size, rnd, near)
    if (kind === 'rock') {
      g.clump(p, new V(1.07, 0.87, 0.9).multiplyScalar(size), new Color(pick(rockColors, rnd)), rnd)
    }
    for (let i = 0; i < 7; i++) {
      const a = rnd() * turn, d = 0.8 + rnd() * 1.45
      const q = base(x + Math.sin(a) * d, z + Math.cos(a) * d)
      if (clearing(q.x, q.z) || trailDistance(q.x,q.z)<2.65 || Math.abs(q.x - pathX(q.z)) < pathWidth(q.z) + 0.26 || q.y < 0.3) continue
      const rock = kind === 'rock' || rnd() < 0.28
      const scale = rock ? 0.2 + rnd() * 0.54 : 0.5 + rnd() * 0.88
      g.clump(q, new V(1.14, 0.84, 1).multiplyScalar(scale), new Color(pick(rock ? rockColors : crownColors, rnd)), rnd)
    }
  }
  return [...patches.values()].map(({near,far})=>{
    // Hai khoảng vẽ trong một lưới, không thay đối tượng khi qua ranh giới.
    const start=near.positions.length/3
    for (const value of far.positions) near.positions.push(value)
    for (const value of far.colors) near.colors.push(value)
    const geometry=near.geometry()
    geometry.computeBoundingSphere()
    const limit=geometry.boundingSphere!
    geometry.setDrawRange(0,start)
    return {geometry,limit,start,length:far.positions.length/3}
  })
}

type Cover = 'grass' | 'rosette' | 'flowers' | 'gravel'
const cellSize = 16
const cell = (v: number) => Math.floor(v / cellSize)
const cellKey = (x: number, z: number) => 128 * x + z
const stride = 7 // x, y, z, cos(góc)×cỡ, sin(góc)×cỡ, cỡ, màu RGB
type Cells = Map<number, Float32Array>
const limits: Record<Cover, number> = { grass: 3200, flowers: 650, gravel: 900, rosette: 350 }
const summits = peaks.slice(1)

function coverShape(type: Cover) {
  const g = new Batch()
  const rnd = randomSequence(876)
  const white = new Color(0xffffff)
  if (type === 'grass') {
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4, offset = radial(a, rnd() * 0.46)
      const start = radial(a + 1.57, 0.05, -0.03).add(offset)
      const end = radial(a - 1.57, 0.05, -0.03).add(offset)
      const tip = radial(a, 0.08 + rnd() * 0.19, 0.1 + rnd() * 0.32).add(offset)
      g.face(start, end, tip, white, 0.67 + rnd() * 0.65)
    }
  } else if (type === 'rosette') {
    for (let i = 0; i < 11; i++) {
      const a = i * 2.39996, f = i / 11
      const edge = radial(a + 1.57, 0.15)
      const mid = radial(a, 0.39 - f * 0.27, 0.29 + f * 0.42)
      const end = radial(a, 0.98 - f * 0.67, 0.16 + f * 1.06)
      const ridge = mid.clone().add(new V(0, 0.09, 0))
      const l = mid.clone().add(edge), r = mid.clone().sub(edge)
      g.face(new V(), l, ridge, white, 0.52 + f * 0.51)
      g.face(new V(), ridge, r, white, 0.64 + f * 0.54)
      g.face(l, end, ridge, white, 0.84 + f * 0.4)
      g.face(ridge, end, r, white, 1.01 + f * 0.48)
    }
  } else if (type === 'flowers') {
    for (let i = 0; i < 5; i++) {
      const tip = radial(i * 2.4, rnd() * 0.35, 0.25 + rnd() * 0.36)
      const stalk = new V(tip.x * 0.64, -0.02, tip.z * 0.64)
      g.face(stalk, stalk.clone().add(new V(0.033, 0, 0.037)), tip, new Color(0x86a743))
      for (let j = 0; j < 5; j++) {
        const a = j * turn / 5
        const petal = (angle: number) => radial(angle, 0.067, 0.048).add(tip)
        g.face(tip, petal(a), petal(a + turn / 5), white, 1.32)
      }
      g.face(tip.clone().add(radial(0, 0.033, 0.037)), tip.clone().add(radial(2.1, 0.033, 0.037)),
        tip.clone().add(radial(4.2, 0.033, 0.037)), new Color(0xffbb26))
    }
  } else {
    g.clump(new V(0, 0.02, 0), new V(0.13, 0.08, 0.09), white, rnd)
  }
  return g.geometry()
}

function scatter() {
  const spots: Record<Cover, Map<number, number[]>> = {
    grass: new Map(), rosette: new Map(), flowers: new Map(), gravel: new Map(),
  }
  function store(type: Cover, x: number, y: number, z: number, size: number, yaw: number, rgb: number) {
    const key = cellKey(cell(x),cell(z))
    let items = spots[type].get(key)
    if (!items) spots[type].set(key,items = [])
    items.push(x, y, z, size * Math.cos(yaw), size * Math.sin(yaw), size, rgb)
  }
  const rnd = randomSequence(2344)
  function add(type: Cover, x: number, z: number, size: number, colors: number[]) {
    const y = heightAt(x,z) - 0.055
    if (y < 0.48 || clearing(x, z)) return
    if (type !== 'gravel' && (z < -55 || Math.abs(x) > 15) && trailDistance(x,z) < 2.3) return
    store(type,x,y,z,size,rnd() * turn,pick(colors,rnd))
  }
  const grass = [0x9aae39, 0x70972d, 0xc2be4c, 0x80a538, 0x659640, 0xa4b947]
  const blooms = [0xfffaf0, 0xfffadd, 0xffc32e, 0xff8d1c, 0xff6324]
  const pebbles = [0xf0d496, 0xa48961, 0xd5b27c, 0xe6be85]
  const leaves = [0x538739, 0x80a429, 0x76a636, 0x308846]
  function patch(x: number, z: number, s: number) {
    add('rosette', x, z, s, leaves)
    const color = pick(blooms, rnd)
    for (let k = 0; k < 4; k++) {
      add('flowers', x + rnd() - 0.5, z + rnd() - 0.5, 0.62 + rnd() * 0.66, [color])
    }
  }
  for (let i = 0; i < 13900; i++) {
    const z = i < 7200 ? -151 + rnd() * 254 : -63 + rnd() * 166
    const side = rnd() < 0.5 ? -1 : 1
    const x = i < 7200 ? rnd() * 254 - 127 : pathX(z) + side * (pathWidth(z) + rnd() ** 2 * 13)
    if (z > -65 && Math.abs(x - pathX(z)) < pathWidth(z) - 0.08) continue
    add('grass', x, z, 0.67 + rnd() * 0.96, grass)
    if (rnd() < 0.042) patch(x, z, 0.45 + rnd() * 0.62)
  }
  for (let i = 0; i < 1600; i++) {
    const z = -63 + rnd() * 166
    const x = pathX(z) + (rnd() < 0.5 ? -1 : 1) * pathWidth(z) * (0.18 + rnd() ** 0.46)
    add('gravel', x, z, 0.54 + rnd() * 0.84, pebbles)
  }
  for (const [x, z] of [[-3.3, 37.1], [-3.6, 34.7], [-1.9, 33], [-1.7, 30], [3.8, 37.2], [5.2, 34.2], [6, 31.6]]) {
    patch(x, z, 1.2)
  }
  // Gieo theo từng mép đường. Khoảng cách tới đường gần nhất giữ cho cả ngã rẽ thông thoáng.
  const accents = [0xffc23b, 0xff7137, 0xff89af, 0xfff5ba, 0xb899ff, 0xff5035]
  function sprinkle(type: Cover, x: number, z: number, size: number, tone: number) {
    if (inField(x,z) || onDeck(x,z) || inVillage(x,z)) return
    store(type,x,0,z,size,rnd()*turn,tone)
  }
  for (const line of trails.slice(1)) {
    if (line === deck) continue
    for (let i = 1; i < line.length; i++) {
      const a = line[i-1], b = line[i]
      const length = Math.hypot(b.x-a.x,b.z-a.z)
      const dx = (b.x-a.x)/length, dz = (b.z-a.z)/length
      const region = summits.findIndex(p => (a.x-p.x)**2 + (a.z-p.z)**2 < 68**2)
      for (let t = 0; t < length; t += 0.38) {
        const cx = a.x+t*dx, cz = a.z+t*dz
        for (const sign of [-1,1]) {
          const edge = (0.24 + Math.sqrt(rnd())*1.98)*sign
          sprinkle('gravel',cx+edge*dz,cz-edge*dx,0.61+rnd()*0.95,pick(pebbles,rnd))
          for (let j = 0; j < 4; j++) {
            const s = (2.23 + rnd()**2 * (j < 2 ? 1.67 : 10))*sign
            const d = rnd() - 0.5
            const x = cx+s*dz+d*dx, z = cz-s*dx+d*dz
            sprinkle('grass',x,z,0.78+rnd()*1.07,pick(grass,rnd))
            if (rnd() > 0.056) continue
            sprinkle('rosette',x,z,0.53+rnd()*0.69,pick(leaves,rnd))
            const hue = region >= 0 && rnd() < 0.68 ? accents[region] : pick(blooms,rnd)
            for (let k = 0; k < 3; k++) {
              sprinkle('flowers',x+rnd()-0.5,z+rnd()-0.5,0.85+rnd()*0.72,hue)
            }
          }
        }
      }
    }
  }
  // Chỉ lưu bảy số mỗi cụm. Ma trận và màu tuyến tính được phục hồi khi vào tầm nhìn.
  function packed(type: Cover) {
    const cells: Cells = new Map()
    for (const [key,values] of spots[type]) cells.set(key, new Float32Array(values))
    return cells
  }
  return { grass: packed('grass'), rosette: packed('rosette'), flowers: packed('flowers'), gravel: packed('gravel') }
}

// Độ cao bằng 0 là cụm chưa xét. Chỉ lấy mẫu địa hình một lần khi đến gần, lưu -1 nếu bị loại.
function vergeHeight(type: Cover, x: number, z: number) {
  if (clearing(x,z) && !summits.some(p => (p.x-x)**2 + (p.z-z)**2 < 121)) return -1
  if (type !== 'gravel' && trailDistance(x,z) < 2.2) return -1
  const y = heightAt(x,z)
  return y > 0.55 ? y - (type === 'gravel' ? 0.035 : 0.06) : -1
}

// Gió chạy thành từng đợt qua lúa, hoa và cỏ theo cùng một hướng thế giới.
// Chỉ uốn đỉnh lá trên GPU, giữ gốc và ma trận của từng cây cố định.
export function BreezeMaterial() {
  const wind = useMemo(()=>new Vector2(),[])
  const compile = useMemo<MeshLambertMaterial['onBeforeCompile']>(()=>shader=>{
    shader.uniforms.wind = {value:wind}
    shader.vertexShader = 'uniform vec2 wind;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vec2 root = instanceMatrix[3].xz;
      float pulse = sin(dot(root,vec2(.86,.34))-wind.x*2.25);
      float gust = .38 + .45*pulse + .22*sin(root.y*1.9-wind.x*3.7);
      vec2 dir = vec2(1.,.4);
      float height = max(0.,position.y)*instanceMatrix[1].y;
      vec2 localWind = vec2(dot(instanceMatrix[0].xz,dir),dot(instanceMatrix[2].xz,dir));
      transformed.xz += localWind * (gust*wind.y*height*min(1.,position.y*2.));
    `)
  },[wind])
  useFrame(()=>{ wind.set(weather.elapsed,.095+.13*weather.rain) })
  return <meshLambertMaterial vertexColors side={DoubleSide} onBeforeCompile={compile}/>
}

// Khi camera di chuyển, chỉ cập nhật bốn bộ đệm cho cây cỏ và sỏi ở gần.
function GroundCover({ type, spots, quality }: { type: Cover; spots: Cells; quality: Quality }) {
  const mesh = useRef<InstancedMesh>(null!)
  const last = useRef(new V(Infinity, 0, 0))
  const direction = useRef(new V())
  const previous = useRef(new V())
  const geometry = useMemo(() => coverShape(type), [type])
  const matrix = useMemo(() => new Matrix4(), [])
  const tint = useMemo(() => new Color(), [])
  useFrame(({ camera }) => {
    const p = camera.position
    const forward = camera.getWorldDirection(direction.current)
    if (last.current.distanceToSquared(p) < 4 && previous.current.dot(forward) > 0.995) return
    last.current.copy(p)
    previous.current.copy(forward)
    const m = mesh.current
    const distance = (type === 'rosette' ? 38 : 25) * (quality === 'low' ? 0.62 : quality === 'medium' ? 0.8 : 1)
    const step = quality === 'low' && type !== 'rosette' ? 2 : 1
    let count = 0
    for (let u = cell(p.x-distance); u <= cell(p.x+distance); u++) {
      for (let v = cell(p.z-distance); v <= cell(p.z+distance); v++) {
        const bin = spots.get(cellKey(u,v))
        if (!bin) continue
        for (let i = 0; i < bin.length && count < limits[type]; i += step*stride) {
          const x = bin[i], z = bin[i+2]
          const dx = x - p.x, dz = z - p.z
          if (dx * dx + dz * dz > distance ** 2) continue
          if (bin[i+1] === 0) bin[i+1] = vergeHeight(type,x,z)
          const y = bin[i+1]
          if (y < 0) continue
          // Chừa khoảng đệm ở rìa màn hình cho lúc xoay camera giữa hai lần cập nhật.
          if (dx * forward.x + dz * forward.z + (y - p.y) * forward.y < -3 - distance * 0.1) continue
          const c = bin[i+3], s = bin[i+4]
          matrix.set(c,0,s,x, 0,bin[i+5],0,y, -s,0,c,z, 0,0,0,1)
          m.setMatrixAt(count, matrix)
          m.setColorAt(count++, tint.setHex(bin[i+6]))
        }
      }
    }
    m.count = count
    for (const attr of [m.instanceMatrix, m.instanceColor]) {
      if (!attr || !count) continue
      attr.clearUpdateRanges()
      attr.addUpdateRange(0, count * attr.itemSize)
      attr.needsUpdate = true
    }
  })
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, limits[type]]} frustumCulled={false} receiveShadow>
      {quality==='low' || type==='gravel' ? <meshLambertMaterial vertexColors side={DoubleSide} /> : <BreezeMaterial/>}
    </instancedMesh>
  )
}

export function Flora({ quality = 'high' }: { quality?: Quality } = {}) {
  const trees = useMemo(groves, [])
  const cover = useMemo(scatter, [])
  const grove=useRef<Group>(null!)
  const threshold=quality==='high'?105:quality==='medium'?61:40
  useFrame(({camera,scene})=>{
    const far=scene.fog instanceof Fog?scene.fog.far:205
    for (let i=0;i<trees.length;i++) {
      const {geometry,limit,start,length}=trees[i]
      const d=camera.position.distanceTo(limit.center)-limit.radius
      grove.current.children[i].visible=d<far
      const coarse=d>threshold+(geometry.drawRange.start===0?4:0)
      geometry.setDrawRange(coarse?start:0,coarse?length:start)
    }
  })
  return (
    <group>
      <group ref={grove}>{trees.map(({geometry}, i) => (
        <mesh key={i} geometry={geometry} castShadow receiveShadow>
          <meshLambertMaterial vertexColors side={DoubleSide} />
        </mesh>
      ))}</group>
      {(Object.keys(cover) as Cover[]).map(type => (
        <GroundCover key={type + quality} type={type} spots={cover[type]} quality={quality} />
      ))}
    </group>
  )
}
