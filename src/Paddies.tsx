import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Box3, Color, DoubleSide, DynamicDrawUsage, Fog, Frustum, Group, InstancedBufferAttribute,
  InstancedMesh, Matrix4, Mesh, Object3D, Sphere, Vector3 as V,
} from 'three'
import { Batch, BreezeMaterial, palm } from './Flora'
import { weather } from './weather'
import { randomSequence, smooth } from './terrain'
import { useGame } from './game'

const ground = 2.2
const point = (x: number, z: number, y = 0) => new V(x, y, z)
const circle = (a: number, r: number, y = 0) => point(Math.cos(a) * r, Math.sin(a) * r, y)
const turn = Math.PI * 2
const huts = [{ x: 104, z: 138, side: 1 }, { x: 46, z: 156, side: -1 }]
const stacks = [{ x: 109, z: 140.4 }, { x: 111.4, z: 139.6 }, { x: 41.7, z: 155.9 }]
const palms = (() => {
  const random = randomSequence(625)
  const trees = []
  for (const side of [-1, 1]) {
    let x = 22 + random() * 5
    while (x < 151) {
      const h = 5.7 + random() * 2.6
      const hut = huts.find(p => p.side === -side && Math.abs(p.x-x) < 2.5)
      const u = hut ? hut.x + (x < hut.x ? -2.5 : 2.5) : x
      trees.push({ x: u, z: 147 + side * (3.55 + random() * 0.3), h, yaw: random() * turn })
      x += 9.3 + random() * 4.5
    }
  }
  for (let i = 0; i < 13; i++) {
    const x = 22 + random() * 128, z = i % 2 ? 117 : 177
    trees.push({ x, z, h: 4.4 + random() * 3, yaw: random() * turn })
  }
  return trees
})()

export const paddyObstacles = [
  ...palms.map(({ x,z,h }) => ({ x,z,h,r: h * 0.033 })),
  ...huts.map(({x,z}) => ({ x,z,r: 1.85,h: 3.6 })),
  ...stacks.map(({x,z}) => ({ x,z,r: 0.9,h: 2 })),
]

// Mỗi thửa có nhịp cấy riêng. Thửa ngập nông để lộ nước giữa những hàng mạ non.
const palette = [0xe6b638, 0xafd03f, 0xf0cb47, 0x79af39, 0xd9ce42, 0x86b645]
const plots = [
  [116, 129, [20, 45, 68, 97, 124, 152], [1, 0, 4, 3, 2]],
  [129, 143, [20, 36, 63, 80, 100, 126, 152], [2, 3, 1, 0, 4, 1]],
  [151, 165, [20, 43, 69, 89, 106, 132, 152], [4, 2, 2, 5, 0, 3]],
  [165, 178, [20, 56, 78, 112, 130, 152], [0, 1, 4, 3, 2]],
] as const

function quad(g: Batch, a: V, b: V, c: V, d: V, tint: Color, light = 1) {
  g.face(a,b,c,tint,light)
  g.face(a,c,d,tint,light)
}

// Gộp chi tiết ở cuối để đổi tầm vẽ mà không thay lưới hay thêm lượt vẽ.
function layers(base: Batch, trim: Batch) {
  const simple = base.positions.length/3
  base.positions = base.positions.concat(trim.positions)
  base.colors = base.colors.concat(trim.colors)
  return { beds:base.geometry(), simple }
}

const cellSize = 8, columns = Math.ceil((152-20)/cellSize), rowsPerPlot = 4
const valuesPerPlant = 8

function paddyBeds(north: boolean) {
  const g = new Batch(), glints = new Batch(), blades = new Batch()
  const rnd = randomSequence(473)
  const soil = new Color(0x947341), grass = new Color(0x9aaa43)
  const water = new Color(0x66aca7), pearl = new Color(0xd4f9e6)
  function ditch(x1: number, z1: number, x2: number, z2: number) {
    quad(g, point(x1,z1,0.038),point(x1,z2,0.038),point(x2,z2,0.038),point(x2,z1,0.038),water)
    for (let i = 0; i < (x2 - x1) * (z2 - z1) * 0.65; i++) {
      const x = x1 + 0.48 + rnd() * (x2 - x1 - 0.96), z = z1 + 0.1 + rnd() * (z2 - z1 - 0.2)
      const l = 0.14 + rnd() * 0.32
      glints.face(point(x-l,z,0.052),point(x,z+0.065,0.052),point(x+l,z,0.052),pearl)
    }
  }
  function bank(a: V, b: V) {
    const side = b.clone().sub(a).normalize().cross(new V(0,1,0))
    const edge = (p: V, offset: number, y: number) => p.clone().addScaledVector(side,offset).setY(y)
    const top = 0.12 + rnd() * 0.025
    quad(g, edge(a,-0.19,top),edge(a,0.19,top),edge(b,0.19,top),edge(b,-0.19,top),grass,0.8 + rnd() * 0.25)
    for (const s of [-1,1]) {
      quad(g, edge(a,s * 0.19,top),edge(a,s * 0.38,0),edge(b,s * 0.38,0),edge(b,s * 0.19,top),soil)
    }
  }
  if (north) ditch(20,143,152,144)
  else ditch(20,150,152,151)
  for (const z of north ? [116,129,143] : [151,165,178]) bank(point(20,z),point(152,z))
  const firstZ = north ? 116 : 151
  const cells = Array.from({length:columns*rowsPerPlot}, ():number[] => [])
  for (const [z1,z2,edges,types] of plots) {
    if (north !== (z1 < 147)) continue
    for (const x of edges) bank(point(x,z1),point(x,z2))
    for (let k = 0; k < types.length; k++) {
      const x1 = edges[k], x2 = edges[k+1]
      const type = types[k], sprout = type === 5
      const color = new Color(palette[type])
      if (sprout) ditch(x1,z1,x2,z2)
      const count = Math.floor((x2 - x1 - 0.65) / (sprout ? 0.84 : 0.51))
      const width = (x2 - x1 - 0.65) / count
      for (let i = 0; i < count; i++) {
        const x = x1 + 0.325 + width * i
        const scale = 0.92 + Math.sin(x * 0.5) * 0.06 + rnd() * 0.09
        // Hàng lúa thấp vẫn hiện khi bông lúa ở xa dần biến mất.
        if (!sprout) {
          const a = point(x,z1+0.3,0.036), b = point(x,z2-0.3,0.036)
          const c = point(x+width/2,z2-0.3,0.18*scale), d = point(x+width/2,z1+0.3,0.18*scale)
          quad(g,a,b,c,d,color,scale * 0.9)
          quad(g,d,c,point(x+width,z2-0.3,0.036),point(x+width,z1+0.3,0.036),color,scale)
        }
        let row = 0
        for (let z = z1 + 0.53; z < z2 - 0.4; z += sprout ? 0.71 : 0.46) {
          const sx = x + width/2 + (rnd()-0.5)*0.12
          if (huts.some(p => (Math.abs(p.x-sx) < 2.75 && Math.abs(p.z-z) < 2.3)
            || (Math.abs(p.x-sx) < 0.92 && Math.abs(p.z-z) < 6))) continue
          const height = (sprout ? 0.46 : 0.83) * scale * (0.84 + rnd()*0.29)
          const yaw = rnd() * turn
          const sz = z + rnd()*.08, light = .83 + rnd()*.32
          const cell = Math.floor((sx-20)/cellSize) + columns*Math.floor((sz-firstZ)/cellSize)
          cells[cell].push(sx,sz,height,Math.cos(yaw),Math.sin(yaw),color.r*light,color.g*light,color.b*light)
          if (sprout || (row++ + i) % 3 === 0) {
            const root = point(sx,z)
            const edge = circle(yaw, sprout ? 0.059 : 0.1)
            const tip = point(sx,z,(sprout ? 0.77 : 0.62)*height)
            blades.face(root.clone().add(edge),root.clone().sub(edge),tip.addScaledVector(edge,1.7),color,scale)
            if (!sprout) blades.face(root.clone().add(edge),root.sub(edge),tip.addScaledVector(edge,-3.4),color,scale*0.95)
          }
        }
      }
    }
  }
  return { ...layers(g,blades), sparkles:glints.geometry(), firstZ, cells:cells.map(c=>new Float32Array(c)) }
}

function ricePlant(lite: boolean) {
  const g = new Batch(), rnd = randomSequence(4250)
  for (let i = 0; i < (lite ? 6 : 10); i++) {
    const a = i * 2.4
    const edge = circle(a+1.57,0.052)
    const root = circle(a,0.091)
    const end = circle(a,0.33 + rnd()*0.11,0.51 + rnd()*0.42)
    g.face(root.clone().add(edge),root.clone().sub(edge),end,new Color(0xb6fa8a),0.75 + rnd()*0.44)
  }
  for (let i = 0; i < (lite ? 2 : 3); i++) {
    const a = i * turn/(lite ? 2 : 3)
    const edge = circle(a+1.57,0.038), base = circle(a,0.096,0.06)
    const joint = circle(a,0.16,0.86 + rnd()*0.18)
    const grain = circle(a,0.27,joint.y-0.045)
    g.face(base.clone().add(edge),base.clone().sub(edge),joint,new Color(0xfcfdcc))
    quad(g,joint,grain.clone().add(edge),circle(a,0.34,joint.y-0.18),grain.clone().sub(edge),new Color(0xffedb1),1.48)
  }
  return g.geometry()
}

function Rice({ data, visible }: { data: ReturnType<typeof paddyBeds>; visible: boolean }) {
  const mesh = useRef<InstancedMesh>(null!)
  const quality = useGame(s => s.quality)
  const lite = quality === 'low'
  const radius = lite ? 10 : quality === 'medium' ? 14 : 18
  const geometry = useMemo(() => ricePlant(lite), [lite])
  const last = useRef(new V(Infinity,0,0))
  const previous = useRef(new V())
  const width = useRef(0)
  const capacity = Math.ceil(15*(radius+.7)**2)
  useEffect(() => () => geometry.dispose(), [geometry])
  useLayoutEffect(() => {
    last.current.x = Infinity
    const m = mesh.current
    m.instanceMatrix.setUsage(DynamicDrawUsage)
    m.instanceColor ??= new InstancedBufferAttribute(new Float32Array(capacity*3),3)
    m.instanceColor.setUsage(DynamicDrawUsage)
  }, [capacity, visible])
  useFrame(({camera}) => {
    if (!visible) return
    const p = camera.position, m = mesh.current
    const projection = camera.projectionMatrix.elements[0]
    const view = camera.matrixWorld.elements
    const facing = -(previous.current.x*view[8]+previous.current.y*view[9]+previous.current.z*view[10])
    if (last.current.distanceToSquared(p)<1.4 && facing>.99 && width.current===projection) return
    previous.current.set(-view[8],-view[9],-view[10])
    last.current.copy(p)
    width.current=projection
    const { cells, firstZ } = data
    const x1=Math.max(0,Math.floor((p.x-20-radius)/cellSize))
    const x2=Math.min(columns-1,Math.floor((p.x-20+radius)/cellSize))
    const z1=Math.max(0,Math.floor((p.z-firstZ-radius)/cellSize))
    const z2=Math.min(rowsPerPlot-1,Math.floor((p.z-firstZ+radius)/cellSize))
    const matrix=m.instanceMatrix.array, color=m.instanceColor!.array
    const dy=ground+.44-p.y
    // Chừa khoảng cho góc xoay và chuyển động giữa hai lần cập nhật.
    const slope=1/projection+.19
    let count = 0
    for (let iz=z1; iz<=z2; iz++) for (let ix=x1; ix<=x2; ix++) {
      const plants=cells[ix+iz*columns]
      for (let j=0; j<plants.length; j+=valuesPerPlant) {
        const dx=plants[j]-p.x, dz=plants[j+1]-p.z
        const d2=dx*dx+dz*dz
        if (d2>radius*radius) continue
        const depth=-(dx*view[8]+dy*view[9]+dz*view[10])
        if (depth < -2 || Math.abs(dx*view[0]+dy*view[1]+dz*view[2])>Math.max(0,depth)*slope+3) continue
        const fade = smooth(radius, radius*.6, Math.sqrt(d2))
        // Chỉ ghi góc xoay quanh trục Y, độ cao và vị trí lên ma trận đơn vị.
        const k=count*16
        matrix[k]=matrix[k+10]=plants[j+3]
        matrix[k+2]=-plants[j+4]
        matrix[k+8]=plants[j+4]
        matrix[k+5]=plants[j+2]*(.1+.9*fade)
        matrix[k+12]=plants[j]
        matrix[k+14]=plants[j+1]
        color[count*3]=plants[j+5]
        color[count*3+1]=plants[j+6]
        color[count*3+2]=plants[j+7]
        count++
      }
    }
    m.count = count
    m.visible = count>0
    if (!count) return
    for (const attr of [m.instanceMatrix, m.instanceColor!]) {
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,count*attr.itemSize)
      attr.needsUpdate = true
    }
  })
  return <instancedMesh ref={mesh} args={[geometry,undefined,capacity]} frustumCulled={false} receiveShadow>
    {lite ? <meshLambertMaterial vertexColors side={DoubleSide} /> : <BreezeMaterial/>}
  </instancedMesh>
}

function shelter(g: Batch, x: number, z: number, side: number) {
  const wood = new Color(0x814221), reed = new Color(0xc68a3a), raffia = new Color(0xf4c369)
  const rnd = randomSequence(x)
  const p = (u:number,y:number,v:number) => point(x+u,z+side*v,y)
  for (const i of [-1,1]) {
    for (const j of [-1,1]) {
      const u = 1.62*i, v = 1.25*j
      g.stem(p(u,0,v),p(u,2.5,v),0.105,0.078,wood)
      g.stem(p(u,1.73,v),p(u*0.69,2.25,v),0.051,0.051,wood)
      for (const y of [0.57,1.16,2.18]) g.stem(p(u,y,v),p(u,y+0.1,v),0.116,0.116,raffia)
    }
    g.stem(p(-1.95,0.53,i*1.25),p(1.95,0.53,i*1.25),0.09,0.09,wood)
    g.stem(p(1.62*i,1.2,-1.4),p(1.62*i,1.2,1.4),0.056,0.056,wood)
    g.stem(p(1.62*i,2.14,0),p(1.62*i,3.68,0),0.08,0.08,wood)
    for (let n = 0; n < 23; n++) {
      const v = -1.4 + n*0.125
      g.stem(p(i*1.62,0.57,v),p(i*1.62,1.22,v),0.037,0.037,reed,4)
    }
    for (let j = 0; j < 56; j++) {
      const u = -2.35 + j*0.084
      const end = (1.98 + rnd()*0.13) * i
      const shade = 0.82 + rnd()*0.41
      quad(g,p(u,3.71,0),p(u+0.086,3.71,0),p(u+0.086,2.02,end),p(u,2.02,end),reed,shade)
      g.face(p(u,2.02,end),p(u+0.085,2.02,end),p(u+0.035,1.8+rnd()*0.15,end+i*0.05),reed,shade)
    }
    g.stem(p(-2.35,2.07,1.9*i),p(2.35,2.07,1.9*i),0.11,0.11,wood)
    g.face(p(i*1.68,2.12,-1.88),p(i*1.68,3.6,0),p(i*1.68,2.12,1.88),reed)
  }
  g.stem(p(-2.47,3.7,0),p(2.47,3.7,0),0.12,0.12,wood)
  for (let i = 0; i < 19; i++) {
    const v = -1.52 + i*0.16
    quad(g,p(-1.92,0.61,v),p(-1.92,0.61,v+0.155),p(1.92,0.61,v+0.155),p(1.92,0.61,v),reed,0.66+rnd()*0.32)
  }
  for (let i = 0; i < 7; i++) {
    const y = 0.67 + i*0.22
    g.stem(p(-1.68,y,-1.24),p(1.68,y,-1.24),0.109,0.109,reed,5)
  }
}

function details(race: boolean) {
  const g = new Batch(), trim = new Batch(), rnd = randomSequence(651)
  const grass = [new Color(0x799633),new Color(0xa4ba2d),new Color(0x396b2f)]
  const earth = new Color(0x876338)
  for (const {x,z} of palms) {
    if (race && z < 142) continue
    trim.clump(point(x,z),point(0.72,0.57,0.23),earth,rnd)
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4, root = point(x,z).add(circle(a,0.22,0.1))
      const edge = circle(a+1.57,0.095)
      const tip = root.clone().add(circle(a,0.26,0.17 + rnd()*0.33))
      trim.face(root.clone().add(edge),root.sub(edge),tip,grass[j%3])
    }
  }
  for (const sign of [-1,1]) {
    for (let i = 0; i < 350; i++) {
      const x = 20 + rnd()*132
      const z = 147 + sign * (3.83 + rnd()*0.28)
      if (huts.some(h => h.side === -sign && Math.abs(h.x - x) < 0.75)) continue
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4
        const edge = circle(a + 1.57,0.048)
        const p = point(x,z,0.1).add(circle(a,0.12))
        const tip = p.clone().add(circle(a,0.15,0.14 + rnd()*0.29))
        trim.face(p.clone().add(edge),p.sub(edge),tip,grass[j%3])
      }
    }
  }
  for (const {x,z,side} of huts) {
    if (race && z < 142) continue
    shelter(g,x,z,side)
    for (let i = 0; i < 22; i++) {
      const v = z + side * (1.48 + 0.203*i)
      const y = 0.49 - i*0.016
      quad(g,point(x-0.61,v,y),point(x+0.61,v,y),point(x+0.61,v+side*0.19,y),point(x-0.61,v+side*0.19,y),earth,0.84+rnd()*0.31)
    }
    for (const sign of [-1,1]) {
      g.stem(point(x+sign*0.46,z+side*1.44,0.45),point(x+sign*0.46,z+side*5.91,0.11),0.071,0.071,earth)
    }
  }
  const straw = new Color(0xf2af41)
  for (const { x,z } of stacks) {
    if (race && z < 142) continue
    for (let i = 0; i < 12; i++) {
      const r = 1.05 - 0.94 * (i/12)**2
      g.stem(point(x,z,i*0.18),point(x,z,i*0.18+0.22),r,r-0.14,straw.clone().multiplyScalar(0.72+rnd()*0.38),11)
    }
    g.stem(point(x,z,1.91),point(x,z,2.37),0.055,0.055,new Color(0x83512a))
  }
  const white = new Color(0xfffdf2), grey = new Color(0x49493c)
  for (let i = 0; i < 6; i++) {
    const x = 91 + rnd()*12, z = 152.3 + rnd()*10, sign = i%2 ? 1 : -1
    const a = point(x,z,0.39), head = point(x,z+0.22*sign,0.74)
    trim.clump(a,point(0.11,0.23,0.116),white,rnd)
    trim.clump(head,point(0.066,0.086,0.074),white,rnd)
    const neck = point(x,z+0.08*sign,0.6)
    trim.stem(a,neck,0.07,0.04,white,4)
    trim.stem(neck,head,0.04,0.05,white,4)
    trim.stem(head,point(x,z+0.52*sign,0.69),0.039,0.003,new Color(0xe39317),4)
    for (const j of [-1,1]) trim.stem(a,point(x+0.054*j,z),0.012,0.008,grey,3)
  }
  return layers(g,trim)
}

// Giữ dáng thân và phiến lá hình quạt khi thân cây chỉ còn vài điểm ảnh.
function distantPalm() {
  const g = new Batch()
  const crown = circle(turn*randomSequence(170)(),6.6*.075,6.6)
  g.stem(point(0,0,-.38),crown,.161,.111,new Color(0x644532),5)
  const tint = [new Color(0x3b713b),new Color(0x4b7c31),new Color(0x558934)]
  for (let i=0;i<19;i++) {
    const yaw = i*2.39996, pitch = -1.06+2.6*i/19
    const dir = circle(yaw,Math.cos(pitch),Math.sin(pitch))
    const axis = circle(yaw+turn/4,.96)
    const tip = crown.clone().addScaledVector(dir,1.9)
    tip.y -= .22
    const base = crown.clone().addScaledVector(dir,.31)
    const side = crown.clone().addScaledVector(dir,1.4)
    side.y -= .26
    for (const sign of [-1,1]) {
      const edge = side.clone().addScaledVector(axis,sign)
      g.face(base,edge,tip,tint[i%3],.76+.03*i)
      g.face(crown,base,edge.clone().lerp(base,.78),tint[i%3])
    }
  }
  return g.geometry()
}

function PalmRows({ race }: { race: boolean }) {
  const near = useRef<InstancedMesh>(null!), far = useRef<InstancedMesh>(null!)
  const quality = useGame(s => s.quality)
  const detail = quality==='high' ? 100 : quality==='medium' ? 53 : 32
  const { full, lite, trees, frustum, frame } = useMemo(() => {
    const g = new Batch()
    palm(g,new V(),6.6,randomSequence(170),false)
    const trees = palms.map(({x,z,h,yaw})=>{
      const model = new Object3D()
      model.position.set(x,0,z)
      model.scale.setScalar(h/6.6)
      model.rotation.y = yaw
      model.updateMatrix()
      return { matrix:model.matrix, z, bounds:new Sphere(point(x,z,ground+h*.6),h*.76), lod:-1 }
    })
    return { full:g.geometry(), lite:distantPalm(), trees, frustum:new Frustum(), frame:new Matrix4() }
  }, [])
  useEffect(() => () => { full.dispose(); lite.dispose() }, [full,lite])
  useFrame(({camera,scene}) => {
    const fog = scene.fog instanceof Fog ? scene.fog.far : 205
    frustum.setFromProjectionMatrix(frame.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    let changed = false
    for (const tree of trees) {
      const d2 = tree.bounds.center.distanceToSquared(camera.position)
      const visible = !(race && tree.z<142) && d2<(fog+tree.bounds.radius)**2 &&
        ((quality!=='low' && d2<22*22) || frustum.intersectsSphere(tree.bounds))
      const lod = !visible ? 0 : d2<detail*detail ? 1 : 2
      if (lod===tree.lod) continue
      tree.lod = lod
      changed = true
    }
    if (!changed) return
    const first=near.current, second=far.current
    first.count=second.count=0
    for (const {lod,matrix} of trees) {
      if (lod===1) first.setMatrixAt(first.count++,matrix)
      if (lod===2) second.setMatrixAt(second.count++,matrix)
    }
    first.visible = !!first.count
    second.visible = !!second.count
    first.instanceMatrix.needsUpdate = second.instanceMatrix.needsUpdate = true
  })
  return <>
    <instancedMesh ref={near} args={[full,undefined,palms.length]} frustumCulled={false} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </instancedMesh>
    <instancedMesh ref={far} args={[lite,undefined,palms.length]} frustumCulled={false}>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </instancedMesh>
  </>
}

// Ruộng mùa nước nổi và sân bừa dùng chung mặt nước phẳng, khác màu bùn,
// hướng gợn và thảm cây. Các dải màu chạy dọc hướng đua trên trục X.
function waterBed(north: boolean, race: boolean) {
  const bed = new Batch(), light = new Batch(), trim = new Batch()
  const rand = randomSequence(race ? 777 : north ? 812 : 196)
  const level = race ? .06 : .135
  const low = north ? 116 : 150, high = race ? 139 : north ? 144 : 178
  const base = new Color(race ? 0x996139 : 0x35847c)
  const pale = new Color(race ? 0xd6a978 : 0x77bfac)
  const white = new Color(race ? 0xffdfab : 0xe3fff5)
  const bank = new Color(0x779338)
  const at = (x: number, z: number, lift = 0) => point(x,z,level+lift)

  // Các ô lệch nhau nhưng mọi đỉnh đều nằm cùng cao độ.
  const rows = race ? 16 : 12
  let previous: V[] = []
  for (let j=0; j<=rows; j++) {
    const strip: V[] = []
    for (let i=0; i<=22; i++) {
      const x = 20+i*6 + (i===0 || i===22 ? 0 : (rand()-.5)*3.7)
      const z = low+(high-low)*j/rows + (j===0 || j===rows ? 0 : (rand()-.5)*1.13)
      strip.push(at(x,z))
      if (!j || !i) continue
      const center = Math.min(Math.abs(z-123),Math.abs(z-132))
      const depth = race ? .28+.43*smooth(.3,3.7,center) : .5+.23*Math.sin(i*.65+j)
      const tint = base.clone().lerp(pale,depth+rand()*.1)
      bed.face(previous[i-1],strip[i-1],strip[i],tint)
      bed.face(previous[i-1],strip[i],previous[i],tint,.92+rand()*.15)
    }
    previous = strip
  }
  // Bờ rìa không lấn ra đoạn đường khô giữa hai hàng thốt nốt.
  for (const z of [low, high])
    quad(bed,at(20,z),at(152,z),point(152,z),point(20,z),base)
  for (const x of [20,152])
    quad(bed,at(x,low),at(x,high),point(x,high),point(x,low),base)
  if (race) {
    quad(bed,at(20,139),at(20,139.3,.09),at(152,139.3,.09),at(152,139),bank)
    quad(bed,at(20,139.3,.09),point(20,143),point(152,143),at(152,139.3,.09),bank,.87)
    quad(bed,at(20,143),at(20,144),at(152,144),at(152,143),new Color(0x69ada5))
  }
  for (let i=0; i<580; i++) {
    const x = 21+rand()*130, z = low+.45+rand()*(high-low-.9)
    const length = Math.min(x-20,152-x,.31+rand()**2*(race ? 3.4 : 1.96))
    const w = .024+rand()*(race ? .093 : .07)
    const tint = i%3 === 0 ? base : pale
    const y = .003+rand()*.004
    const a = at(x-length,z,y), b = at(x+.21*length,z+w,y)
    const c = at(x+length,z+.014,y), d = at(x-.33*length,z-w,y)
    quad(bed,a,b,c,d,tint,.88+rand()*.21)
    if (i%2 === 0)
      light.face(at(x-.46*length,z,.012),at(x,z+.046,.012),at(x+.51*length,z,.012),white)
  }
  for (let i=0; i<68; i++) {
    const x = 21+rand()*130, z = low+.61+rand()*(high-low-1.22)
    const start = turn*rand(), r = .23+rand()*.36
    const p = (a:number, radius:number) => at(x+Math.cos(a)*radius,z+Math.sin(a)*radius,.013)
    for (let j=0; j<7; j++) {
      const a = start+.44*j
      quad(light,p(a,r),p(a,r+.034),p(a+.44,r+.027),p(a+.44,r),white,.68)
    }
  }

  if (!race) {
    const leaf = new Color(0x79ad41), reed = new Color(0x447c36), pollen = new Color(0xffcb48)
    const petals = [new Color(0xf79caa),new Color(0xffe0bb),new Color(0xf98fb2)]
    // Thủy sinh tụ thành đám, để lộ các khoảng nước và đàn cò trên ruộng.
    for (let i=0; i<89; i++) {
      const x = 21.1+rand()*129.8
      const z = i%3 ? (north ? high-1.33 : low+1.33) + (rand()-.5)*.58 : low+1.08+rand()*(high-low-2.16)
      for (let k=0; k<6; k++) {
        const center = at(x+(rand()-.5)*1.48,z+(rand()-.5)*1.05,.014+rand()*.022)
        const radius = .087+.159*rand()
        const tint = leaf.clone().lerp(reed,rand())
        for (let j=0; j<8; j++) {
          const a = turn*j/9 + k
          trim.face(center, center.clone().add(circle(a+.7,radius,.023)),
            center.clone().add(circle(a,radius,.023)),tint, .85+rand()*.25)
        }
        if (k===1 && i%2) {
          const bud = center.clone().add(point(0,0,.131))
          trim.stem(center,bud,.011,.008,reed,4)
          for (let j=0; j<7; j++) {
            const a = turn*j/7
            const edge = circle(a+1.57,.052)
            const mid = bud.clone().add(circle(a,.075,.036))
            quad(trim,bud,mid.clone().sub(edge),bud.clone().add(circle(a,.137,.136)),mid.add(edge),petals[j%3])
          }
          trim.clump(bud,point(.059,.059,.047),pollen,rand)
        }
      }
      if (i%3===1) continue
      for (let k=0; k<20; k++) {
        const a = k*2.4, p = at(x,z,-.05).add(circle(a,.27*rand()))
        const tip = p.clone().add(circle(a,.149+rand()*.42,.24+rand()*.62))
        const wing = circle(a+1.57,.038)
        trim.face(p.clone().add(wing),p.clone().sub(wing),tip,k%3===0 ? leaf : reed, .76+rand()*.53)
        if (k%9===0) trim.stem(tip,tip.clone().add(circle(a,.037,.126)),.017,.011,pollen,4)
      }
    }
  }
  return { ...layers(bed,trim), sparkles:light.geometry() }
}

function Surface({ data, visible, north }: { data: ReturnType<typeof waterBed>; visible: boolean; north: boolean }) {
  const quality = useGame(s => s.quality)
  const detail = quality === 'low' ? 36 : quality === 'medium' ? 56 : 95
  const glints = useRef<Mesh>(null!)
  useEffect(() => () => {
    data.beds.dispose()
    data.sparkles.dispose()
  },[data])
  useFrame(({camera}) => {
    if (!visible) return
    const {x,z} = camera.position
    const d2 = Math.max(0,Math.abs(x-86)-66)**2+Math.max(0,Math.abs(z-(north?130:164))-14)**2
    data.beds.setDrawRange(0,d2<detail*detail ? Infinity : data.simple)
    glints.current.visible = d2<Math.min(70,detail)**2
    if (glints.current.visible) glints.current.position.x = Math.sin(weather.elapsed*1.2)*.13
  })
  return <group visible={visible}>
    <mesh geometry={data.beds} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <mesh ref={glints} geometry={data.sparkles}>
      <meshBasicMaterial vertexColors side={DoubleSide} transparent opacity={.57} depthWrite={false} forceSinglePass />
    </mesh>
  </group>
}

function Flooded({ north, race }: { north: boolean; race: boolean }) {
  const data = useMemo(() => waterBed(north,race), [north,race])
  return <Surface data={data} visible north={north} />
}

function Plot({ north, flood, race }: { north: boolean; flood: boolean; race: boolean }) {
  // Giữ sẵn hàng lúa để ra khỏi cuộc đua không phải tạo lại từng bụi.
  const dry = useMemo(() => paddyBeds(north), [north])
  return <>
    <Surface data={dry} north={north} visible={!flood && !race} />
    <group visible={!flood && !race}>
      <Rice data={dry} visible={!flood && !race} />
    </group>
    {(race || flood) && <Flooded north={north} race={race} />}
  </>
}

export function Paddies() {
  const root = useRef<Group>(null!)
  const race = useGame(s => s.mode === 'race')
  const flood = useGame(s => s.season === 'flood')
  const quality = useGame(s => s.quality)
  const buildings = useMemo(() => details(race), [race])
  const view = useMemo(() => new Frustum(), [])
  const frame = useMemo(() => new Matrix4(), [])
  const bounds = useMemo(() => new Box3(point(15,111,ground-1),point(157,183,ground+13)), [])
  useEffect(() => () => buildings.beds.dispose(), [buildings])
  useFrame(({ camera,scene }) => {
    const {x,z} = camera.position
    const d2 = Math.max(0,Math.abs(x-86)-66)**2 + Math.max(0,Math.abs(z-147)-31)**2
    const far = scene.fog instanceof Fog ? scene.fog.far : 205
    const detail = quality === 'low' ? 33 : quality === 'medium' ? 48 : 89
    root.current.visible = d2 < far*far && (d2<22*22 ||
      view.setFromProjectionMatrix(frame.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)).intersectsBox(bounds))
    buildings.beds.setDrawRange(0,d2 < detail*detail ? Infinity : buildings.simple)
  })
  return <group ref={root} position-y={ground}>
    <Plot north flood={flood} race={race} />
    <Plot north={false} flood={flood} race={false} />
    <mesh geometry={buildings.beds} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <PalmRows race={race} />
  </group>
}
