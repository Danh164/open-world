import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, DynamicDrawUsage, Group, IcosahedronGeometry,
  InstancedMesh, MathUtils, Mesh, MeshStandardMaterial, Object3D, Quaternion, Sphere, SphereGeometry, Vector3,
} from 'three'
import { joint, pair } from './Traveler'

type Point = [number, number, number]
type Motion = { speed: number; paused: boolean }
type Coat = { hide: string; shade: string; face: string; cloth: string; trim: string; dark: string }
const sides = [-1, 1]
const tau = Math.PI*2
const black = '#37282a', gold = '#ffc943', skin = '#de905c', wood = '#92502b', rope = '#e5ae5b'
const offset = .61, driverZ = 2.28

// Gộp chi tiết tĩnh theo bộ phận. Các đoạn chân cùng loại được vẽ chung bằng instancing.
class Part {
  private xyz: number[] = []
  private rgb: number[] = []

  private add(color: string, g: BufferGeometry) {
    const c = new Color(color), p = g.getAttribute('position')
    for (let i = 0; i < (g.index?.count ?? p.count); i++) {
      const k = g.index?.getX(i) ?? i
      this.xyz.push(p.getX(k), p.getY(k), p.getZ(k))
      this.rgb.push(c.r, c.g, c.b)
    }
    g.dispose()
  }

  oval(color: string, p: Point, scale: Point, tilt = 0, n = 8) {
    this.add(color, new SphereGeometry(1, n, 6).scale(...scale).rotateX(tilt).translate(...p))
  }

  box(color: string, p: Point, size: Point, tilt = 0) {
    this.add(color, new BoxGeometry(...size).rotateX(tilt).translate(...p))
  }

  stick(color: string, a: Point, b: Point, r: number, tip = r, n = 7) {
    const start = new Vector3(...a)
    const line = new Vector3(...b).sub(start)
    const middle = start.addScaledVector(line, .5)
    const shaft = new CylinderGeometry(tip, r, line.length(), n)
    shaft.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0,1,0), line.normalize()))
    this.add(color, shaft.translate(middle.x, middle.y, middle.z))
  }

  // Các lát cắt từ ức đến mông, xếp dọc trục thân bò.
  body(color: string, sections: [z:number, y:number, rx:number, ry:number][]) {
    const c = new Color(color)
    const rings = sections.map(([z,y,rx,ry]) => Array.from({ length:12 }, (_,i): Point =>
      [rx*Math.cos(tau*i/12), y+ry*Math.sin(tau*i/12), z]))
    const triangle = (a:Point, b:Point, d:Point) => {
      this.xyz.push(...a,...b,...d)
      for (let i=0;i<3;i++) this.rgb.push(c.r,c.g,c.b)
    }
    for (let i=0;i<12;i++) {
      const j = (i+1)%12
      for (let k=1;k<rings.length;k++) {
        const a = rings[k-1], b = rings[k]
        triangle(a[i],a[j],b[i])
        triangle(a[j],b[j],b[i])
      }
      const front = rings[0], rear = rings[rings.length-1]
      if (i && j) {
        triangle(front[0],front[j],front[i])
        triangle(rear[0],rear[i],rear[j])
      }
    }
  }

  geometry(y = 0, z = 0) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.xyz),3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(this.rgb),3))
    g.translate(0,-y,-z)
    g.computeVertexNormals()
    return g
  }
}

function torso({ hide, shade, face, cloth, trim }: Coat) {
  const body = new Part()
  body.body(hide, [
    [-.82,1.09,.168,.225],[-.63,1.03,.327,.37],[-.39,1.025,.345,.41],
    [-.05,.978,.367,.405],[.25,.99,.327,.365],[.46,1.051,.346,.364],
    [.625,1.036,.336,.359],[.748,1.028,.28,.285],[.813,1.05,.159,.205],
  ])
  // U vai, nếp da cổ và bắp đùi.
  body.oval(face,[0,1.346,-.453],[.235,.229,.259],-.15,10)
  body.stick(hide,[0,1.038,-.618],[0,1.285,-.985],.303,.18,10)
  body.oval(shade,[0,.936,-.798],[.1,.168,.266],.526)
  for (const s of sides) {
    body.oval(hide,[s*.192,.959,.55],[.181,.34,.231],-.15)
    body.oval(hide,[s*.19,1,-.525],[.162,.292,.193],.2)
    body.stick(cloth,[s*.176,1.33,-.808],[s*.25,.99,-.761],.037)
    body.stick(cloth,[s*.25,.99,-.761],[0,.782,-.837],.039)
    for (let i=0;i<3;i++) {
      const x = s*(.234-.067*i), y = .992-.056*i
      body.oval(gold,[x,y,-.804],[.038,.042,.044],0,6)
      body.stick(i%2 ? trim : cloth,[x,y,-.806],[x,y-.129,-.846],.012,.043)
    }
  }
  return body.geometry(1.04)
}

function head({ face, hide, shade, cloth, trim }: Coat) {
  const p = new Part()
  p.oval(face,[0,1.276,-1.12],[.22,.248,.207],.08,12)
  p.stick(hide,[0,1.312,-1.19],[0,1.073,-1.41],.168,.115,10)
  p.oval('#af7458',[0,1.044,-1.43],[.148,.097,.118],.4,10)
  p.oval(shade,[0,.985,-1.365],[.119,.061,.092])
  p.stick(trim,[0,1.5,-1.128],[0,1.259,-1.296],.031)
  for (const s of sides) {
    const base: Point = [s*.132,1.429,-1.088]
    const mid: Point = [s*.361,1.605,-1.048]
    const tip: Point = [s*.408,1.772,-1.099]
    p.stick('#c2915f',base,mid,.082,.048)
    p.stick('#704936',mid,tip,.051,.026)
    p.stick(black,tip,[s*.377,1.907,-1.159],.027,.002)
    p.stick(cloth,[s*.185,1.47,-1.079],[s*.259,1.527,-1.067],.082,.067)
    p.stick(gold,[s*.233,1.508,-1.072],[s*.252,1.522,-1.07],.074,.071)
    p.stick(shade,[s*.13,1.322,-1.069],[s*.395,1.234,-.991],.079,.016)
    p.stick('#c08065',[s*.18,1.32,-1.116],[s*.353,1.253,-1.049],.037,.008)
    p.oval(black,[s*.159,1.298,-1.261],[.032,.036,.033])
    p.oval('#fff2d0',[s*.171,1.313,-1.285],[.009,.01,.009],0,5)
    p.oval('#51332e',[s*.068,1.066,-1.524],[.029,.019,.016],0,6)
    p.stick(cloth,[s*.165,1.393,-1.233],[0,1.376,-1.336],.025)
    p.stick(wood,[s*.201,1.39,-1.095],[s*.162,1.087,-1.391],.016)
    p.stick(cloth,[s*.16,1.087,-1.39],[0,1.151,-1.463],.019)
    p.oval(gold,[s*.164,1.097,-1.384],[.026,.027,.027],0,6)
  }
  p.oval(gold,[0,1.371,-1.347],[.056,.062,.022])
  p.oval(cloth,[0,1.375,-1.365],[.028,.038,.016])
  return p.geometry(1.268,-.94)
}

function tail({ shade }: Coat) {
  const p = new Part()
  p.stick(shade,[0,0,0],[0,-.222,.135],.035,.024)
  p.stick(shade,[0,-.218,.134],[0,-.642,.184],.024,.018)
  p.stick('#533936',[0,-.59,.173],[0,-.765,.159],.027,.049)
  p.stick('#392d2a',[0,-.754,.16],[0,-.857,.134],.049,.008)
  return p.geometry()
}

const upperLength = .495, lowerLength = .475
function limbs({ hide, shade, face }: Coat) {
  const parts = [new Part(), new Part(), new Part(), new Part()]
  const [fore, rear, shin, hoof] = parts
  fore.stick(hide,[0,.021,0],[0,-upperLength,0],.114,.061)
  fore.oval(hide,[0,-.115,0],[.118,.21,.123])
  rear.oval(hide,[0,-.079,-.035],[.141,.236,.165],.21)
  rear.stick(hide,[0,-.115,-.036],[0,-upperLength,0],.121,.057)
  shin.oval(face,[0,0,0],[.068,.082,.07])
  shin.stick(face,[0,0,0],[0,-lowerLength,0],.058,.037)
  shin.stick(shade,[0,-.34,0],[0,-lowerLength,0],.045,.049)
  shin.oval(shade,[0,-.422,0],[.054,.065,.055])
  for (const s of sides)
    hoof.stick('#493632',[s*.034,-.085,-.031],[s*.025,.018,0],.044,.031,6)
  return parts.map(p => p.geometry())
}

// Ách gỗ nối đôi bò với thanh kéo giữa và bàn bừa phía sau.
function rigging({ cloth, trim }: Coat, p: Part) {
  p.stick(wood,[-1.236,1.435,-.783],[1.236,1.435,-.783],.065,.065,10)
  p.stick(wood,[0,1.455,-.77],[0,.125,2.27],.055,.078,8)
  for (const s of sides) {
    p.stick(wood,[0,.435,1.535],[s*.774,.119,2.295],.042)
    p.box('#633b2c',[s*.677,.109,2.27],[.136,.124,.495])
    p.stick(trim,[1.1*s,1.435,-.783],[1.233*s,1.435,-.783],.072)
    p.oval(gold,[1.235*s,1.435,-.783],[.043,.073,.074])
    for (const x of [.073,.317,.898]) {
      p.stick(rope,[s*(x-.05),1.435,-.783],[s*(x+.05),1.435,-.783],.072)
      p.stick(cloth,[s*(x-.028),1.435,-.783],[s*(x+.028),1.435,-.783],.075)
      if (x>.1) p.stick(wood,[s*x,1.487,-.783],[s*x,1.01,-.822],.023)
    }
    // Tua trang trí hai đầu ách.
    p.oval(cloth,[1.071*s,1.389,-.784],[.067,.067,.067])
    p.stick(cloth,[s*1.071,1.395,-.78],[s*1.106,1.086,-.672],.018,.053)
    p.stick(gold,[s*1.101,1.126,-.687],[s*1.105,1.102,-.68],.052,.055)
    p.stick('#663b29',[s*.317,1.43,-.783],[s*.23,1.107,1.725],.011)
  }
  for (let i=0;i<3;i++) p.box(i===1 ? '#c48847' : '#a26134',[0,.147,2.109+.161*i],[1.924,.088,.149])
  for (let i=-7;i<=7;i++) p.stick('#643c2a',[i*.125,.154,2.133],[i*.125,-.042,2.22],.022,.015)
  p.box(cloth,[0,.153,2.518],[1.92,.093,.025])
  for (const s of sides) p.box(trim,[s*.814,.155,2.534],[.082,.097,.01])
  return p.geometry()
}

function driver({ cloth, trim, dark }: Coat) {
  const legs = new Part(), body = new Part(), scarf = new Part()
  const pants = '#20374a', cream = '#ffebbd'
  for (const s of sides) {
    const hip: Point = [s*.105,.827,driverZ]
    const knee: Point = [s*.215,.56,driverZ-.22+s*.076]
    const ankle: Point = [s*.272,.288,driverZ+s*.09]
    legs.stick(pants,hip,knee,.126,.096)
    legs.oval(pants,knee,[.102,.105,.104])
    legs.stick(pants,knee,ankle,.092,.067)
    legs.stick('#376379',[s*.25,.383,driverZ-.081+s*.086],[s*.257,.348,driverZ-.047+s*.087],.084)
    legs.oval('#563732',[ankle[0],.236,ankle[2]-.041],[.081,.058,.138])
    const shoulder: Point = [s*.201,1.223,2.129]
    const elbow: Point = [s*.319,1.063,1.948]
    const hand: Point = [s*.23,1.107,1.725]
    body.stick(cream,shoulder,elbow,.103,.081)
    body.oval(cream,shoulder,[.112,.106,.108])
    body.stick(skin,elbow,hand,.071,.046)
    body.oval(skin,hand,[.057,.069,.061])
    body.oval(trim,elbow,[.086,.085,.084])
    body.stick(dark,[s*.244,1.102,1.77],[s*.258,1.093,1.8],.059)
  }
  legs.oval(pants,[0,.8,driverZ],[.221,.121,.153])
  body.stick(cloth,[0,.786,2.315],[0,1.239,2.136],.204,.233,12)
  body.stick(dark,[0,.842,2.289],[0,.908,2.263],.218,.221,12)
  body.stick(trim,[0,.864,2.283],[0,.884,2.273],.222,.223,12)
  body.stick(skin,[0,1.202,2.143],[0,1.357,2.091],.093)
  body.oval(trim,[0,1.279,2.146],[.206,.081,.195])
  // Viền áo và biểu tượng hai đỉnh núi trên lưng.
  for (const s of sides) {
    body.stick(dark,[s*.172,1.216,2.288],[s*.145,.927,2.419],.023)
    body.stick(trim,[s*.115,1.021,2.469],[s*.046,1.124,2.423],.015)
    body.stick(trim,[s*.046,1.124,2.423],[0,1.053,2.456],.015)
    body.stick(trim,[s*.1,.982,2.487],[0,.982,2.496],.009)
  }
  body.oval(gold,[0,1.165,2.422],[.025,.025,.014])
  body.oval(skin,[0,1.463,2.061],[.163,.183,.158],-.18,12)
  body.oval(black,[0,1.49,2.122],[.18,.182,.148],-.23,10)
  for (const s of sides) {
    body.oval(skin,[s*.159,1.439,2.068],[.03,.044,.034])
    body.oval(black,[s*.069,1.464,1.922],[.013,.02,.011],0,6)
    body.stick(cloth,[s*.193,1.584,2.04],[s*.089,1.331,1.976],.011)
  }
  body.oval('#ad5036',[0,1.386,1.918],[.03,.007,.01])
  body.stick(dark,[0,1.534,2.078],[0,1.558,2.078],.371,.37,24)
  body.stick('#efb660',[0,1.556,2.078],[0,1.788,2.078],.371,.013,24)
  for (const r of [.122,.207,.29,.349]) {
    const y = 1.556 + (.371-r)*.648
    body.stick('#d28c40',[0,y,2.078],[0,y+.005,2.078],r+.003,r-.004,24)
  }
  body.stick(trim,[0,1.763,2.078],[0,1.802,2.078],.056,.015,16)
  for (const s of sides) {
    scarf.stick(cloth,[0,0,0],[s*.081,-.052,.291],.029,.045)
    scarf.stick(trim,[s*.069,-.045,.258],[s*.075,-.048,.276],.046)
  }
  return { legs, body:body.geometry(.817,driverZ), scarf:scarf.geometry() }
}

function buildTeam(rival: boolean) {
  const coat: Coat = rival
    ? { hide:'#d69359', shade:'#884a2d', face:'#bf7441', cloth:'#1386a4', trim:'#a2edee', dark:'#183c5b' }
    : { hide:'#fff1cc', shade:'#d3ae80', face:'#ebd5ad', cloth:'#da3723', trim:'#ffcc46', dark:'#842720' }
  const root = new Group()
  const material = new MeshStandardMaterial({ vertexColors:true, roughness:.92 })
  const attach = (parent: Object3D, geometry: BufferGeometry, position: Point) => {
    const mesh = new Mesh(geometry,material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.position.set(...position)
    parent.add(mesh)
    return mesh
  }
  const putBody = pair(root,torso(coat),material,2.3)
  const putFace = pair(root,head(coat),material,2.8)
  const putTail = pair(root,tail(coat),material,2.6)
  const cattle = sides.map(side => ({
    body:joint(offset*side,1.04,0), face:joint(0,.228,-.94), tailMesh:joint(0,.269,.724),
  }))
  const [fore, rear, shins, hooves] = limbs(coat).map((g,i) => {
    const mesh = new InstancedMesh(g, material, i<2?4:8)
    mesh.castShadow = mesh.receiveShadow = true
    // Ma trận đổi mỗi khung hình, dùng giới hạn chung bao trọn cả hai con bò.
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.boundingSphere = new Sphere(new Vector3(0,.64,0),1.85)
    root.add(mesh)
    return mesh
  })
  const rider = driver(coat)
  // Hai chân người điều khiển đứng cố định trên bừa, có thể gộp vào cùng lưới.
  const harrow = attach(root, rigging(coat,rider.legs), [0,0,0])
  const driverBody = attach(harrow,rider.body,[0,.817,driverZ])
  const scarf = attach(driverBody,rider.scarf,[-.15,.451,.004])
  const mud = new InstancedMesh(new IcosahedronGeometry(1),new MeshStandardMaterial({roughness:1}),48)
  mud.instanceMatrix.setUsage(DynamicDrawUsage)
  mud.frustumCulled = false
  mud.count = 0
  root.add(mud)
  const drops = Array.from({length:48}, (_,i) => {
    mud.setColorAt(i,new Color(['#84482b','#dca463','#a5693d','#f4c687'][i%4]))
    return {x:0, y:0, z:0, vx:0, vy:0, vz:0, radius:0}
  })
  const pose = new Object3D()
  function place(batch: InstancedMesh, i:number, x:number, y:number, z:number, angle:number, scale=1) {
    pose.position.set(x,y,z)
    pose.scale.set(1,scale,1)
    pose.rotation.set(angle,0,0)
    pose.updateMatrix()
    batch.setMatrixAt(i,pose.matrix)
  }
  let nextDrop = 0
  function splash(x:number, z:number, pace:number) {
    for (let k=0;k<3;k++) {
      const a = drops[nextDrop]
      nextDrop = (nextDrop+1) % drops.length
      a.x=x
      a.y=.04
      a.z=z
      a.vx=(Math.random()-.5)*3
      a.vy=(1.2 + Math.random()*2.15)*(.56+.44*pace)
      a.vz=1+Math.random()*1.5
      a.radius=.02+Math.random()*.04
    }
  }
  function animateMud(dt:number, speed:number) {
    let count = 0
    for (const a of drops) {
      if (a.y<=0) continue
      a.x += dt*a.vx
      a.y += dt*a.vy - 4.905*dt*dt
      a.vy -= dt*9.81
      a.z += dt*(speed+a.vz)
      pose.position.set(a.x,a.y,a.z)
      pose.rotation.set(-.69,0,0)
      pose.scale.set(a.radius*.82,a.radius,a.radius*1.63)
      pose.updateMatrix()
      mud.setMatrixAt(count++,pose.matrix)
    }
    mud.count=count
    if (count) mud.instanceMatrix.needsUpdate=true
  }

  // Giai đoạn trụ ngắn dần khi tăng tốc. Hai chân sau đạp trước, sau đó hai chân trước
  // tiếp đất. Giải góc của hai đoạn chân từ vị trí móng để giữ móng trên mặt ruộng.
  const previous = new Float32Array(8)
  let phase = rival ? .42 : 0, clock = rival ? 2.1 : 0
  function animate(speed:number,dt:number) {
    const stride = Math.min(speed/1.4,1)
    const run = MathUtils.smoothstep(speed,2,8)
    const rate = (.92 + .124*speed)*stride
    const contact = speed>0 ? Math.min(.5, .92*rate/speed) : .5
    const reach = rate>0 ? Math.min(.46,.5*speed*contact/rate) * stride : 0
    clock += dt
    phase = (phase+rate*dt)%1
    for (let i=0;i<2;i++) {
      const { body, face, tailMesh } = cattle[i]
      const cycle = phase + i*.063
      const angle = tau*cycle
      const bob = .004*Math.sin(2.42*clock+i)-stride*(.018+.026*run)*Math.cos(2*angle-1.8)
      const pitch = .067 * run * Math.sin(angle-.8)
      body.position.y = 1.04+bob
      body.rotation.x = pitch
      face.rotation.x = .04*Math.sin(1.76*clock+i)+stride*(.082*Math.sin(angle+.3)-.078)
      face.rotation.y = .043*Math.cos(1.44*clock+i)
      tailMesh.rotation.x = -.24 - stride*(.42+.15*Math.sin(angle))
      tailMesh.rotation.z = .24*Math.sin(clock*3.67+i*1.9) + stride*.16*Math.sin(angle)
      const transform = putBody(i,body)
      putFace(i,face,transform)
      putTail(i,tailMesh,transform)
      for (let j=0;j<4;j++) {
        const front = j<2, sign = front ? 1 : -1
        const side = j%2, index = i*4+j
        const x = body.position.x+sides[side]*.192
        const z = front ? -.493 : .532
        const y = body.position.y-.104-z*Math.sin(pitch)
        const step = (cycle+1 - side*(.5-.354*run) - (front ? .25+.19*run : 0)) % 1
        const flight = Math.max(0,(step-contact)/(1-contact))
        const lift = Math.sin(flight*Math.PI)*stride
        const swing = flight ? -Math.cos(flight*Math.PI) : 1-2*step/contact
        const forward = reach*swing + lift*(front ? -.127 : .126)
        const toe = lift*(front ? -.91 : -.55)
        const ankle = .09+lift*(.151+.183*run)
        const dy = y-ankle
        const length = Math.hypot(dy,forward)
        const stretch = Math.max(1, length/(upperLength+lowerLength))
        const L = length/stretch
        const base = Math.atan2(forward,dy)
        const thigh = base+sign*Math.acos(Math.min(1,(L*L+upperLength**2-lowerLength**2)/(2*L*upperLength)))
        const shin = base-sign*Math.acos(Math.min(1,(L*L+lowerLength**2-upperLength**2)/(2*L*lowerLength)))
        place(front?fore:rear,i*2+side,x,y,z,thigh,stretch)
        place(shins,index,x,y-upperLength*stretch*Math.cos(thigh),z-upperLength*stretch*Math.sin(thigh),shin,stretch)
        place(hooves,index,x,ankle,z-forward,toe)
        if (speed>1 && previous[index]<contact && step>=contact) splash(x,z-forward,run)
        previous[index] = step
      }
    }
    fore.instanceMatrix.needsUpdate = rear.instanceMatrix.needsUpdate = true
    shins.instanceMatrix.needsUpdate = hooves.instanceMatrix.needsUpdate = true
    harrow.position.y = stride*.01*(1+Math.sin(tau*phase*3))
    driverBody.rotation.x = -.031 * Math.sin(clock*1.85) - stride*(.09 + .056*Math.sin(phase*tau*2))
    driverBody.rotation.z = .081*stride*Math.sin(phase*tau+.44)
    scarf.rotation.x = .36-.44*stride+.19*Math.sin(5*clock+phase*tau)
    scarf.rotation.y = -.31+.217*Math.cos(clock*6.12)
    animateMud(dt,speed)
  }
  animate(0,0)
  function dispose() {
    const seen = new Set<BufferGeometry>()
    root.traverse(child=>{
      if (child instanceof Mesh) seen.add(child.geometry)
      if (child instanceof InstancedMesh) child.dispose()
    })
    for (const g of seen) g.dispose()
    material.dispose()
    mud.material.dispose()
  }
  return { root, animate, dispose }
}

export function OxTeam({ rival, motion }: { rival: boolean; motion: Motion }) {
  const team = useMemo(() => buildTeam(rival), [rival])
  useEffect(() => team.dispose, [team])
  useFrame((_,delta) => {
    if (!motion.paused) team.animate(MathUtils.clamp(motion.speed,0,15),Math.min(delta,.1))
  })
  return <primitive object={team.root} />
}
