import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, Vector3 as V } from 'three'
import { Batch } from './Flora'

export type RelicKind = 'leaf' | 'pencil' | 'goldFlower' | 'flower' | 'feather' | 'boat' | 'compass' | 'shell' | 'page'

const tau = Math.PI * 2
const polar = (a: number, r = 1, z = 0) => new V(Math.cos(a)*r, Math.sin(a)*r, z)
const gold = new Color('#ffc152'), cream = new Color('#fff2bf'), copper = new Color('#984821')
const red = new Color('#d82824'), ink = new Color('#553b30')

// Ghép các mảng màu và nét trang trí thành một lưới cho mỗi loại kỷ vật.
function line(g: Batch, color: Color, radius: number, ...points: V[]) {
  for (let i = 1; i < points.length; i++) g.stem(points[i-1], points[i], radius, radius, color, 4)
}

function leaf(g: Batch, feather: boolean) {
  const palette = (feather ? [0x19488c, 0x258bd4, 0x40ddf9, 0xa0f5ff]
    : [0x126146, 0x279a4a, 0x85cb43, 0xc4ed61]).map(c => new Color(c))
  const center = (t: number) => new V(20*t - 11 + (feather ? -8 : 4)*Math.sin(t*Math.PI), -31+80*t, 4)
  const edge = (t: number, s: number) => {
    const width = (feather ? 14+s*3 : 25) * Math.max(0,Math.sin(Math.PI*t))**.72
    return center(t).add(new V(s*width, -s*width*.22, -width*.32))
  }
  line(g, feather ? cream : gold, 1.9, new V(-18,-47,5), center(0))
  const count = feather ? 11 : 6
  for (let i = 0; i < count; i++) {
    const t = i/count, u = (i+1)/count
    const a = center(t), b = center(u)
    line(g, cream, 1.5-t, a, b)
    for (const s of [-1,1]) {
      const c = edge(t,s), d = edge(u,s)
      if (feather && i > 0 && (i + s) % 3 === 0) c.lerp(a,.57)
      const shade = s < 0 ? 2 : 0
      if (i > 0) g.face(a,c,d,palette[shade],1 + .08*(i%2))
      if (i < count-1) g.face(a,d,b,palette[shade+1],1 - .09*(i%2))
      if (!feather && i < count-1 && i > 0) {
        line(g, palette[3], .7, a.clone().add(new V(0,0,.9)), d.lerp(a,.12).add(new V(0,0,.9)))
      }
    }
  }
}

function pencil(g: Batch) {
  const shaft = (a: number, b: number, lower: number, upper: number, color: Color) =>
    g.stem(new V(0,a,0), new V(0,b,0), lower, upper, color)
  shaft(-50,-44,.1,2.7,ink)
  shaft(-44,-29,2.7,8,new Color('#ffd190'))
  shaft(-29,31,8,8,red)
  shaft(31,34,8.8,8.8,gold)
  shaft(34,40,8,8,copper)
  shaft(35,39,8.3,8.3,gold)
  shaft(40,49,7.9,7.9,new Color('#ff8e8a'))
  shaft(49,50,7.9,.1,new Color('#ffb1a5'))
  line(g, cream, .85, new V(-3,-27,7.1), new V(-3,29,7.1))
  for (let i=0; i<3; i++) shaft(15+i*4,16.5+i*4,8.25,8.25,gold)
}

function flower(g: Batch, yellow=false) {
  const dark = new Color(yellow ? '#d0710f' : '#b01b54')
  const blush = new Color(yellow ? '#ffbb15' : '#ff6796')
  const pale = new Color(yellow ? '#ffeb75' : '#ffcacc')
  for (let i=0; i<12; i++) {
    const angle = tau*i/6 + (i>=6 ? tau/12 : 0)
    const len = i>=6 ? 32 : 48
    const base = new V(0,0,i>=6 ? 6 : -1), ridge = polar(angle,len*.61,base.z+6)
    const tip = polar(angle,len,base.z+11)
    for (const s of [-1,1]) {
      const wing = polar(angle+s*.49,len*.7,base.z+2)
      g.face(base,ridge,wing,i>=6 ? blush : dark)
      g.face(wing,ridge,tip,s===1 || i>=6 ? pale : blush)
    }
  }
  g.stem(new V(0,0,6),new V(0,0,16),13,11,gold,10)
  for (let i=0; i<10; i++) g.face(polar(tau*i/10,11,16),polar(tau*(i+1)/10,11,16),new V(0,0,21),i%2 ? gold : cream)
}

function boat(g: Batch) {
  const white = new Color('#fffcea'), sky = new Color('#7ed0ea'), blue = new Color('#33689a')
  const tip = new V(0,27,0)
  for (const s of [-1,1]) {
    const nose = new V(50*s,8,0), keel = new V(27*s,-20,1)
    for (const h of [-1,1]) {
      const seam = new V(0,-6,17*h)
      g.face(tip,new V(27*s,0,0),seam,s<0 ? white : sky)
      g.face(nose,seam,new V(0,-20,12*h),s<0 ? sky : white)
      g.face(nose,keel,new V(0,-20,12*h),s<0 ? blue : sky)
      line(g,blue,.85,nose,seam)
    }
    g.face(nose,new V(0,-20,12),new V(0,-20,-12),blue)
  }
  line(g,red,1.4,new V(-9,-12,16),new V(0,-15,16),new V(9,-12,16))
}

function compass(g: Batch) {
  const face = new Color('#123c48')
  g.stem(new V(0,0,-7),new V(0,0,5),41,43,copper,24)
  g.stem(new V(0,0,5),new V(0,0,9),43,40,gold,24)
  for (let i=0; i<24; i++) {
    const angle = tau*i/24
    const a = polar(angle,40,9), b = polar(angle+tau/24,40,9)
    const c = polar(angle,35,9), d = polar(angle+tau/24,35,9)
    g.face(a,b,c,cream)
    g.face(b,d,c,gold)
    g.face(c,d,new V(0,0,9),face)
    g.face(polar(angle-.05,33,10),polar(angle+.05,33,10),polar(angle,i%6===0 ? 19 : 28,10),gold)
  }
  const east = polar(-.45,8,11), west = polar(Math.PI-.45,8,11)
  for (const s of [-1,1]) {
    const tip = polar(Math.PI/2-.45,31*s,11), pin = new V(0,0,17)
    g.face(tip,pin,east,s===1 ? red : cream)
    g.face(tip,pin,west,s===1 ? red : cream,.63)
  }
  g.stem(new V(0,0,14),new V(0,0,18),5,4,gold,10)
  g.stem(new V(0,0,18),new V(0,0,19),4,.1,cream,10)
  for (let i=0; i<12; i++) {
    const loop = (a: number) => polar(a,8).add(new V(0,47,0))
    line(g,gold,2.6,loop(i*tau/12),loop((i+1)*tau/12))
  }
}

// Vỏ xoắn ốc nở dần. Ở miệng vỏ, đoạn cuối cong về phía người xem.
function shell(g: Batch) {
  const colors = [0xfeb980,0xffdc9f,0xb95428,0xf09c61,0xffebb0].map(c=>new Color(c))
  const ring = (n: number, k: number) => {
    const t = (n-48)*tau/22, angle = t-1.24, radius = 32*Math.exp(.17*t)
    const arc = tau*k/10, bend = Math.max(0,n-44)/4
    return polar(angle,radius*(1+.5*Math.cos(arc)),radius*(.5*Math.sin(arc)+.25*bend*bend))
      .addScaledVector(polar(angle+Math.PI/2),-radius*.42*bend*Math.sin(arc))
  }
  for (let n=0; n<48; n++) for (let k=0; k<10; k++) {
    const a = ring(n,k), b = ring(n+1,k), c = ring(n+1,k+1), d = ring(n,k+1)
    const color = n%5===0 ? copper : colors[k%5]
    g.face(a,b,c,color)
    g.face(a,c,d,color)
    if (n===47) {
      line(g,cream,2.2,b,c)
      g.face(b,c,polar(-1.42,31,3),ink)
    }
  }
}

function page(g: Batch) {
  const paper = new Color('#ffdc93')
  const quad = (x: number, y: number, w: number, h: number, z: number, color: Color) => {
    const a = new V(x,y,z), b = new V(x+w,y,z), c = new V(x+w,y+h,z), d = new V(x,y+h,z)
    g.face(a,b,c,color)
    g.face(c,d,a,color)
  }
  quad(-38,-47,73,92,-4,copper)
  quad(-36,-44,73,92,-2,paper)
  quad(-32,-40,65,84,0,cream)
  g.face(new V(15,44,1),new V(33,26,1),new V(15,26,3),gold)
  line(g,copper,1.3,new V(-24,33,1), new V(-12,33,1))
  for (let row=0; row<4; row++) {
    const y = 19-8*row
    for (let j=0; j<(row===3 ? 3 : 5); j++) {
      const x = -24+10*j
      line(g,ink,.98,new V(x,y,1),new V(x+4,y+2+(row+j)%3,1),new V(x+5,y,1),new V(x+9,y+1,1))
    }
  }
  for (const y of [-20,-16]) line(g,red,2,new V(-38,y,3),new V(37,y+4,3))
  const knot = new V(9,-15,7)
  for (const s of [-1,1]) {
    line(g,red,2.2,knot,new V(9+13*s,-9,8),new V(9+15*s,-17,8),knot)
    line(g,red,2.5,knot,new V(9+4*s,-25,8),new V(9+10*s,-33+5*s,7))
  }
  g.stem(new V(9,-15,7),new V(9,-15,11),4,.2,gold)
}

const models: Partial<Record<RelicKind,BufferGeometry>> = {}
function model(kind: RelicKind) {
  if (models[kind]) return models[kind]
  const g = new Batch()
  if (kind==='leaf' || kind==='feather') leaf(g,kind==='feather')
  else if (kind==='goldFlower') flower(g,true)
  else ({ pencil, flower, boat, compass, shell, page })[kind](g)
  const geometry = g.geometry()
  geometry.rotateZ(kind==='pencil' ? -.56 : kind==='leaf' ? -.37 : kind==='page' ? .11 : 0)
  geometry.center()
  geometry.computeBoundingBox()
  const size = geometry.boundingBox!.getSize(new V())
  const span = kind==='page' ? .515 : kind==='leaf' || kind==='pencil' ? .43 : .47
  const scale = span / Math.max(size.x,size.y)
  geometry.scale(scale,scale,scale)
  models[kind] = geometry
  return geometry
}

// Một lớp màu đỉnh trong suốt tạo cả quầng sáng lẫn các đốm sao bốn cánh.
function makeGlow(rare: boolean) {
  const geometry = new BufferGeometry(), positions: number[] = [], colors: number[] = []
  const vertex = (p: V, color: Color, alpha: number) => {
    positions.push(p.x,p.y,p.z)
    colors.push(color.r,color.g,color.b,alpha)
  }
  for (let i=0; i<48; i++) {
    const a=tau*i/48, b=tau*(i+1)/48
    vertex(new V(),gold,.81)
    vertex(polar(a,.51),gold,0)
    vertex(polar(b,.51),gold,0)
    if (rare) {
      vertex(polar(a,.356),cream,.87)
      vertex(polar(b,.351),cream,.87)
      vertex(polar(a,.345),gold,.55)
    }
  }
  for (let i=0; i<(rare ? 9 : 6); i++) {
    const center = polar(i*2.4,.3+.027*(i%4))
    const tip = (k:number) => polar(k*tau/8, (k%2 ? .009 : .035)*(1-.18*(i%3))).add(center)
    for (let j=0; j<8; j++) {
      vertex(center,cream,1)
      vertex(tip(j),cream,.96)
      vertex(tip(j+1),gold,.92)
    }
  }
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,4))
  return geometry
}
const glow = makeGlow(false), rareGlow = makeGlow(true)

export function Keepsake({ kind }: { kind: RelicKind }) {
  const root = useRef<Group>(null!), body = useRef<Mesh>(null!), light = useRef<Mesh>(null!)
  const rare = kind==='page'
  useFrame(({ camera, clock }) => {
    if (!root.current.parent?.visible) return
    const t = clock.elapsedTime + kind.charCodeAt(1)
    root.current.position.y = .85 + .055*Math.sin(t*2.4)
    // Giữ mặt chính dễ thấy khi người chơi đi vòng qua kỷ vật.
    root.current.quaternion.copy(camera.quaternion)
    body.current.rotation.set(.12*Math.sin(t),.46*Math.sin(t*1.23),.065*Math.cos(t))
    light.current.rotation.z = t*.46
    light.current.scale.setScalar(1+.085*Math.sin(t*3.3))
  })
  return <group ref={root} position-y={.85}>
    <mesh ref={body} geometry={model(kind)}>
      <meshLambertMaterial vertexColors side={DoubleSide} emissive="#301c08" />
    </mesh>
    <mesh ref={light} geometry={rare ? rareGlow : glow} position-z={-.17}>
      <meshBasicMaterial vertexColors transparent depthWrite={false} />
    </mesh>
  </group>
}
