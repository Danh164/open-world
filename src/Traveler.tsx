import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, InstancedMesh,
  MathUtils, Matrix4, Mesh, MeshStandardMaterial, Object3D, Quaternion, Sphere, SphereGeometry, Vector3,
} from 'three'
import { fishingPose } from './angling'
import { createChorePose } from './ChorePose'
import { choreMotion } from './chores'
import { useGame } from './game'
import { newOutfit, wardrobe, type Outfit } from './outfit'
import { weather } from './weather'

type Motion = {
  speed: number; grounded: boolean; vertical: number; paused: boolean
  sit?: number; seatHeight?: number; rest?: number; visibility?:number
  swim?: number; stroke?: number
}
type Point = [number, number, number]
type Section = [height: number, width: number, depth: number, z?: number, x?: number]
const TAU = Math.PI * 2
const skin = '#eaa070', leather = '#743c27', brass = '#ffd17c', hair = '#30232a'

// Gộp mọi chi tiết cùng chuyển động vào một lưới, dùng chung vật liệu tô màu đỉnh.
export class Part {
  private xyz: number[] = []
  private rgb: number[] = []

  get vertexCount() { return this.xyz.length/3 }

  add(color: string, shape: BufferGeometry, [x, y, z]: Point = [0,0,0]) {
    shape.translate(x, y, z)
    const p = shape.getAttribute('position')
    const c = new Color(color)
    for (let i = 0; i < (shape.index?.count ?? p.count); i++) {
      const j = shape.index?.getX(i) ?? i
      this.xyz.push(p.getX(j), p.getY(j), p.getZ(j))
      this.rgb.push(c.r, c.g, c.b)
    }
    shape.dispose()
  }

  box(color: string, center: Point, size: Point) {
    this.add(color, new BoxGeometry(...size), center)
  }

  quad(color: string, a: Point, b: Point, c: Point, d: Point) {
    const { r, g, b: blue } = new Color(color)
    this.xyz.push(...a, ...b, ...c, ...a, ...c, ...d)
    for (let i = 0; i < 6; i++) this.rgb.push(r, g, blue)
  }

  oval(color: string, center: Point, radii: Point, n = 8) {
    this.add(color, new SphereGeometry(1, n, 6).scale(...radii), center)
  }

  rod(color: string, a: Point, b: Point, radius: number, n = 7) {
    const start = new Vector3(...a)
    const dir = new Vector3(...b).sub(start)
    const mid = start.addScaledVector(dir, .5)
    const shape = new CylinderGeometry(radius, radius, dir.length(), n)
    shape.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize()))
    this.add(color, shape, [mid.x, mid.y, mid.z])
  }

  // Các lát cắt đi từ đáy lên đỉnh. Số mũ nhỏ tạo tiết diện chữ nhật bo góc.
  loft(color: string, sections: Section[], n = 10, exponent = 1) {
    const c = new Color(color)
    const round = (x: number) => Math.sign(x) * Math.abs(x) ** exponent
    const rings = sections.map(([y, w, d, z = 0, x = 0]) =>
      Array.from({ length: n }, (_, i): Point => {
        const a = TAU * (i + .5) / n
        return [x + w * round(Math.cos(a)), y, z + d * round(Math.sin(a))]
      }))
    const tri = (a: Point, b: Point, d: Point) => {
      this.xyz.push(...a, ...b, ...d)
      for (let i = 0; i < 3; i++) this.rgb.push(c.r, c.g, c.b)
    }
    const bottom = rings[0], top = rings[rings.length - 1]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      for (let k = 1; k < rings.length; k++) {
        const a = rings[k - 1], b = rings[k]
        tri(a[i], b[i], a[j])
        tri(a[j], b[i], b[j])
      }
      if (i > 0 && j > 0) {
        tri(bottom[0], bottom[i], bottom[j])
        tri(top[0], top[j], top[i])
      }
    }
  }

  geometry() {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.xyz), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.rgb), 3))
    g.computeVertexNormals()
    return g
  }

  mesh(material: MeshStandardMaterial, parent: Object3D, pos: Point) {
    const mesh = new Mesh(this.geometry(), material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(...pos)
    parent.add(mesh)
    return mesh
  }
}

export function joint(x: number, y: number, z: number) {
  const node = new Object3D()
  node.position.set(x,y,z)
  return node
}

// Dùng chung một lưới cho hai bộ phận giống nhau. Bán kính tính trong
// hệ trục của nhóm cha và bao cả hai bộ phận ở mọi tư thế.
export function pair(parent: Object3D, geometry: BufferGeometry, material: MeshStandardMaterial, radius: number) {
  const batch = new InstancedMesh(geometry, material, 2)
  batch.instanceMatrix.setUsage(DynamicDrawUsage)
  batch.boundingSphere = new Sphere(new Vector3(),radius)
  batch.castShadow = batch.receiveShadow = true
  parent.add(batch)
  const transform = new Matrix4()
  return (i: number, node: Object3D, base?: Matrix4) => {
    node.updateMatrix()
    const pose = base ? transform.multiplyMatrices(base,node.matrix) : node.matrix
    batch.setMatrixAt(i,pose)
    batch.instanceMatrix.needsUpdate = true
    return pose
  }
}

function faceAndHat(helmet: boolean, hat: number) {
  const head = new Part()
  head.oval(skin, [0, .145, -.022], [.165, .183, .16], 14)
  head.oval(hair, [0, .162, .044], [.184, .19, .153], 12)
  head.oval('#dc875e', [0, .102, -.174], [.022, .022, .018])
  head.oval('#903b34', [0, .063, -.161], [.028, .006, .006])
  for (const s of [-1, 1]) {
    head.oval(skin, [.161*s, .125, 0], [.028, .05, .034])
    head.oval(hair, [.144*s, .199, -.077], [.041, .104, .049])
    head.oval('#38202a', [.068*s, .133, -.166], [.016, .026, .012])
    head.oval('#fff2df', [.066*s, .143, -.176], [.005, .006, .004])
    head.oval('#ed8464', [.092*s, .095, -.148], [.026, .012, .008])
    head.rod(hair, [.046*s, .179, -.171], [.096*s, .181, -.148], .008)
    if (!helmet && hat!==0) continue
    const strap = helmet ? '#3a2930' : '#973336'
    head.rod(strap, [(helmet ? .202 : .215)*s, helmet ? .135 : .235, -.02], [.094*s, .007, -.074], helmet ? .016 : .011)
    head.rod(strap, [.094*s, .007, -.074], [0, -.012, -.09], helmet ? .016 : .011)
  }
  for (let i = -2; i <= 2; i++) {
    head.oval('#39272a', [i*.06, .077 + Math.abs(i)*.012, .135 - i*i*.012], [.052, .089, .047])
  }

  if (helmet) {
    head.loft('#283b37', [[.162,.222,.233,.014],[.213,.23,.239,.014]], 16)
    head.loft('#167069', [[.197,.23,.243,.014],[.267,.219,.236,.016],
      [.343,.176,.193,.013],[.39,.101,.126,.012],[.407,.047,.065]], 16)
    head.loft('#ffcf78', [[.223,.231,.244,.014],[.239,.229,.244,.014]], 16)
    head.oval('#134841', [0,.204,-.187], [.213,.019,.117], 14)
    for (const s of [-1,1]) {
      head.oval('#25433f', [.188*s,.14,.012], [.036,.083,.093])
      head.oval(brass, [.223*s,.153,-.018], [.008,.023,.023])
    }
    return head
  }

  if (hat!==0) {
    const {color,trim}=wardrobe.hat[hat]
    // Tóc mái ngắn ôm trán khi không đội nón lá.
    head.oval(hair,[0,.271,-.035],[.181,.109,.16],12)
    for (let i=-2;i<=2;i++) {
      head.oval(i%2?'#39272a':hair,[i*.06,.251+.006*i,-.146+.01*i*i],[.059,.044,.045])
    }
    if (hat===1) {
      head.loft(color,[[.224,.37,.368],[.247,.382,.383],[.263,.293,.302],[.268,.195,.217]],24)
      head.loft('#ffda93',[[.252,.22,.225],[.383,.182,.189],[.41,.14,.15]],16)
      head.loft(trim,[[.266,.22,.227],[.318,.208,.215]],16)
      head.loft('#b87940',[[.221,.372,.37],[.23,.375,.375]],24)
      head.rod(brass,[.198,.285,-.064],[.218,.285,-.071],.026)
    } else if (hat===2) {
      head.loft(color,[[.215,.203,.207],[.282,.207,.212],[.36,.157,.165],[.396,.088,.095],[.406,.04,.05]],16)
      head.loft(trim,[[.207,.206,.208],[.23,.209,.212]],16)
      head.oval(trim,[0,.213,-.201],[.183,.018,.136],16)
      head.oval(color,[0,.225,-.204],[.176,.016,.134],16)
      head.oval(brass,[0,.41,0],[.027,.013,.027])
      head.rod(brass,[0,.291,-.188],[0,.306,-.218],.042,8)
      head.box(trim,[0,.262,.205],[.155,.039,.019])
    } else if (hat===3) {
      head.loft(color,[[.208,.188,.197],[.269,.19,.203]],16)
      for (const y of [.216,.248]) head.loft(trim,[[y,.191,.204],[y+.009,.193,.206]],16)
      head.oval(color,[.145,.25,.147],[.056,.052,.069])
      for (const s of [-1,1]) head.rod(color,[.145,.238,.142],[.207+.039*s,.09+.039*s,.196],.028,5)
    }
    return head
  }

  // Chia mặt nón theo từng tàu lá. Chỉ khâu nằm ngay trong lưới nón
  // để tránh hai lớp màu chồng lên nhau khi nhìn xa.
  head.loft('#933b28', [[.218,.439,.439],[.236,.443,.443]], 32)
  const straw = ['#f5b962','#fbc675','#ffd48b','#f8bf67','#f3b55a']
  const edge = (r: number, i: number): Point =>
    [r*Math.cos((i+.5)*TAU/32), .508-r*.614, r*Math.sin((i+.5)*TAU/32)]
  for (let i=0; i<32; i++) {
    let outer = .443
    for (let j=0; j<8; j++) {
      const seam = outer-(j === 0 ? .016 : .005), inner = outer-.054
      head.quad(j === 0 ? '#bd602d' : '#d78f42',edge(outer,i),edge(seam,i),edge(seam,i+1),edge(outer,i+1))
      head.quad(straw[(i+Math.floor(j/4))%5],edge(seam,i),edge(inner,i),edge(inner,i+1),edge(seam,i+1))
      outer = inner
    }
  }
  head.loft('#ae3927', [[.488,.038,.038],[.515,.017,.017]])
  head.rod(brass,[0,.514,0],[0,.522,0],.014)
  return head
}

// Huy hiệu mặt trời sau núi trên nắp ba lô và lưng áo mưa.
function badge(part: Part, y: number, z: number, k: number) {
  const p = (dx:number,dy:number,dz=0):Point => [dx*k,y+dy*k,z+dz*k]
  part.rod('#723e2e',p(0,0,-.022),p(0,0),.052*k,12)
  part.rod(brass,p(0,0),p(0,0,.004),.048*k,12)
  part.rod('#125354',p(0,0,.004),p(0,0,.007),.042*k,12)
  part.rod('#ffbd50',p(.013,.016,.007),p(.013,.016,.01),.011*k,8)
  part.quad('#8ac8a2',p(.002,-.018,.01),p(.034,-.018,.01),p(.019,.002,.01),p(.011,-.001,.01))
  part.quad('#fff5ce',p(-.035,-.018,.011),p(.013,-.018,.011),p(-.006,.013,.011),p(-.013,.008,.011))
}

function shirtAndPack(outfit:Outfit) {
  const {color:shirt,trim}=wardrobe.shirt[outfit.shirt]
  const scarf=wardrobe.scarf[outfit.scarf]
  const pack=wardrobe.pack[outfit.pack]
  const body = new Part()
  body.loft(shirt, [[.036,.2,.144], [.103,.207,.151], [.258,.179,.124],
    [.425,.219,.142], [.508,.198,.12], [.546,.106,.084]], 12)
  body.rod(skin, [0,.498,0], [0,.61,0], .088)
  if (outfit.shirt===2) {
    for (let i=0;i<5;i++) {
      const y=.283+i*.039, w=.189+i*.0094, d=.13+i*.0043
      body.loft(trim,[[y,w,d],[y+.017,w+.004,d+.002]],12)
    }
  } else if (outfit.shirt!==0) {
    // Nẹp khuy và túi ngực.
    for (let j=0;j<4;j++) body.oval(trim,[0,.219+j*.069,-.126-.013*Math.abs(j-1)/2],[.012,.012,.009])
    body.box(trim,[-.084,.361,-.122],[.082,.081,.012])
    body.box(shirt,[-.084,.345,-.127],[.078,.059,.008])
  }
  if (scarf.color) {
    body.loft(scarf.trim, [[.462,.115,.084,-.073], [.516,.2,.164], [.563,.143,.133]], 12)
    body.loft(scarf.color, [[.502,.194,.159,-.01], [.543,.19,.176], [.583,.139,.132]], 12)
    body.oval(scarf.color, [-.153,.535,.096], [.061,.052,.06])
  } else body.loft(trim,[[.507,.123,.111],[.544,.107,.094]],12)
  // Khi trùm áo mưa chỉ cần vẽ phần người trước mốc này.
  const shirtCount = body.vertexCount
  if (!pack.color) return {body,shirtCount}
  const leather=pack.trim
  body.loft(leather, [[.14,.174,.074,.19], [.184,.216,.105,.19],
    [.455,.197,.096,.185], [.49,.157,.081,.175]], 12, .4)
  body.loft(pack.color, [[.182,.185,.106,.202], [.209,.2,.114,.202],
    [.424,.19,.103,.2], [.478,.166,.092,.199]], 12, .4)
  body.loft(pack.trim, [[.34,.17,.042,.295], [.39,.195,.047,.292], [.471,.17,.028,.27]], 12, .4)
  body.loft(pack.flap, [[.354,.17,.042,.3], [.396,.194,.051,.29], [.485,.166,.034,.26]], 12, .4)
  body.box(pack.trim, [0,.262,.319], [.211,.133,.066])
  body.box(pack.color, [0,.272,.326], [.195,.097,.062])
  body.box(pack.flap, [0,.307,.36], [.199,.036,.016])
  body.oval(brass, [0,.291,.37], [.013,.013,.005])
  badge(body,.412,.348,1)
  // Cuộn bản đồ buộc bên hông, có lõi và dây da giữ giấy.
  body.rod('#ffdfa4',[.212,.208,.249],[.251,.506,.244],.041,10)
  body.rod('#965025',[.251,.506,.244],[.251,.508,.244],.026,10)
  body.rod('#fff2c9',[.251,.508,.244],[.251,.51,.244],.014,8)
  body.rod('#9d382a',[.229,.334,.247],[.234,.372,.246],.047,10)
  body.box(brass,[.231,.351,.294],[.026,.025,.008])
  // Bình nước tráng men và quai xách trên ba lô.
  body.loft('#297774',[[.21,.042,.034,.242,-.21],[.24,.06,.048,.242,-.21],
    [.345,.055,.046,.242,-.21],[.376,.031,.031,.242,-.21]],8)
  body.rod(brass,[-.21,.371,.242],[-.21,.407,.242],.035,8)
  body.box(leather,[-.19,.276,.29],[.137,.039,.016])
  body.rod(leather,[-.088,.473,.205],[-.061,.524,.196],.014)
  body.rod(leather,[.088,.473,.205],[.061,.524,.196],.014)
  body.rod(leather,[-.061,.524,.196],[.061,.524,.196],.014)
  body.rod('#237373', [-.262,.137,.26], [.262,.137,.26], .084, 12)
  for (const s of [-1, 1]) {
    body.rod(leather, [.16*s,.477,.17], [.153*s,.507,-.084], .034)
    body.rod(leather, [.153*s,.507,-.084], [.133*s,.353,-.123], .031)
    body.rod(leather, [.133*s,.353,-.116], [.18*s,.194,.032], .028)
    body.box(brass, [.134*s,.359,-.154], [.052,.032,.014])
    body.box(leather, [.137*s,.358,.338], [.038,.151,.027])
    body.box(brass, [.137*s,.343,.354], [.05,.046,.011])
    body.box('#7a3923', [.137*s,.343,.361], [.03,.022,.009])
    body.rod('#53aca0', [.245*s,.137,.26], [.264*s,.137,.26], .086, 12)
    body.rod('#1c5657', [.265*s,.137,.26], [.268*s,.137,.26], .055, 12)
    body.rod('#5eb8a3', [.269*s,.137,.26], [.27*s,.137,.26], .035, 12)
    body.rod(leather, [.142*s,.137,.26], [.18*s,.137,.26], .091, 12)
    body.box(brass, [.161*s,.144,.351], [.04,.022,.008])
  }
  return {body,shirtCount}
}

function wovenScarf(index:number) {
  const {color:scarf,trim,edge}=wardrobe.scarf[index]
  const cloth = new Part()
  for (const short of [false,true]) {
    const point = (t: number, across: number): Point => {
      const width = (.032+.032*Math.sin(2.25*t))*(short ? .82 : 1)
      return [
        across*width + (short ? .132*t : -.022*t),
        -(short ? .327 : .437)*t,
        (short ? -.032 : .03)*Math.sin(t*5) + .026*across*t + (short ? -.026 : .075*t*t),
      ]
    }
    // Hai dải vải lệch nhau, có viền chỉ dọc và tua ở đầu khăn.
    const rows = [0,.23,.44,.65,.709,.742,.82,.852,1]
    const cols = [-1,-.78,-.64,.64,.78,1]
    for (let j=1; j<rows.length; j++) {
      for (let i=1; i<cols.length; i++) {
        const line = i === 2 || i === 4
        const color = j === 5 || j === 7 ? (line ? '#fff5c8' : '#ffce79')
          : line ? edge : short ? trim : scarf
        const a=point(rows[j-1],cols[i-1]), b=point(rows[j],cols[i-1])
        const c=point(rows[j],cols[i]), d=point(rows[j-1],cols[i])
        cloth.quad(color,a,b,c,d)
        cloth.quad(color,d,c,b,a)
      }
    }
    for (let i=-2;i<=2;i++) cloth.rod(i%2 ? '#ffe19d' : scarf,point(.99,i*.4),point(1.072,i*.44),.006,4)
  }
  return cloth
}

const marigold = '#ffb21a'
function rainCape() {
  const shell = new Part()
  // Chừa chỗ cho ba lô, nếp vải xòe dần về phía gấu và dọc hai hông.
  const edge = (i:number,y:number,width:number,back:number): Point => {
    const a=(i+.5)*TAU/24, x=Math.sin(a), z=Math.cos(a)
    const fold = (i%2 ? 1 : -1) * (.47-y)*.052*Math.abs(x)
    const front = y > .46 ? -.14 : -.196
    return [(width+fold)*Math.sign(x)*Math.abs(x)**.68, y + fold*.34,
      (back+front)*.5 + ((back-front)*.5+fold)*Math.sign(z)*Math.abs(z)**.68]
  }
  const seams = [
    [-.035,.298,.444],[-.012,.294,.444],[.016,.293,.44],[.044,.289,.44],
    [.144,.275,.429],[.34,.248,.411],[.456,.225,.372],[.503,.185,.221],
  ]
  for (let i=0;i<24;i++) {
    const point = (index:number,j:number) => {
      const [y,width,back]=seams[j]
      return edge(index,y,width,back)
    }
    for (let j=1;j<seams.length;j++) {
      const color = j===1 ? '#b2651e' : j===3 ? '#fff6be' : i%2 ? marigold : '#f5a61b'
      shell.quad(color,point(i,j-1),point(i+1,j-1),point(i+1,j),point(i,j))
    }
  }
  // Cổ áo gấp dưới vành nón.
  shell.loft('#d78018',[[.394,.204,.079,.311],[.427,.254,.256,.14],[.489,.241,.201,.055]],14,.58)
  shell.loft('#ffca43',[[.418,.244,.067,.335],[.455,.275,.281,.112],[.511,.238,.215,.049],
    [.544,.184,.164,.018]],16,.6)
  shell.loft('#ef8d17',[[.391,.08,.027,.398],[.47,.16,.062,.328],[.524,.174,.071,.212]],12,.53)
  shell.loft('#ffcc42',[[.431,.099,.05,.369],[.48,.159,.075,.323],[.535,.131,.069,.207]],12,.55)
  badge(shell,.278,.425,1.54)
  shell.rod('#ad5e20',[0,-.012,-.198],[0,.46,-.198],.009)
  for (let i=0;i<4;i++) shell.rod('#733a29',[0,.072+i*.103,-.182],[0,.072+i*.103,-.211],.016,7)
  return shell
}

const legLength = .356
export function createRig(helmet = false, outfit:Outfit=newOutfit()) {
  const {color:shirt,trim:cuff}=wardrobe.shirt[outfit.shirt]
  const {color:pants,trim:hem}=wardrobe.pants[outfit.pants]
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: .88 })
  const pelvis = new Part()
  pelvis.oval(pants, [0,.034,0], [.195,.121,.14])
  const root = new Group()
  const hips = pelvis.mesh(material, root, [0,.821,0])
  const { body,shirtCount } = shirtAndPack(outfit)
  const chest = body.mesh(material, hips, [0,0,0])
  const bodyCount = body.vertexCount
  const head = faceAndHat(helmet,outfit.hat).mesh(material, chest, [0,.565,0])
  const ribbon = wardrobe.scarf[outfit.scarf].color
    ? wovenScarf(outfit.scarf).mesh(material, chest, [-.158,.54,.14]) : new Object3D()
  const cape = rainCape().mesh(material,chest,[0,0,0])
  cape.visible=false
  const thigh = new Part(), shin = new Part(), shoe = new Part()
  thigh.loft(pants, [[-.436,.033,.04], [-.395,.082,.085], [-.322,.092,.101],
    [-.134,.107,.119], [.051,.094,.111]])
  shin.loft(pants, [[-.295,.063,.067], [-.211,.073,.074], [-.111,.093,.094],
    [.022,.083,.087], [.069,.047,.049]])
  shin.loft(hem, [[-.286,.082,.088], [-.222,.086,.089]])
  shin.rod('#f4deb3', [0,-.35,0], [0,-.282,0], .065)
  shoe.loft('#432a27', [[-.112,.085,.141,-.049], [-.077,.093,.152,-.05]], 10, .57)
  shoe.loft('#a3572b', [[-.077,.092,.151,-.05], [-.029,.087,.141,-.043],
    [.007,.081,.092], [.061,.079,.081]], 10, .57)
  shoe.rod(leather, [0,.023,0], [0,.063,0], .089, 10)
  shoe.box('#ecaa5c',[0,-.004,.086],[.026,.083,.014])
  shoe.loft('#eeb466',[[-.082,.094,.154,-.05],[-.067,.094,.154,-.05]],10,.57)
  for (let i = 0; i < 3; i++) {
    shoe.rod('#ffd389', [-.041,-.017+i*.017,-.137+i*.021], [.041,-.017+i*.017,-.137+i*.021], .005)
  }
  const sleeve = new Part()
  sleeve.rod(skin, [0,-.279,0], [0,-.146,0], .059)
  const sleeveStart = sleeve.vertexCount
  sleeve.loft(shirt, [[-.21,.091,.093], [-.091,.104,.111], [.022,.094,.095], [.064,.046,.061]])
  const cuffStart = sleeve.vertexCount
  sleeve.rod(cuff, [0,-.217,0], [0,-.18,0], .101, 10)

  const putThigh = pair(hips,thigh.geometry(),material,.62)
  const putShin = pair(hips,shin.geometry(),material,.94)
  const putShoe = pair(hips,shoe.geometry(),material,1.08)
  const sleeves = sleeve.geometry()
  const color = sleeves.getAttribute('color')
  const dry = color.array.slice(), wet = dry.slice()
  const amber = new Color(marigold), trim = new Color('#fff6be')
  for (let i=sleeveStart;i<sleeve.vertexCount;i++) {
    (i < cuffStart ? amber : trim).toArray(wet,3*i)
  }
  const putSleeve = pair(chest,sleeves,material,.86)
  const sides = [-1, 1].map(s => {
    const hip = joint(.104*s,0,0)
    const knee = joint(0,-legLength,0)
    const foot = joint(0,-legLength,0)
    foot.rotation.y = -.088 * s

    // Hai cẳng tay có vòng tay và hướng ngón cái riêng.
    const arm = new Part()
    arm.loft(skin, [[-.221,.041,.047], [-.048,.063,.065], [.019,.056,.056], [.049,.03,.032]])
    arm.oval(skin, [0,-.255,0], [.05,.075,.064])
    arm.oval(skin, [-.021*s,-.23,-.046], [.023,.04,.03])
    arm.rod(s === -1 ? leather : '#db5033', [0,-.208,0], [0,-.179,0], .059, 10)
    const shoulder = joint(.207*s,.441,0)
    chest.add(shoulder)
    const elbow = arm.mesh(material, shoulder, [0,-.27,0])
    return { s, hip, knee, foot, shoulder, elbow }
  })
  function syncPose(updateLegs = true, raining = weather.rain > .18) {
    // Đổi màu tay áo ngay trên lưới dùng chung mỗi khi mặc hoặc cởi áo mưa.
    if (cape.visible !== raining) {
      cape.visible=raining
      chest.geometry.setDrawRange(0,raining ? shirtCount : bodyCount)
      color.array.set(raining ? wet : dry)
      color.needsUpdate=true
      ribbon.position.set(raining ? -.197 : -.158,.54,raining ? .216 : .14)
    }
    for (let i=0; i<2; i++) {
      const { hip, knee, foot, shoulder } = sides[i]
      if (updateLegs) {
        const thighMatrix = putThigh(i,hip)
        const shinMatrix = putShin(i,knee,thighMatrix)
        putShoe(i,foot,shinMatrix)
      }
      putSleeve(i,shoulder)
    }
  }
  syncPose()
  return { root, hips, chest, head, ribbon, sides, material, syncPose }
}

type Rig = ReturnType<typeof createRig>

export function disposeRig(rig:Rig) {
  rig.root.traverse(obj => {
    if (obj instanceof Mesh) obj.geometry.dispose()
    if (obj instanceof InstancedMesh) obj.dispose()
  })
  rig.material.dispose()
}

// Đưa điểm nắm từ hệ trục nhân vật về vai, rồi giải tam giác vai, khuỷu và bàn tay.
// Dùng chung cho cần câu, tay lái và cán dầm.
export function armSolver({ hips, chest }: Rig, elbowZ = .4) {
  const down = new Vector3(0,-1,0)
  const axis = new Vector3(), first = new Vector3(), second = new Vector3()
  const inverse = new Quaternion()
  return ({ s, shoulder, elbow }: Rig['sides'][number], hand: Vector3, spread = .68) => {
    axis.copy(hand).sub(hips.position).applyQuaternion(inverse.copy(hips.quaternion).invert())
      .sub(chest.position).applyQuaternion(inverse.copy(chest.quaternion).invert()).sub(shoulder.position)
    const distance = MathUtils.clamp(axis.length(), .04, .5249)
    axis.normalize()
    const along = (distance*distance + .27**2 - .255**2) / (2*distance)
    const away = Math.sqrt(Math.max(0, .27**2 - along*along))
    first.set(spread*s,-1,elbowZ)
    first.addScaledVector(axis, -first.dot(axis)).setLength(away).addScaledVector(axis, along)
    second.copy(axis).multiplyScalar(distance).sub(first)
    shoulder.quaternion.setFromUnitVectors(down, first.normalize())
    elbow.quaternion.setFromUnitVectors(down, second.normalize())
      .premultiply(inverse.copy(shoulder.quaternion).invert())
  }
}

// Đưa hai tay từ tư thế đang đi về đầu gối, giữ bàn tay trên đùi khi hít thở.
function lapPose(rig: Rig) {
  const reach = armSolver(rig), hand = new Vector3()
  const upper = new Quaternion(), lower = new Quaternion()
  return (side: Rig['sides'][number], amount: number, onGround: boolean) => {
    const { shoulder, elbow, hip, s } = side
    upper.copy(shoulder.quaternion)
    lower.copy(elbow.quaternion)
    if (onGround) {
      // Hai gối co khác nhau nên mỗi tay bám theo đúng khớp gối bên mình.
      hand.copy(side.knee.position).applyQuaternion(hip.quaternion).add(hip.position).add(rig.hips.position)
      hand.y += .144
      hand.z -= .103
    } else hand.set(.125*s,rig.hips.position.y + .165 - .245*Math.cos(hip.rotation.x),-.245)
    reach(side,hand,onGround ? 2.5 : .68)
    shoulder.quaternion.slerp(upper,1-amount)
    elbow.quaternion.slerp(lower,1-amount)
  }
}

// Một nhịp bơi ếch gồm quạt tay, ngẩng đầu lấy hơi, co gối, đạp rồi lướt.
// Khi dừng, hai bàn tay vẫn khuấy nhẹ, chân thay nhau đạp để giữ đầu nổi.
function swimmer(rig: Rig) {
  const { hips, chest, head, sides, ribbon } = rig
  const { lerp, smoothstep } = MathUtils
  const reach = armSolver(rig,.68), hand = new Vector3()
  const upper = new Quaternion(), lower = new Quaternion()
  return (amount:number, stroke:number, glide:number) => {
    const t = stroke/TAU % 1
    const wave = Math.sin(stroke), sway = Math.cos(stroke)
    const open = smoothstep(t,.03,.31)*(1-smoothstep(t,.36,.61))
    const pull = smoothstep(t,.15,.465)*(1-smoothstep(t,.65,.89))
    const fold = smoothstep(t,.42,.595)*(1-smoothstep(t,.63,.86))
    const lift = smoothstep(t,.2,.46)*(1-smoothstep(t,.49,.78))
    const tuck = smoothstep(t,.33,.65)*(1-smoothstep(t,.66,.84))
    const kick = smoothstep(t,.55,.74)*(1-smoothstep(t,.75,.94))

    // Tính cao độ hông từ vai để đầu nhô trên mặt nước cả khi vươn người.
    const lean = lerp(.16+.04*wave,1.12-.29*lift,glide)
    const shoulderY = 1.18 + lerp(.023+.032*wave,.004+.076*lift-.012*sway,glide)
    hips.position.y = lerp(hips.position.y,shoulderY-.441*Math.cos(lean),amount)
    hips.position.x *= 1-amount
    hips.rotation.y *= 1-amount
    chest.position.y *= 1-amount
    chest.rotation.x = lerp(chest.rotation.x,-lean,amount)
    chest.rotation.y = lerp(chest.rotation.y,.042*sway*(1-glide),amount)
    chest.rotation.z = lerp(chest.rotation.z,.029*wave,amount)
    head.rotation.x = lerp(head.rotation.x,lean-.125+.17*lift,amount)
    head.rotation.y *= 1-amount
    head.rotation.z = lerp(head.rotation.z,-.021*wave,amount)
    ribbon.rotation.x = lerp(ribbon.rotation.x,-1.39+.88*glide+.115*wave,amount)
    ribbon.rotation.z = lerp(ribbon.rotation.z,-.94+.11*sway,amount)

    for (const side of sides) {
      const { s, hip, knee, foot, shoulder, elbow } = side
      const pedal = s*wave
      hip.rotation.x = lerp(hip.rotation.x,lerp(.49+.32*pedal,-1.21+.79*tuck,glide),amount)
      hip.rotation.z = lerp(hip.rotation.z,s*lerp(.24+.12*s*sway,.05+.24*tuck+.36*kick,glide),amount)
      knee.rotation.x = lerp(knee.rotation.x,lerp(-.96-.46*pedal,-.14-1.5*tuck,glide),amount)
      foot.rotation.x = lerp(foot.rotation.x,lerp(-.1+.17*pedal,-.32+.65*tuck,glide),amount)

      // Quỹ đạo tay tính từ vai đang nhấp nhô. Khuỷu gập ra ngoài khi thu tay.
      hand.copy(shoulder.position).applyQuaternion(chest.quaternion)
        .add(chest.position).applyQuaternion(hips.quaternion).add(hips.position)
      hand.x = s*lerp(.52+.122*wave,.116+.519*open,glide)
      hand.y = lerp(1.156+.043*sway,1.196+.017*open-.046*pull-.153*fold,glide)
      hand.z -= lerp(.235-.106*sway,.48-.476*pull+.11*fold,glide)
      upper.copy(shoulder.quaternion)
      lower.copy(elbow.quaternion)
      reach(side,hand,1.12)
      shoulder.quaternion.slerp(upper,1-amount)
      elbow.quaternion.slerp(lower,1-amount)
    }
  }
}

function anglerStance(rig: Rig) {
  const { hips, chest, head, ribbon, sides } = rig
  // Hướng khuỷu tay ra trước để cẳng tay đỡ cần không xuyên ngang ngực.
  const reach = armSolver(rig,-.78), hand = new Vector3()
  return (time: number) => {
    const { grip, pitch, strain, reel } = fishingPose
    const raised = MathUtils.smoothstep(pitch,.12,1.06)
    const breath = Math.sin(2.6*time)
    hips.position.set(0,.806-.041*strain,0)
    hips.rotation.y = 0
    chest.position.y = .005*breath
    chest.rotation.set(-.092+.119*raised+.085*strain+.007*breath, .068-.074*strain, -.025*strain)
    head.rotation.set(-.164+.128*raised-chest.rotation.x, -chest.rotation.y-.045, .02*strain)
    ribbon.rotation.set(-.67+.097*Math.sin(weather.elapsed*3.1), .03*breath, -1.07)
    // Chân trái trước, chân phải sau, giữ hai bàn chân trên ván khi hạ trọng tâm.
    const height = hips.position.y-.112
    const bend = Math.acos(Math.hypot(.106,height)/(2*legLength))
    for (const side of sides) {
      const { s, hip, knee, foot } = side
      hip.rotation.set(Math.atan2(-.106*s,height)+bend,0,0)
      knee.rotation.x = -2*bend
      foot.rotation.x = 2*bend-hip.rotation.x
      hand.set(grip.x,grip.y,grip.z)
      if (s===-1) {
        hand.x -= .045
        hand.y += -.135*Math.sin(pitch)+.025*Math.sin(reel)
        hand.z += .135*Math.cos(pitch)-.025*Math.cos(reel)
      }
      reach(side,hand)
    }
    rig.syncPose()
  }
}

// Một vòng chạy của một chân. Mỗi hàng cách nhau 1/10 vòng, theo thứ tự
// tầm với trước hông (m), độ nhấc đế giày (m), góc mũi giày (rad).
// Chân trụ trong 20% đầu vòng. Sau khi đạp đất, gót co lên rồi gối dẫn bước.
const runCycle = [
  [.246, 0, .075], [-.08, 0, 0], [-.408, 0, -.67],
  [-.478, .244, -1.19], [-.403, .41, -1.37], [-.251, .393, -1.12],
  [-.027, .254, -.78], [.164, .215, -.49], [.307, .174, -.205], [.36, .138, .085],
]

// Nội suy Catmull–Rom khép kín để tốc độ chân không bị ngắt khi sang vòng.
function sampleRun(phase: number, channel: number) {
  const n = runCycle.length
  const i = Math.floor(phase*n), t = phase*n - i
  const a = runCycle[(i+n-1)%n][channel], b = runCycle[i][channel]
  const c = runCycle[(i+1)%n][channel], d = runCycle[(i+2)%n][channel]
  return b + .5*t*(c-a + t*(2*a-5*b+4*c-d + t*(3*(b-c)+d-a)))
}

export function Traveler({ motion, onStep }: { motion: Motion; onStep?: () => void }) {
  const outfit=useGame(s=>s.outfit)
  const rig = useMemo(()=>createRig(false,outfit), [outfit])
  const chorePose=useMemo(()=>createChorePose(rig),[rig])
  useEffect(()=>()=>chorePose.dispose(),[chorePose])
  const fish = useMemo(()=>anglerStance(rig),[rig])
  const lap = useMemo(()=>lapPose(rig),[rig])
  const swimPose = useMemo(()=>swimmer(rig),[rig])
  const state = useRef({ time: 0, phase: .88, walk: 0, run: 0, air: 0, glide: 0 })
  useEffect(() => () => disposeRig(rig), [rig])

  useFrame((_, delta) => {
    if (motion.paused) return
    if (motion.visibility!==undefined) {
      const fade=motion.visibility<1
      rig.root.visible=motion.visibility>0
      rig.material.opacity=motion.visibility
      if (rig.material.transparent!==fade) {
        rig.material.transparent=fade
        rig.material.needsUpdate=true
      }
    }
    const dt = Math.min(delta, .1)
    const { hips, chest, head, ribbon, sides } = rig
    const anim = state.current
    const speed = Math.min(motion.speed, 7)
    const swim = MathUtils.smoothstep(motion.swim ?? 0,0,1)
    anim.time += dt
    if (fishingPose.active) {
      anim.walk = anim.run = anim.air = 0
      anim.phase = .88
      fish(anim.time)
      return
    }
    anim.walk = MathUtils.damp(anim.walk, Math.min(speed/1.8, 1), 14, dt)
    anim.run = MathUtils.damp(anim.run, MathUtils.smoothstep(speed, 3.55, 6.5), 13, dt)
    anim.air = MathUtils.damp(anim.air, motion.grounded ? 0 : 1, 19, dt)
    // Hai chân chạm đất lệch nửa vòng. Bắt đúng lần vượt mốc kể cả ở FPS thấp.
    if (motion.grounded && speed > .05) {
      const next = anim.phase + dt * (.85 + speed*.18) * Math.min(speed/1.8, 1)
      if (!swim && speed > .3 && anim.air < .35 && Math.floor(next*2) !== Math.floor(anim.phase*2)) onStep?.()
      anim.phase = next % 1
    } else if (anim.walk < .01) anim.phase = .88

    const { phase, walk, run, air, time } = anim
    const stride = walk * (1-air), sprint = run * stride
    const angle = phase*TAU
    const swing = Math.cos(angle) * stride
    const drive = Math.cos(angle + .1*TAU*run) * stride
    const breath = Math.sin(time*2.6)
    const bounce = Math.cos(2*(angle - .1*TAU))
    const idle = (1-walk)*(1-air)
    const shift = Math.sin(time*1.31)*idle
    const wind = Math.sin(weather.elapsed*3.1) + .36*Math.sin(weather.elapsed*7.4)
    const rain = motion.rest !== undefined || motion.sit === undefined ? weather.rain : 0
    hips.position.y = MathUtils.lerp(.821 - .044*swing*swing, .79 - .06*bounce, sprint) + air*.025
    hips.position.x = (.021 - .009*run) * stride * Math.cos(angle - .18*TAU) + .014*shift
    hips.rotation.y = .11*drive*run
    chest.position.y = .006*breath
    chest.rotation.set(-.018 - .07*walk - (.20+.027*bounce)*sprint - air*.035 - .046*rain,
      -(.115+.175*run)*drive + .043*shift, (.027+.034*run)*stride*Math.sin(angle)+.029*shift)
    // Khi nghỉ nhân vật đảo mắt ngắm đường, trời mưa thì cúi vành nón.
    const glance = Math.sin(time*.86)*Math.sin(time*.43)
    head.rotation.set(-.048 + .018*breath + .196*sprint + .065*glance*idle - .085*rain,
      (.255+.086*weather.fog)*glance*idle+.12*drive, -chest.rotation.z*.6-.028*shift)
    ribbon.rotation.set(-.65-.76*walk+.105*wind+.135*sprint*Math.sin(2*angle)-.12*air,
      .042*Math.cos(time*6)+.22*drive*run+.11*rain*wind, -1.07+.14*wind+.47*sprint-.09*rain)

    const sit = MathUtils.smoothstep(motion.sit ?? 0,0,1)
    const rest = MathUtils.smoothstep(motion.rest ?? 0,0,1)
    const seated = sit || rest
    const seat = motion.seatHeight ?? .45
    const gap = Math.max(0,seat-.44)*sit
    if (seated) {
      // Chuyển trọng tâm ra trước khi ngồi xuống và đứng lên.
      const lean = seated*(1-seated)
      hips.position.y = MathUtils.lerp(hips.position.y,rest ? .113 : seat+.124,seated)
      hips.position.x *= 1-seated
      chest.rotation.x = MathUtils.lerp(chest.rotation.x,-.108+.013*breath-.046*rain,seated)-.97*lean
      chest.rotation.z *= 1-seated
      head.rotation.x += .12*seated+.37*lean
      ribbon.rotation.x += .33*seated
    }

    // Động học nghịch giúp bàn chân trụ đặt đúng mặt đất trong từng bước đi.
    for (const side of sides) {
      const {s, hip, knee, foot, shoulder, elbow} = side
      const step = swing*s
      const lift = Math.max(0, -Math.sin(angle)*s) * stride
      const cycle = (phase + (s === 1 ? 0 : .5)) % 1
      let toe = (.15*step - .56*lift)*(1-run) + sampleRun(cycle, 2)*sprint - air*(s === 1 ? 1 : .31)
      let forward = (.255*step - .11*lift)*(1-run) + sampleRun(cycle, 0)*sprint + air*(s === 1 ? -.235 : .24)
      // Khi mặt ghế cao hơn cẳng chân, thả lỏng bàn chân dưới gối.
      if (sit) {
        toe = MathUtils.lerp(toe,-.65*gap,sit)
        forward = MathUtils.lerp(forward,.361+.018*s+.12*gap*Math.sin(time*2+s),sit)
      } else if (rest) {
        // Gập một chân sát người hơn, thả chân còn lại ra trước và tì hai gót lên đất.
        toe = MathUtils.lerp(toe,.48+.19*s,rest)
        forward = MathUtils.lerp(forward,.455+.06*s,rest)
      }
      // Khi nhón gót, cổ chân chuyển quanh mũi giày để đế không xuyên đất.
      const sole = .112*Math.cos(toe) + (toe < 0 ? -.19 : .092)*Math.sin(toe)
      const ankle = sole + .171*lift*(1-run) + Math.max(0, sampleRun(cycle, 1))*sprint + air*(s === 1 ? .145 : .246)
      const height = hips.position.y - ankle - gap
      const bend = Math.acos(Math.min(1, Math.hypot(forward, height)/(2*legLength)))
      hip.rotation.x = Math.atan2(forward,height) + bend
      hip.rotation.z = MathUtils.lerp(-.02*shift,.051*s,seated)
      knee.rotation.x = -2*bend
      foot.rotation.x = toe - hip.rotation.x + 2*bend
      shoulder.rotation.set(-(.49+.44*run)*drive*s - .12 - .12*sprint + air*s*.72, 0,
        s*(.18 + .03*breath + .07*sprint + .045*rain + air*(motion.vertical < 0 ? .86 : .44)))
      elbow.rotation.set(.225 + .32*walk + .915*sprint - .19*drive*s*run + air*.46,0,0)
      if (seated) lap(side,rest ? MathUtils.smoothstep(rest,0,.42) : sit,rest>0)
    }
    const job=useGame.getState().chore
    chorePose.update(job && choreMotion.approach>0?job.action.type:null,choreMotion.progress)
    if (swim) {
      anim.glide = MathUtils.damp(anim.glide,MathUtils.smoothstep(speed,.08,1.7),9,dt)
      swimPose(swim,motion.stroke ?? anim.time*4,anim.glide)
    } else anim.glide = 0
    rig.syncPose(true,rain>.18)
  })
  return <primitive object={rig.root} />
}
