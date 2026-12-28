import { useMemo } from 'react'
import { Detailed } from '@react-three/drei'
import { BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, SRGBColorSpace, Vector3 } from 'three'

type Point = [number, number, number]
const tau = Math.PI * 2
const gold = '#ffc24f'
const lacquer = '#a03622'

// Gộp các mặt phẳng vào một lưới, lưu màu theo từng đỉnh.
class Facets {
  distant = false
  positions: number[] = []
  colors: number[] = []
  tint = new Color()

  face(color: string, ...points: Point[]) {
    const { r, g, b } = this.tint.set(color)
    for (let i = 2; i < points.length; i++) {
      this.positions.push(...points[0], ...points[i - 1], ...points[i])
      this.colors.push(r, g, b, r, g, b, r, g, b)
    }
  }

  join(color: string, a: Point[], b: Point[]) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length
      this.face(color, a[i], a[j], b[j], b[i])
    }
  }

  box(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    const outline = (v: number): Point[] => [
      [x-w/2, v, z-d/2], [x-w/2, v, z+d/2], [x+w/2, v, z+d/2], [x+w/2, v, z-d/2],
    ]
    const top = outline(y+h/2), bottom = outline(y-h/2)
    this.join(color, top, bottom)
    this.face(color, ...top)
    this.face(color, ...bottom.reverse())
  }

  rod(color: string, a: Point, b: Point, radius: number, end = radius, sides = 6) {
    if (this.distant) sides = 4
    const axis = new Vector3().subVectors(new Vector3(...b), new Vector3(...a)).normalize()
    const u = new Vector3(0, 0, 1)
    if (Math.abs(axis.z) > 0.9) u.set(1, 0, 0)
    u.cross(axis).normalize()
    const v = new Vector3().crossVectors(axis, u)
    const ring = (p: Point, r: number) => Array.from({ length: sides }, (_, i): Point => {
      const t = i * tau / sides
      return new Vector3(...p).addScaledVector(u, r*Math.cos(t)).addScaledVector(v, r*Math.sin(t)).toArray()
    })
    const start = ring(a, radius), finish = ring(b, end)
    this.join(color, start, finish)
    if (this.distant) return
    this.face(color, ...start.reverse())
    this.face(color, ...finish)
  }

  build() {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    geometry.computeVertexNormals()
    return geometry
  }
}

// Hệ tọa độ cục bộ của mỗi mặt tháp.
function side(x: number, index: number) {
  const dx = [1, 0, -1, 0][index], dz = [0, 1, 0, -1][index]
  return (u: number, y: number, d: number): Point => [x+u*dx+d*dz, y, d*dx-u*dz]
}

function roof(mesh: Facets, x: number, y: number, span: number, ridge: number, scale: number) {
  for (let i = 0; i < 4; i++) {
    const at = side(x, i)
    const point = (u: number, t: number, offset = 0): Point => {
      const lift = 1.16*(1-t)**2 + 0.55*t*t*u**4
      return at((span*t + (i%2 ? 0 : ridge))*u, y+scale*(lift+offset), span*t + (i%2 ? ridge : 0))
    }
    const count = (i%2 || !ridge ? 12 : 20) / (mesh.distant ? 2 : 1)
    const rows = mesh.distant ? 2 : 4
    for (let n = 0; n < count; n++) {
      const a = 2*n/count-1, b = 2*(n+1)/count-1
      for (let k = 0; k < rows; k++) {
        const t = k/rows, next = (k+1)/rows
        const tile = n%2 ? '#d55225' : '#ed672c'
        if (k === 0 && (i%2 || !ridge)) {
          mesh.face(tile, point(a,0), point(a,next), point(b,next))
        } else {
          mesh.face(tile, point(a,t), point(a,next), point(b,next), point(b,t))
        }
      }
      mesh.face(gold, point(a,1), point(b,1), point(b,1,-0.085), point(a,1,-0.085))
      mesh.face(lacquer, point(a,1,-0.085), point(b,1,-0.085), point(b,1,-0.21), point(a,1,-0.21))
      mesh.face('#763421', point(a,1,-0.21), point(b,1,-0.21), point(b,0.5,-0.33), point(a,0.5,-0.33))
    }
    for (let k = 0; k < rows; k++) {
      mesh.rod('#ffa02d', point(1,k/rows,0.04), point(1,(k+1)/rows,0.04), 0.078*scale)
    }
    mesh.rod(gold, point(1,1,0.04), point(1,1.085,0.42), 0.1*scale, 0.012)
  }
  if (ridge) {
    mesh.rod(gold, [x-ridge,y+1.18,0], [x+ridge,y+1.18,0], 0.1)
    for (const s of [-1,1]) mesh.rod(gold,[x+s*ridge,y+1.18,0],[x+s*(ridge+0.42),y+1.52,0],0.13,0.025)
  }
}

function pagodaGeometry(distant: boolean) {
  const mesh = new Facets()
  mesh.distant = distant
  mesh.box('#b8956d', 3,-0.88,0, 12.1,2.64,5.66)
  mesh.box('#f3d69f', 3,0.51,0, 12.3,0.16,5.8)
  for (let i = 0; i < 4; i++) mesh.box('#e9c597', 0,0.45-i*0.14,3+i*0.29, 2.65,0.16,0.3)
  for (let i = 0; i < 5; i++) {
    const s = 1-i*0.08, r = 1.66*s, y = 0.6+i*2.3
    mesh.box('#ffebb9',0,y+1.12,0, 2*r,2.28,2*r)
    mesh.box(lacquer,0,y+0.03,0, 2*r+0.42,0.16,2*r+0.42)
    mesh.box('#f9cb74',0,y+0.15,0, 2*r+0.48,0.09,2*r+0.48)
    for (let j = 0; j < 4; j++) {
      const at = side(0,j)
      for (const u of [-r, 0.55*s, -0.55*s]) {
        mesh.rod(lacquer,at(u,y+0.19,r),at(u,y+2.11,r),0.114*s)
        mesh.rod(gold,at(u,y+1.79,r),at(u,y+1.98,r),0.13*s,0.21*s)
      }
      for (const [d, w, color] of [[0.01,0.45,'#d78939'], [0.03,0.36,'#49252a']] as const) {
        const arch = [at(w*s,y+0.2,r+d)]
        for (let k = 0; k <= 8; k += distant ? 4 : 1) {
          const a = k*Math.PI/8
          arch.push(at(w*s*Math.cos(a),y+1.19+w*s*Math.sin(a),r+d))
        }
        mesh.face(color,...arch,at(-w*s,y+0.2,r+d))
      }
      for (const u of [-1,1]) {
        mesh.face('#ae4328',at(u*1.08*s,y+1.45,r+0.02),at((u*1.08+0.2)*s,y+1,r+0.02),
          at(u*1.08*s,y+0.55,r+0.02),at((u*1.08-0.2)*s,y+1,r+0.02))
      }
    }
    roof(mesh,0,y+2.06,2.85*s,0,s)
  }

  const spire = [[12.55,0.45],[12.88,0.65],[13.05,0.32],[13.42,0.43],[13.91,0.22],
    [14,0.37],[14.15,0.18],[14.23,0.29],[14.38,0.15],[15.37,0.02]]
  for (let i = 1; i < spire.length; i++) {
    const [y,r] = spire[i-1], [next, radius] = spire[i]
    mesh.rod(gold,[0,y,0],[0,next,0],r,radius,8)
  }
  mesh.box('#ffe4ae',5.85,2.23,0, 5.4,3.28,2.96)
  for (const z of [-1.93,1.93]) {
    for (let k = -2; k <= 2; k++) {
      const x = 5.85+k*1.32
      mesh.rod(lacquer,[x,0.58,z],[x,2.65,z],0.125)
      mesh.rod(gold,[x,2.42,z],[x,2.68,z],0.14,0.29)
      if (k < 2) mesh.box('#8c2d1f',x+0.66,1.48,z*0.77,0.93,1.79,0.07)
    }
  }
  roof(mesh,5.85,2.76,2.58,1.03,1)
  roof(mesh,5.85,3.9,1.9,1.25,1)
  return mesh.build()
}

export function Pagoda() {
  const levels = useMemo(() => [pagodaGeometry(false), pagodaGeometry(true)], [])
  return <Detailed distances={[0, 68]} hysteresis={0.08}>
    {levels.map(geometry => <mesh key={geometry.uuid} geometry={geometry} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>)}
  </Detailed>
}

function paintSign() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 320
  const ctx = canvas.getContext('2d')!
  const wood = ctx.createLinearGradient(0,0,0,320)
  for (const [t, color] of [[0,'#eaad64'],[0.045,'#985328'],[0.4,'#763818'],[0.88,'#8e4620'],[1,'#4b2313']] as const) {
    wood.addColorStop(t,color)
  }
  ctx.fillStyle = wood
  ctx.fillRect(0,0,1024,320)
  let seed = 73
  function random() {
    seed = (seed*16807)%2147483647
    return seed/2147483647
  }
  for (let i = 0; i < 265; i++) {
    const x = random()*1300-310, y = random()*320, w = random()*630+70
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.bezierCurveTo(x+w*0.3,y+random()*21-10,x+w*0.65,y-12,x+w,y+random()*9)
    ctx.strokeStyle = i%3 ? '#3914082b' : '#ffcf7c2d'
    ctx.lineWidth = 1+random()*4
    ctx.stroke()
  }
  for (const [x,y] of [[259,60],[767,271],[954,184]]) {
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath()
      ctx.ellipse(x,y,16*i,4*i,0.05,0,tau)
      ctx.strokeStyle = '#411a0b70'
      ctx.stroke()
    }
  }

  ctx.shadowColor = '#371709'
  ctx.shadowOffsetY = 6
  ctx.fillStyle = '#ffd160'
  ctx.beginPath()
  for (const [x,y] of [[63,161],[167,81],[165,132],[302,132],[302,188],[165,188],[166,234]]) {
    ctx.lineTo(x,y)
  }
  ctx.fill()
  ctx.fillStyle = '#fff1c7'
  ctx.font = 'bold 166px Georgia, "Times New Roman", serif'
  ctx.textAlign = 'center'
  ctx.fillText('Núi Cấm',633,218,609)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

function postGeometry() {
  const mesh = new Facets()
  mesh.rod('#78401d',[0,-0.65,0],[0,2.39,0],0.162,0.127,8)
  mesh.rod('#c18a4b',[0,2.39,0],[0,2.47,0],0.127,0.061,8)
  for (let i = 0; i < 8; i++) {
    const x = Math.sin(i*2.4)*0.113
    mesh.face(i%2 ? '#96562e' : '#572811', [x,0.05+i*0.07,0.132], [x+0.016,0.44+i*0.04,0.139], [x,1.11,0.125])
  }
  for (const y of [1.29,2.16]) {
    for (let k = 0; k < 4; k++) {
      const a = y+0.043*k
      mesh.rod(k%2 ? '#d79a53' : '#f2c479',[0,a,0],[0,a+0.042,0],0.17,0.16,10)
    }
  }
  mesh.rod('#bd281d',[0,1.14,0],[0,1.26,0],0.168,0.16,8)
  mesh.rod('#fa4727',[0.1,1.19,0.1],[0.22,1.21,0.12],0.077,0.05)
  mesh.face('#e3381b',[0.15,1.2,0.1],[0.24,1.18,0.09],[0.34,0.91,0.18],[0.24,0.94,0.19])
  mesh.face('#bf1e11',[0.24,0.94,0.19],[0.34,0.91,0.18],[0.3,0.61,0.15],[0.21,0.71,0.15])
  mesh.face('#fd5035',[0.16,1.17,0.09],[0.2,1.23,0.1],[0.58,1.01,0.03],[0.51,0.91,0.02])
  return mesh.build()
}

function boardGeometry() {
  const mesh = new Facets()
  const corners = [[-1.025,-0.27],[-0.97,-0.32],[0.96,-0.32],[1.025,-0.25],[1.025,0.28],
    [0.99,0.32],[-0.98,0.32],[-1.025,0.25]]
  const face = corners.map(([x,y]): Point => [x,y,0.075])
  const back = corners.map(([x,y]): Point => [x,y,-0.075])
  mesh.join('#985729',back,face)
  mesh.face('#754019',...back.reverse())
  for (const x of [-0.914,0.914]) {
    for (const y of [-0.224,0.224]) {
      mesh.rod('#422614',[x,y,0.073],[x,y,0.086],0.036)
      mesh.rod('#c79043',[x,y,0.086],[x,y,0.098],0.029,0.021)
    }
  }
  const front = new Facets()
  front.face('#ffffff',...face)
  const surface = front.build()
  const uv: number[] = []
  for (let i = 0; i < front.positions.length; i+=3) {
    uv.push(front.positions[i]/2.05+0.5, front.positions[i+1]/0.64+0.5)
  }
  surface.setAttribute('uv',new Float32BufferAttribute(uv,2))
  return { board: mesh.build(), surface, map: paintSign() }
}

export function Waypost() {
  const post = useMemo(postGeometry, [])
  const { board, surface, map } = useMemo(boardGeometry, [])
  return <group>
    <mesh geometry={post} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>
    <group position={[0,1.81,0.21]} rotation-z={0.036}>
      <mesh geometry={board} castShadow receiveShadow>
        <meshLambertMaterial vertexColors side={DoubleSide} />
      </mesh>
      <mesh geometry={surface} receiveShadow>
        <meshLambertMaterial map={map} />
      </mesh>
    </group>
  </group>
}
