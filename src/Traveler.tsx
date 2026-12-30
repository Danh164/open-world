import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, InstancedMesh,
  MathUtils, Matrix4, Mesh, MeshStandardMaterial, Object3D, Quaternion, Sphere, SphereGeometry, Vector3,
} from 'three'

type Motion = { speed: number; grounded: boolean; vertical: number; paused: boolean }
type Point = [number, number, number]
type Section = [height: number, width: number, depth: number, z?: number, x?: number]
const TAU = Math.PI * 2
const skin = '#eaa070', shirt = '#fff0cb', scarf = '#e73c2b', leather = '#743c27'
const pants = '#28495a', brass = '#ffd17c', hair = '#30232a'

// Gộp mọi chi tiết cùng chuyển động vào một lưới, dùng chung vật liệu tô màu đỉnh.
export class Part {
  private xyz: number[] = []
  private rgb: number[] = []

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

function faceAndHat(helmet: boolean) {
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

  // Nón lá, vành sẫm, các đường chỉ tròn và nan chạy từ chóp ra mép.
  head.loft('#9e402d', [[.222, .44, .44], [.236, .443, .443]], 32)
  head.loft('#f3ba63', [[.236, .443, .443], [.502, .01, .01]], 32)
  for (let i = 1; i <= 8; i++) {
    const r = .05 * i, y = .236 + (.443 - r) * .266 / .433
    head.loft(i === 8 ? '#b6753b' : '#dfa04e', [[y, r+.002, r+.002], [y+.004, r-.004, r-.004]], 32)
  }
  for (let i = 0; i < 16; i++) {
    const a = (i+.25)*TAU/16
    head.rod('#ffda88', [0, .509, 0], [.443*Math.cos(a), .236, .443*Math.sin(a)], .0025, 4)
  }
  head.loft('#b35834', [[.495, .026, .026], [.509, .012, .012]])
  return head
}

function shirtAndPack() {
  const body = new Part()
  body.loft(shirt, [[.036,.2,.144], [.103,.207,.151], [.258,.179,.124],
    [.425,.219,.142], [.508,.198,.12], [.546,.106,.084]], 12)
  body.rod(skin, [0,.498,0], [0,.61,0], .088)
  body.loft('#af2221', [[.462,.115,.084,-.073], [.516,.2,.164], [.563,.143,.133]], 12)
  body.loft(scarf, [[.502,.194,.159,-.01], [.543,.19,.176], [.583,.139,.132]], 12)
  body.oval('#ff5631', [-.153,.535,.096], [.061,.052,.06])
  body.loft(leather, [[.14,.174,.074,.19], [.184,.216,.105,.19],
    [.455,.197,.096,.185], [.49,.157,.081,.175]], 12, .4)
  body.loft('#c47a3c', [[.182,.185,.106,.202], [.209,.2,.114,.202],
    [.424,.19,.103,.2], [.478,.166,.092,.199]], 12, .4)
  body.loft('#8c4829', [[.34,.17,.042,.295], [.39,.195,.047,.292], [.471,.17,.028,.27]], 12, .4)
  body.loft('#e1984e', [[.354,.17,.042,.3], [.396,.194,.051,.29], [.485,.166,.034,.26]], 12, .4)
  body.box('#864326', [0,.262,.319], [.211,.133,.066])
  body.box('#dc8949', [0,.272,.326], [.195,.097,.062])
  body.box('#f4b360', [0,.307,.36], [.199,.036,.016])
  body.oval(brass, [0,.291,.37], [.013,.013,.005])
  body.box('#784334', [0,.413,.344], [.05,.049,.01])
  body.oval(brass, [0,.413,.35], [.015,.015,.005])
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
  return body
}

const legLength = .356
export function createRig(helmet = false) {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: .88 })
  const pelvis = new Part()
  pelvis.oval(pants, [0,.034,0], [.195,.121,.14])
  const root = new Group()
  const hips = pelvis.mesh(material, root, [0,.821,0])
  const chest = shirtAndPack().mesh(material, hips, [0,0,0])
  const head = faceAndHat(helmet).mesh(material, chest, [0,.565,0])
  const tail = new Part()
  tail.loft(scarf, [[-.38,.056,.009,.064], [-.241,.065,.014,.01], [-.112,.049,.014,.024], [0,.032,.013]])
  tail.loft('#ffbd54', [[-.351,.06,.012,.053], [-.336,.062,.013,.047]])
  tail.loft('#be2924', [[-.286,.046,.01,-.015,.073], [-.142,.044,.01,-.038,.032], [0,.03,.013]])
  const ribbon = tail.mesh(material, chest, [-.158,.54,.14])
  const thigh = new Part(), shin = new Part(), shoe = new Part()
  thigh.loft(pants, [[-.436,.033,.04], [-.395,.082,.085], [-.322,.092,.101],
    [-.134,.107,.119], [.051,.094,.111]])
  shin.loft(pants, [[-.295,.063,.067], [-.211,.073,.074], [-.111,.093,.094],
    [.022,.083,.087], [.069,.047,.049]])
  shin.loft('#517481', [[-.286,.082,.088], [-.222,.086,.089]])
  shin.rod('#f4deb3', [0,-.35,0], [0,-.282,0], .065)
  shoe.loft('#432a27', [[-.112,.085,.141,-.049], [-.077,.093,.152,-.05]], 10, .57)
  shoe.loft('#a3572b', [[-.077,.092,.151,-.05], [-.029,.087,.141,-.043],
    [.007,.081,.092], [.061,.079,.081]], 10, .57)
  shoe.rod(leather, [0,.023,0], [0,.063,0], .089, 10)
  for (let i = 0; i < 3; i++) {
    shoe.rod('#ffd389', [-.041,-.017+i*.017,-.137+i*.021], [.041,-.017+i*.017,-.137+i*.021], .005)
  }
  const sleeve = new Part()
  sleeve.rod(skin, [0,-.279,0], [0,-.146,0], .059)
  sleeve.loft(shirt, [[-.21,.091,.093], [-.091,.104,.111], [.022,.094,.095], [.064,.046,.061]])
  sleeve.rod('#e5c995', [0,-.217,0], [0,-.18,0], .101, 10)

  const putThigh = pair(hips,thigh.geometry(),material,.62)
  const putShin = pair(hips,shin.geometry(),material,.94)
  const putShoe = pair(hips,shoe.geometry(),material,1.08)
  const putSleeve = pair(chest,sleeve.geometry(),material,.86)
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
  function syncPose(updateLegs = true) {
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
  const rig = useMemo(createRig, [])
  const state = useRef({ time: 0, phase: .88, walk: 0, run: 0, air: 0 })
  useEffect(() => () => {
    rig.root.traverse(obj => {
      if (obj instanceof Mesh) obj.geometry.dispose()
      if (obj instanceof InstancedMesh) obj.dispose()
    })
    rig.material.dispose()
  }, [rig])

  useFrame((_, delta) => {
    if (motion.paused) return
    const dt = Math.min(delta, .1)
    const { hips, chest, head, ribbon, sides } = rig
    const anim = state.current
    const speed = Math.min(motion.speed, 7)
    anim.time += dt
    anim.walk = MathUtils.damp(anim.walk, Math.min(speed/1.8, 1), 14, dt)
    anim.run = MathUtils.damp(anim.run, MathUtils.smoothstep(speed, 3.55, 6.5), 13, dt)
    anim.air = MathUtils.damp(anim.air, motion.grounded ? 0 : 1, 19, dt)
    // Hai chân chạm đất lệch nửa vòng. Bắt đúng lần vượt mốc kể cả ở FPS thấp.
    if (motion.grounded && speed > .05) {
      const next = anim.phase + dt * (.85 + speed*.18) * Math.min(speed/1.8, 1)
      if (speed > .3 && anim.air < .35 && Math.floor(next*2) !== Math.floor(anim.phase*2)) onStep?.()
      anim.phase = next % 1
    } else if (anim.walk < .01) anim.phase = .88

    const { phase, walk, run, air, time } = anim
    const stride = walk * (1-air), sprint = run * stride
    const angle = phase*TAU
    const swing = Math.cos(angle) * stride
    const drive = Math.cos(angle + .1*TAU*run) * stride
    const breath = Math.sin(time*2.6)
    const bounce = Math.cos(2*(angle - .1*TAU))
    hips.position.y = MathUtils.lerp(.821 - .044*swing*swing, .79 - .06*bounce, sprint) + air*.025
    hips.position.x = (.021 - .009*run) * stride * Math.cos(angle - .18*TAU)
    hips.rotation.y = .11*drive*run
    chest.position.y = .006*breath
    chest.rotation.set(-.018 - .07*walk - (.20+.027*bounce)*sprint - air*.035,
      -(.115+.175*run)*drive, (.027+.034*run)*stride*Math.sin(angle))
    head.rotation.set(-.048 + .018*breath + .196*sprint, .11*Math.sin(time*.86)*(1-walk)+.12*drive, -chest.rotation.z*.6)
    ribbon.rotation.set(-.65-.76*walk+.09*Math.sin(time*5)+.135*sprint*Math.sin(2*angle),
      .042*Math.cos(time*6)+.22*drive*run, -1.07+.16*Math.sin(time*3)+.47*sprint)

    // Động học nghịch giúp bàn chân trụ đặt đúng mặt đất trong từng bước đi.
    for (const {s, hip, knee, foot, shoulder, elbow} of sides) {
      const step = swing*s
      const lift = Math.max(0, -Math.sin(angle)*s) * stride
      const cycle = (phase + (s === 1 ? 0 : .5)) % 1
      const toe = (.15*step - .56*lift)*(1-run) + sampleRun(cycle, 2)*sprint - air*(s === 1 ? 1 : .31)
      const forward = (.255*step - .11*lift)*(1-run) + sampleRun(cycle, 0)*sprint + air*(s === 1 ? -.235 : .24)
      // Khi nhón gót, cổ chân chuyển quanh mũi giày để đế không xuyên đất.
      const sole = .112*Math.cos(toe) + (toe < 0 ? -.19 : .092)*Math.sin(toe)
      const ankle = sole + .171*lift*(1-run) + Math.max(0, sampleRun(cycle, 1))*sprint + air*(s === 1 ? .145 : .246)
      const height = hips.position.y - ankle
      const bend = Math.acos(Math.min(1, Math.hypot(forward, height)/(2*legLength)))
      hip.rotation.x = Math.atan2(forward,height) + bend
      knee.rotation.x = -2*bend
      foot.rotation.x = toe - hip.rotation.x + 2*bend
      shoulder.rotation.x = -(.49+.44*run)*drive*s - .12 - .12*sprint + air*s*.72
      shoulder.rotation.z = s*(.18 + .03*breath + .07*sprint + air*(motion.vertical < 0 ? .86 : .44))
      elbow.rotation.x = .225 + .32*walk + .915*sprint - .19*drive*s*run + air*.46
    }
    rig.syncPose()
  })
  return <primitive object={rig.root} />
}
