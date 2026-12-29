import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, Mesh, Quaternion,
  SphereGeometry, Vector3,
} from 'three'

type Role = 'monk' | 'herbalist' | 'sugar' | 'boat'
type Point = [number, number, number]
type Ring = [y: number, radiusX: number, radiusZ: number, z?: number, x?: number]
const tau = 2 * Math.PI
const dark = '#37252a'
const gold = '#ffcb68'
const colors = {
  monk:      { skin: '#db9462', cloth: '#b45528', trim: '#e28a37', hair: '#614439', phase: .3 },
  herbalist: { skin: '#dc9267', cloth: '#644073', trim: '#d585a4', hair: '#42313b', phase: 2.4 },
  sugar:     { skin: '#e89b6b', cloth: '#f6c46c', trim: '#a54238', hair: '#34262a', phase: 5.7 },
  boat:      { skin: '#c27a4e', cloth: '#286677', trim: '#5a9c9d', hair: '#393135', phase: 4.1 },
}

// Mỗi người chỉ cần ba lưới, các nếp áo và đạo cụ dùng chung màu đỉnh.
class Shape {
  positions: number[] = []
  colors: number[] = []

  private surface(tint: string, shape: BufferGeometry) {
    const p = shape.getAttribute('position'), c = new Color(tint)
    const index = shape.getIndex()
    for (let i = 0; i < (index?.count ?? p.count); i++) {
      const j = index ? index.getX(i) : i
      this.positions.push(p.getX(j), p.getY(j), p.getZ(j))
      this.colors.push(c.r, c.g, c.b)
    }
    shape.dispose()
  }

  oval(tint: string, center: Point, size: Point, n = 8, tilt = 0) {
    this.surface(tint, new SphereGeometry(1, n, 6).scale(...size).rotateZ(tilt).translate(...center))
  }

  stem(tint: string, a: Point, b: Point, r: number, end = r, n = 8) {
    const dir = new Vector3(...b).sub(new Vector3(...a))
    const axis = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.clone().normalize())
    const p = new Vector3(...a).addScaledVector(dir, .5)
    this.surface(tint, new CylinderGeometry(end, r, dir.length(), n).applyQuaternion(axis).translate(p.x, p.y, p.z))
  }

  rings(tint: string, sections: Ring[], n = 12) {
    const c = new Color(tint)
    const circles = sections.map(([y, rx, rz, z = 0, x = 0]) =>
      Array.from({length: n}, (_, i): Point => {
        const a = tau * i / n
        return [x + rx * Math.cos(a), y, z + rz * Math.sin(a)]
      }))
    const tri = (a: Point, b: Point, d: Point) => {
      this.positions.push(...a, ...b, ...d)
      for (let i = 0; i < 3; i++) this.colors.push(c.r, c.g, c.b)
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      for (let k = 1; k < circles.length; k++) {
        const a = circles[k - 1], b = circles[k]
        tri(a[i], b[i], a[j])
        tri(a[j], b[i], b[j])
      }
      const bottom = circles[0], top = circles[circles.length - 1]
      if (i && j) {
        tri(bottom[0], bottom[i], bottom[j])
        tri(top[0], top[j], top[i])
      }
    }
  }

  geometry(pivot = 0) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.positions), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.colors), 3))
    g.translate(0, -pivot, 0)
    g.computeVertexNormals()
    return g
  }
}

function portrait(role: Role) {
  const head = new Shape()
  const { skin, hair } = colors[role]
  const woman = role === 'herbalist' || role === 'sugar'
  head.oval(skin, [0, .164, 0], [.175, .195, .172], 16)
  head.oval(skin, [0, .105, -.171], [.021, .023, .017])
  for (const side of [-1, 1]) {
    head.oval(skin, [.166*side, .116, .005], [.032, .051, .035])
    head.stem(hair, [.039*side, .186, -.168], [.1*side, .181, -.142], .011, .007)
    head.oval(dark, [.066*side, .141, -.159], [.015, .022, .011])
    head.oval('#fff3d5', [.063*side, .149, -.169], [.005, .006, .004], 5)
    head.stem('#853f30', [0, .062, -.141], [.035*side, .073, -.145], .005, .004)
    if (woman) {
      head.oval('#dc7957', [.103*side, .102, -.128], [.027, .012, .011])
      head.oval(gold, [.176*side, .077, -.011], [.012, .015, .012])
    }
    if (role === 'boat') {
      head.oval(hair, [.035*side, .082, -.149], [.044, .011, .011], 8, -.16*side)
    }
  }
  if (role === 'monk') return head.geometry()

  head.oval(hair, [0,.184,.065], [.193,.196,.153], 14)
  for (const s of [-1, 1]) {
    head.oval(hair, [.147*s,.191,-.065], [.042,.117,.054], 8, -.21*s)
    head.oval(hair, [.083*s,.28,-.07], [.106,.083,.092], 10, -.44*s)
  }
  if (role === 'sugar') {
    head.oval(hair, [0,.347,.132], [.099,.091,.098], 10)
    head.rings('#9b3e34', [[.271,.191,.201,.031],[.309,.183,.185,.036]], 16)
    head.rings('#f4ae70', [[.279,.192,.201,.031],[.287,.191,.2,.031]], 16)
    head.oval('#d96244', [-.159,.31,-.06], [.049,.03,.039])
    head.oval('#df794a', [-.193,.288,-.033], [.029,.046,.028], 8, -.6)
  } else if (role === 'herbalist') {
    head.oval(hair, [0,.082,.166], [.105,.101,.085])
    const brim = .264
    head.rings('#8a4927', [[brim-.014,.408,.408],[brim,.412,.412]], 28)
    head.rings('#ecc67b', [[brim,.412,.412],[.5,.017,.017]], 28)
    for (const r of [.1,.22,.34,.392]) {
      const h = brim + (.412-r)*.598
      head.rings('#d99a52', [[h,r+.002,r+.002],[h+.005,r-.005,r-.005]], 28)
    }
    for (const s of [-1,1]) {
      head.stem('#883557', [.24*s,.257,-.026], [.105*s,.008,-.083], .011)
      head.stem('#883557', [.105*s,.008,-.083], [0,-.027,-.097], .011)
    }
  } else {
    head.rings('#d79846', [[.235,.329,.34],[.264,.324,.33],[.286,.21,.21],[.417,.184,.18],[.445,.155,.152]], 20)
    head.rings('#604339', [[.279,.216,.216],[.319,.21,.208]], 20)
    head.rings('#efbd65', [[.24,.331,.341],[.251,.33,.338]], 20)
  }
  return head.geometry()
}

function lowerBody(role: Role) {
  const { skin, cloth } = colors[role]
  const lower = new Shape()
  for (const s of [-1,1]) {
    const x = s*.116, z = s*.034
    lower.oval('#49302a', [x,.027,z-.035], [.098,.027,.163], 10)
    lower.oval(skin, [x,.056,z-.035], [.089,.044,.152], 10)
    lower.oval('#79482f', [x,.073,z-.078], [.096,.037,.046])
    lower.stem(skin, [x,.067,z], [x,.22,z], .061)
    if (role !== 'monk') {
      lower.rings(role === 'boat' ? '#2c4456' : '#303042', [
        [.132,.106,.113,z,x],[.392,.097,.112,z*.65,x],[.744,.122,.133,0,x*.86],[.826,.118,.144,0,x*.81],
      ])
    }
  }
  if (role === 'monk') {
    lower.rings('#89411e', [[.131,.293,.207],[.42,.26,.174],[.888,.217,.153]], 16)
    lower.rings(cloth, [[.214,.286,.21],[.485,.268,.193],[.865,.222,.155]], 16)
    for (const s of [-1, 0, 1])
      lower.stem('#a84d21', [s*.15,.223,-.189 + .017*Math.abs(s)], [s*.086,.84,-.148], .017, .009)
  }
  return lower.geometry()
}

// Giỏ tre đan cầm trước người, lá xòe quanh miệng giỏ.
function basket(body: Shape) {
  const z = -.35
  body.rings('#965028', [[.785,.136,.103,z],[.819,.174,.128,z],[1.018,.219,.163,z]], 16)
  for (let i = 0; i < 7; i++) {
    const y = .827 + .03*i, rx = .179+i*.0069, rz = .132+i*.0054
    body.rings(i%2 ? '#d48939' : '#e49e47', [[y,rx,rz,z],[y+.019,rx+.004,rz+.004,z]],16)
  }
  for (let i = 0; i < 16; i++) {
    const c = Math.cos(tau*i/16), s = Math.sin(tau*i/16)
    body.stem('#f6b95d', [.17*c,.813,z+.128*s], [.217*c,1.025,z+.163*s], .006)
  }
  body.rings('#794425', [[1.022,.228,.175,z],[1.047,.226,.173,z]],16)
  for (let i = 0; i < 13; i++) {
    const a = tau*i/13, x = Math.sin(a), y = 1.119 + .048*Math.cos(i*5)
    const b = z + .096*Math.cos(a)
    body.stem('#70872e', [.064*x,1.023,z], [.18*x,y,b], .007)
    body.oval(['#4f893e','#9eb942','#3f722f'][i%3], [.142*x,y,b], [.037,.116,.029], 6, -.84*x)
    if (i%4 === 2) body.oval('#ffca52', [.184*x,y+.054,b], [.03,.029,.032], 6)
  }
}

function upperBody(role: Role) {
  const body = new Shape()
  const { skin, cloth, trim } = colors[role]
  const monk = role === 'monk'
  body.stem(skin,[0,1.206,0],[0,1.396,0],.088)
  body.rings(cloth, [
    [.692,.238,.169],[.882,.207,.152],[1.072,.213,.153],[1.203,.246,.141],[1.263,.208,.126],[1.294,.106,.093],
  ], 16)
  if (monk) {
    body.rings(trim, [[1.195,.234,.153],[1.255,.201,.156],[1.311,.121,.102]], 16)
    body.stem('#9b461f', [-.166,1.252,-.092],[.128,1.043,-.125],.036)
    body.stem(trim, [-.18,1.226,-.095],[.124,.999,-.132],.035)
    body.rings('#98401d', [[.83,.226,.167],[.918,.223,.165]])
  } else {
    for (let i = 0; i < 5; i++)
      body.oval(gold,[0,.914 + .074*i,-.152],[.012,.012,.009],6)
    body.rings(trim, [[1.246,.133,.124],[1.304,.128,.11]])
    if (role === 'herbalist') {
      body.rings('#318476', [[.81,.23,.169],[.921,.216,.158]])
      body.rings('#87c68c', [[.846,.228,.168],[.861,.227,.167]])
      basket(body)
    } else if (role === 'sugar') {
      body.rings(trim, [[.59,.254,.184],[.91,.216,.163]])
      body.rings('#e2774a', [[.63,.255,.185],[.659,.252,.184],[.67,.251,.183]])
      for (const s of [-1,1])
        body.stem(trim,[s*.165,1.25,-.091],[s*.09,1.082,-.138],.022)
      body.rings('#ae4937', [[.884,.19,.043,-.132],[1.128,.118,.032,-.135]])
      // Muôi gỗ có bầu tròn và cán dài.
      body.stem('#7c3b1f',[.213,.857,-.303],[.376,1.294,-.337],.021,.016)
      body.oval('#b26a32',[.384,1.315,-.337],[.074,.096,.038],10,-.35)
      body.oval('#70341e',[.385,1.323,-.359],[.058,.074,.023],10,-.35)
    } else {
      body.rings('#f5dca1',[[1.233,.167,.16],[1.27,.183,.168],[1.316,.129,.117]])
      body.stem('#f0d79f',[-.116,1.267,-.128],[-.128,.945,-.15],.046)
      for (let i=0; i<4; i++)
        body.stem('#2a4c50',[-.127,.965+i*.063,-.15],[-.126,.982+i*.063,-.15],.048)
      // Mái chèo dựng sát chân, tay giữ ngay giữa cán.
      body.stem('#824125',[.365,.184,-.231],[.365,1.511,-.231],.023)
      body.stem('#b1743e',[.304,1.511,-.231],[.426,1.511,-.231],.024)
      body.rings('#c57d3e', [
        [.019,.068,.021,-.231,.365],[.082,.094,.023,-.231,.365],
        [.342,.082,.028,-.231,.365],[.453,.024,.023,-.231,.365],
      ])
      body.stem('#945129',[.365,.028,-.253],[.365,.41,-.253],.007)
    }
  }

  for (const s of [-1,1]) {
    const shoulder: Point = [s*.214,1.203,.004]
    const elbow: Point = [s*.285,.96,-.025]
    let hand: Point
    if (monk) hand = [s*.043,1.008+s*.026,-.213]
    else if (role === 'herbalist') hand = [s*.192,.949,-.318]
    else if (role === 'boat' && s === 1) hand = [.365,1.102,-.231]
    else if (role === 'sugar' && s === 1) hand = [.261,.991,-.31]
    else hand = [-.252,.696,-.106]
    body.oval(cloth,shoulder,[.091,.094,.099])
    body.stem(cloth,shoulder,elbow,.089,monk ? .11 : .077)
    body.oval(cloth,elbow,monk ? [.112,.118,.115] : [.079,.082,.08])
    const cuff = elbow.map((v,i) => v + (hand[i]-v)*(monk ? .77 : .25)) as Point
    body.stem(cloth,elbow,cuff,monk ? .113 : .081,monk ? .103 : .079)
    if (!monk) body.oval(trim,cuff,[.081,.045,.084])
    body.stem(skin,cuff,hand,.064,.043)
    body.oval(skin,hand,monk ? [.087,.047,.044] : [.058,.074,.057])
    body.oval(skin,[hand[0]-s*.04,hand[1]+.018,hand[2]-.022],[.028,.036,.03])
  }
  return body.geometry(.78)
}

export function Local({ role }: { role: Role }) {
  const [legs, torso, face] = useMemo(() => [lowerBody(role), upperBody(role), portrait(role)], [role])
  const chest = useRef<Group>(null!)
  const head = useRef<Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + colors[role].phase
    chest.current.rotation.x = .012 * Math.sin(t*1.8)
    head.current.rotation.y = .105 * Math.sin(t*.92)
    head.current.rotation.x = -.045 + .04 * Math.sin(t*1.8+.7)
  })
  return <group>
    <mesh geometry={legs} castShadow receiveShadow><meshStandardMaterial vertexColors /></mesh>
    <group ref={chest} position-y={.78}>
      <mesh geometry={torso} castShadow receiveShadow><meshStandardMaterial vertexColors /></mesh>
      <mesh ref={head} geometry={face} position-y={.54} castShadow receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
    </group>
  </group>
}
