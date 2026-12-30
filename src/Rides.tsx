import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, DoubleSide, DynamicDrawUsage, Group, InstancedMesh, MathUtils,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion, TorusGeometry, Vector3,
} from 'three'
import { createRig, joint, pair, Part } from './Traveler'

export type RideMode = 'bike' | 'boat'
export type RideMotion = {
  speed: number
  steer: number
  throttle: number
  pitch: number
  paused: boolean
}
type P = [number, number, number]
type Rig = ReturnType<typeof createRig>
type Side = Rig['sides'][number]
const turn = Math.PI * 2
const red = '#ce3829', ruby = '#92281c', cream = '#ffe6ae', gold = '#efaa47'
const chrome = '#b6c6c2', steel = '#596463', dark = '#252d33'
const rim = '#60301f', timber = '#ab5b2e', honey = '#df944a', jade = '#16736c'

// Tìm vị trí khuỷu tay trong hệ trục của ngực để cả hai bàn tay luôn
// bám đúng tay lái hoặc cán dầm. Các véc-tơ được dùng lại qua các khung hình.
function armSolver({ hips, chest }: Rig) {
  const down = new Vector3(0,-1,0)
  const axis = new Vector3(), first = new Vector3(), second = new Vector3()
  const inverse = new Quaternion()
  return ({ s, shoulder, elbow }: Side, hand: Vector3) => {
    axis.copy(hand).sub(hips.position).applyQuaternion(inverse.copy(chest.quaternion).invert())
      .sub(shoulder.position)
    const distance = MathUtils.clamp(axis.length(), .04, .5249)
    axis.normalize()
    const along = (distance*distance + .27**2 - .255**2) / (2*distance)
    const away = Math.sqrt(Math.max(0, .27**2 - along*along))
    first.set(.68*s,-1,.4)
    first.addScaledVector(axis, -first.dot(axis)).setLength(away).addScaledVector(axis, along)
    second.copy(axis).multiplyScalar(distance).sub(first)
    shoulder.quaternion.setFromUnitVectors(down, first.normalize())
    elbow.quaternion.setFromUnitVectors(down, second.normalize())
      .premultiply(inverse.copy(shoulder.quaternion).invert())
  }
}

function leg({ s, hip, knee, foot }: Side, thigh: number, bend: number, spread: number) {
  hip.rotation.set(thigh, 0, s*spread, 'ZXY')
  knee.rotation.x = -bend
  foot.rotation.set(bend-thigh, -.06*s, -s*spread)
}

const radius = .286
function wheel() {
  const part = new Part()
  // Lốp, hai vành, nan hoa đan chéo và một miếng phản quang trên nan.
  part.add(dark, new TorusGeometry(.239,.047,8,28).rotateY(Math.PI/2))
  part.add(chrome, new TorusGeometry(.2,.016,6,28).rotateY(Math.PI/2))
  part.rod(steel,[-.051,0,0],[.051,0,0],.068,12)
  for (const s of [-1,1]) {
    part.add('#53514a',new TorusGeometry(.226,.005,4,28).rotateY(Math.PI/2),[.045*s,0,0])
    part.rod(chrome,[.051*s,0,0],[.056*s,0,0],.051,12)
  }
  for (let i=0; i<20; i++) {
    const a = i*turn/20, s = i%2 ? 1 : -1
    part.rod(chrome,[.034*s,.06*Math.cos(a+.48*s),.06*Math.sin(a+.48*s)],
      [0,.196*Math.cos(a),.196*Math.sin(a)],.004,4)
  }
  part.box(gold,[0,.169,0],[.02,.022,.055])
  return part.geometry()
}

function fender(part: Part, z: number, start: number, end: number) {
  const point = (x: number, r: number, a: number): P =>
    [x,radius + Math.cos(a)*r,z + Math.sin(a)*r]
  for (let i=0; i<14; i++) {
    const a = start + (end-start)*i/14, b = start + (end-start)*(i+1)/14
    part.quad(red,point(-.046,.337,a),point(.046,.337,a),point(.046,.337,b),point(-.046,.337,b))
    for (const s of [-1,1]) {
      part.quad(red,point(.046*s,.337,a),point(.077*s,.312,a),point(.077*s,.312,b),point(.046*s,.337,b))
      part.quad(cream,point(.077*s,.312,a),point(.077*s,.302,a),point(.077*s,.302,b),point(.077*s,.312,b))
    }
  }
}

function bikeBody() {
  const body = new Part()
  fender(body,.585,-.9,1.59)
  // Khung võng, yếm trước sơn màu kem và vỏ hông.
  body.rod(ruby,[0,.282,-.082],[0,.83,-.48],.061)
  body.loft(cream,[[.257,.093,.04,-.151],[.337,.106,.049,-.164],[.5,.135,.046,-.251],
    [.606,.17,.046,-.349],[.704,.167,.066,-.392],[.854,.093,.071,-.461]],12,.55)
  body.loft(red,[[.25,.095,.143,.018],[.416,.147,.188,.087],[.583,.151,.298,.211],
    [.667,.136,.353,.279]],12,.62)
  body.loft('#4a2b25',[[.642,.145,.378,.293],[.697,.152,.39,.293],[.733,.136,.375,.293]],16,.54)
  body.loft('#985535',[[.673,.154,.391,.293],[.71,.152,.393,.293],[.744,.123,.368,.293]],16,.54)
  body.loft('#efb873',[[.683,.155,.393,.293],[.693,.155,.393,.293]],16,.54)
  body.box('#452b28',[0,.72,.368],[.307,.056,.041])
  // Lốc máy, thanh gác chân và ống xả bên phải.
  body.box(steel,[0,.253,-.048],[.241,.193,.235])
  body.rod(chrome,[-.14,.275,.028],[.14,.275,.028],.099,12)
  body.rod(steel,[-.226,.154,-.145],[.226,.154,-.145],.021)
  for (let i=0; i<5; i++) body.box(chrome,[0,.204+.028*i,-.156],[.263,.015,.084])
  body.rod(steel,[.081,.191,-.133],[.152,.16,.206],.027)
  body.rod(chrome,[.152,.16,.206],[.152,.271,.778],.058,12)
  body.rod(steel,[.152,.271,.778],[.152,.274,.79],.052,12)
  body.rod(dark,[.152,.274,.79],[.152,.277,.795],.033,10)
  body.box('#504e46',[-.087,.283,.305],[.062,.104,.575])
  for (const s of [-1,1]) {
    body.rod(dark,[.143*s,.154,-.145],[.246*s,.154,-.145],.028,8)
    body.rod(steel,[.08*s,.285,.011],[.082*s,.286,.589],.027)
    body.rod(chrome,[.099*s,.286,.585],[.118*s,.615,.445],.023)
    for (let j=0; j<5; j++) {
      body.rod(dark,[.11*s,.425+j*.031,.526-j*.013],[.11*s,.439+j*.031,.52-j*.013],.035)
    }
    body.oval(cream,[.135*s,.495,.161],[.035,.091,.161])
    body.rod(gold,[.17*s,.479,.083],[.17*s,.521,.223],.011)
    body.rod(chrome,[.125*s,.612,.471],[.152*s,.733,.649],.014)
    body.rod(chrome,[.152*s,.733,.649],[.152*s,.733,.85],.014)
    body.rod(steel,[0,.598,.8],[.157*s,.598,.8],.018)
    body.oval('#ff9417',[.157*s,.598,.804],[.044,.038,.047])
    body.oval('#ffe59b',[.157*s,.607,.843],[.023,.017,.01])
  }
  // Giá chở hàng, đèn hậu và tấm chắn bùn.
  for (let i=0;i<4;i++) body.rod(chrome,[-.153,.733,.692+i*.053],[.153,.733,.692+i*.053],.011)
  body.box(ruby,[0,.597,.735],[.174,.107,.214])
  body.box('#592329',[0,.608,.832],[.184,.097,.084])
  body.box('#f74623',[0,.618,.862],[.158,.062,.055])
  body.box('#ffad69',[0,.634,.892],[.12,.008,.005])
  body.box(dark,[0,.406,.888],[.142,.234,.034])
  body.box(cream,[0,.461,.911],[.169,.118,.016])
  for (const s of [-1,1]) body.oval(steel,[s*.063,.503,.92],[.007,.007,.004])
  body.oval(red,[.031,.475,.921],[.013,.013,.003])
  for (const s of [-1,1]) body.rod(jade,[.044*s,.442,.921],[0,.481,.921],.006)
  body.rod(jade,[-.056,.432,.921],[.056,.432,.921],.005)
  body.box('#ac261c',[0,.364,.907],[.094,.026,.012])
  return body
}

const columnZ = -.47
function handlebar() {
  const fork = new Part()
  fender(fork,-.115,-1.21,1.51)
  fork.rod(red,[0,.705,-.037],[0,1.005,0],.076)
  fork.rod(chrome,[-.254,1.011,.081],[.254,1.011,.081],.02)
  for (const s of [-1,1]) {
    fork.rod(chrome,[.077*s,radius,-.115],[.077*s,.735,-.034],.027)
    fork.rod(red,[.077*s,.6,-.06],[.077*s,.822,0],.043)
    fork.rod(dark,[.233*s,1.011,.081],[.375*s,1.011,.112],.026,10)
    fork.rod(chrome,[.233*s,1.011,.081],[.37*s,1.025,.021],.009)
    fork.rod(chrome,[.222*s,1.011,.081],[.35*s,1.202,-.023],.009)
    fork.oval(dark,[.362*s,1.219,-.024],[.066,.048,.023])
    fork.oval('#b7e3e6',[.362*s,1.219,-.011],[.058,.04,.015])
    fork.oval(gold,[.159*s,.983,-.026],[.042,.038,.044])
  }
  fork.oval(red,[0,1.005,.002],[.163,.106,.117],12)
  fork.rod(chrome,[0,1.006,-.061],[0,1.006,-.117],.093,16)
  fork.rod('#fff3c8',[0,1.006,-.119],[0,1.006,-.135],.078,16)
  fork.oval(dark,[0,1.064,.069],[.086,.039,.066])
  fork.oval(cream,[0,1.071,.075],[.072,.034,.054])
  return fork
}

function motorbike(root: Group, rider: Rig, paint: MeshStandardMaterial) {
  const { hips, chest, head, ribbon, sides } = rider
  const steering = new Group(), hand = new Vector3(), reach = armSolver(rider)
  steering.position.z = columnZ
  root.add(steering,rider.root)
  bikeBody().mesh(paint,root,[0,0,0])
  handlebar().mesh(paint,steering,[0,0,0])
  const putWheel = pair(root,wheel(),paint,1)
  const rear = joint(0,radius,.585), front = joint(0,radius,-.115)
  hips.position.set(0,.821,.094)
  let t = 0, lean = 0, speed = 0, direction = 1
  return (m: RideMotion, dt: number) => {
    t += dt
    lean = MathUtils.damp(lean,m.steer,9,dt)
    speed = MathUtils.damp(speed,m.speed,14,dt)
    const rolling = MathUtils.smoothstep(speed,.12,1.35)
    const fast = MathUtils.smoothstep(speed,1,11)
    root.rotation.set(m.pitch ?? 0,0,.057*(1-rolling)-.264*lean*fast)
    steering.rotation.y = -lean*(.204-.114*fast)
    if (m.throttle) direction = Math.sign(m.throttle)
    rear.rotation.x = (rear.rotation.x - dt*m.speed*direction/radius) % turn
    front.rotation.x = rear.rotation.x
    steering.updateMatrix()
    putWheel(0,rear)
    putWheel(1,front,steering.matrix)
    chest.rotation.x = -.201 - .085*fast + .01*Math.sin(t*2)
    head.rotation.set(.11 + fast*.054,-.18*lean,.07*fast*lean)
    ribbon.rotation.set(-.72-.68*rolling+.097*Math.sin(t*14),.22*lean,-1.05+.4*fast)
    for (const side of sides) {
      // Khi dừng, người lái chống chân trái xuống đường.
      const up = side.s === -1 ? rolling : 1
      leg(side,.09+.91*up,.12+1.082*up,.21-.043*up)
      hand.set(.307*side.s,1.011,.097).applyQuaternion(steering.quaternion).add(steering.position)
      reach(side,hand)
    }
    rider.syncPose()
  }
}

// Mặt cắt xuồng theo trục dọc. Các giá trị là khoảng dọc, nửa bề ngang và cao độ mạn.
const frames = [
  [-1.755,.027,.38],[-1.48,.202,.291],[-1.18,.345,.251],[-.72,.453,.224],
  [0,.505,.217],[.68,.475,.228],[1.15,.39,.245],[1.49,.278,.282],[1.745,.128,.328],
]

function skiff() {
  const hull = new Part()
  const side = (i: number, s: number, level: number, inset = 0): P => {
    const [z,w,h] = frames[i]
    return [s*(w*(.65+.35*level)-inset),-.19+(h+.19)*level,z]
  }
  // Bọc cả hai mặt ván, chừa gờ gỗ và nẹp xanh trên miệng xuồng.
  for (let i=1; i<frames.length; i++) {
    for (const s of [-1,1]) {
      for (const [lo,hi,color] of [[0,.4,rim],[.4,.63,timber],[.63,.82,'#bb6c34'],
        [.82,.93,jade],[.93,1,honey]] as const) {
        hull.quad(color,side(i-1,s,lo),side(i,s,lo),side(i,s,hi),side(i-1,s,hi))
      }
      hull.quad(i%2 ? timber : '#af612e',side(i-1,s,.4,.018),side(i,s,.4,.018),
        side(i,s,1,.018),side(i-1,s,1,.018))
      hull.rod(rim,side(i-1,s,1),side(i,s,1),.024)
      hull.rod(honey,side(i-1,s,.82),side(i,s,.82),.007)
      if (i<8) hull.rod(rim,side(i,s,.42,.033),side(i,s,.997,.034),.019,5)
    }
    hull.quad(rim,side(i-1,-1,0),side(i-1,1,0),side(i,1,0),side(i,-1,0))
    if (i<=2 || i>=7) {
      hull.quad(i%2 ? honey : timber,side(i-1,-1,1),side(i-1,1,1),side(i,1,1),side(i,-1,1))
    }
    // Sàn ghép dọc cong theo bề ngang của xuồng.
    for (let j=-3; j<3; j++) {
      const edge = (k: number, col: number): P => [col*frames[k][1]*.274,.071,frames[k][0]]
      hull.quad(j%2 ? '#a05a33' : '#b76937',edge(i-1,j),edge(i-1,j+1),edge(i,j+1),edge(i,j))
    }
  }
  for (const i of [0,8]) {
    hull.quad(jade,side(i,-1,0),side(i,1,0),side(i,1,1),side(i,-1,1))
    hull.rod(rim,side(i,-1,1),side(i,1,1),.022)
  }
  hull.rod(rim,[0,.29,-1.54],[0,.402,-1.54],.028)
  hull.rod(honey,[-.08,.402,-1.54],[.08,.402,-1.54],.019)
  for (let j=0; j<3; j++) {
    hull.add(cream,new TorusGeometry(.108-j*.022,.012,5,16).rotateX(Math.PI/2-.14),[0,.296,-1.353])
  }
  // Ba băng ghế, chốt gỗ và đòn đỡ.
  for (const [z,width,height] of [[-.887,.77,.218],[.27,.931,.301],[.978,.775,.229]]) {
    for (const s of [-1,1]) {
      hull.box(rim,[s*width*.372,(height+.07)/2,z],[.052,height-.07,.157])
      hull.box(honey,[0,height,z+s*.054],[width,.057,.105])
      hull.rod(rim,[s*width*.372,height,z],[s*width*.372,height+.03,z],.012)
    }
  }
  // Chiếc giỏ đan nhỏ ở đuôi xuồng giữ hoa quả và bọc lá.
  hull.loft('#8e4a21',[[.074,.175,.15,.649,-.105],[.286,.21,.177,.649,-.105]],12)
  for (let i=0;i<6;i++) {
    const y=.089+i*.037, r=.18+i*.007
    hull.loft(i%2 ? '#d48837' : '#ecad57',[[y,r,.86*r,.649,-.105],[y+.026,r+.005,.86*r+.005,.649,-.105]],12)
  }
  for (let i=0;i<8;i++) {
    const a=i*turn/8
    hull.rod('#733822',[-.105+.18*Math.cos(a),.083,.649+.151*Math.sin(a)],
      [-.105+.216*Math.cos(a),.3,.649+.186*Math.sin(a)],.009)
    hull.oval(i%3===0 ? '#7e9733' : '#eda630',[-.105+.134*Math.cos(a),.293,.649+.115*Math.sin(a)],[.052,.053,.052])
  }
  hull.oval('#ffca54',[-.103,.318,.638],[.084,.071,.086])
  hull.box('#648345',[.205,.138,.62],[.179,.122,.198])
  hull.box(cream,[.205,.138,.62],[.018,.127,.202])
  hull.box(cream,[.205,.138,.62],[.183,.13,.018])
  return hull
}

function paddle() {
  const oar = new Part()
  oar.rod(honey,[0,0,0],[0,-1.265,0],.023,8)
  oar.rod(rim,[-.084,0,0],[.084,0,0],.026,8)
  oar.loft(timber,[[-1.595,.068,.015],[-1.554,.104,.022],[-1.279,.085,.023],[-1.091,.022,.022]],10,.6)
  oar.loft(jade,[[-1.498,.103,.024],[-1.436,.099,.025]],10,.6)
  oar.rod(honey,[0,-1.105,.008],[0,-1.445,.019],.015,6)
  return oar
}

// Tất cả vệt nước nằm trong một lưới mờ, trượt từ mũi ra sau theo quãng đường.
function wake(root: Group) {
  const geometry = new BufferGeometry()
  const positions = new BufferAttribute(new Float32Array(2*20*6*3),3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('position',positions)
  const foam = new MeshBasicMaterial({ color: '#d5fff0', transparent: true, depthWrite: false, side: DoubleSide })
  foam.forceSinglePass = true
  const spray = new Mesh(geometry,foam)
  spray.frustumCulled = false
  root.add(spray)
  let distance = 0
  return (speed: number, direction: number, dt: number) => {
    distance = (distance + dt*speed*.25)%1
    spray.visible = speed>.06
    if (!spray.visible) return
    spray.rotation.y = direction<0 ? Math.PI : 0
    foam.opacity = .48*Math.min(1,speed/2)
    let i=0
    for (const s of [-1,1]) {
      for (let j=0;j<20;j++) {
        const f = (distance+j*.15+(s+1)*.074)%1, z = -1.2+f*3.97
        const x = s*(.38+.695*f+.066*Math.sin(j*17))
        const length = (.09+.086*Math.cos(j*19))*Math.sin(Math.PI*f)
        const w = .025*Math.sin(f*Math.PI)
        positions.setXYZ(i++,x-s*length*.3,.023,z-length)
        positions.setXYZ(i++,x-w,.023,z)
        positions.setXYZ(i++,x+w,.023,z)
        positions.setXYZ(i++,x-w,.023,z)
        positions.setXYZ(i++,x+w,.023,z)
        positions.setXYZ(i++,x+s*length*.38,.023,z+length)
      }
    }
    positions.needsUpdate = true
  }
}

function rowboat(root: Group, rider: Rig, paint: MeshStandardMaterial) {
  const hull = new Group(), hand = new Vector3(), reach = armSolver(rider)
  const { hips, chest, head, ribbon, sides } = rider
  hull.add(rider.root)
  root.add(hull)
  skiff().mesh(paint,hull,[0,0,0])
  const oar = paddle().mesh(paint,hull,[0,0,0])
  const ripple = wake(root)
  hips.position.set(0,.416,.27)
  for (const side of sides) leg(side,1.556,.65,.126)
  rider.syncPose()
  let t=0, phase=0, force=0, turnRate=0, direction=1
  return (m: RideMotion, dt: number) => {
    t += dt
    turnRate = MathUtils.damp(turnRate,m.steer,5,dt)
    force = MathUtils.damp(force, Math.max(Math.abs(m.throttle), Math.abs(turnRate)*.62), 6,dt)
    if (m.throttle) direction = Math.sign(m.throttle)
    phase = (phase + direction*dt*turn*(.65 + .057*m.speed)) % turn
    const swing = Math.cos(phase)*force, pull = Math.sin(phase)*force
    const lift = Math.max(0,-pull)
    hull.position.y = .013*Math.sin(t*2.44) - .008*pull
    hull.rotation.set(.012*Math.sin(t*1.5)+.021*swing,0,.016*Math.sin(t*1.84)-.04*turnRate-.036*pull)
    chest.rotation.set(-.094-.079*swing,.286*swing,-.051*pull)
    head.rotation.set(.048+.042*swing,-.216*swing-.12*turnRate,.033*pull)
    ribbon.rotation.set(-.89-.29*force+.09*Math.sin(t*6),.08*pull,-1.05+.13*Math.sin(t*3))
    // Lúc kéo, lá dầm chìm vào nước. Lúc vươn tay, lá dầm nhấc sang bên.
    oar.position.set(.025,1.064-.054*pull,-.124+.02*swing)
    oar.rotation.set(.455*swing-.44*(1-force),0,.617+.307*lift+.206*(1-force))
    for (const side of sides) {
      hand.set(0,side.s===1 ? -.523 : 0,0).applyQuaternion(oar.quaternion).add(oar.position)
      reach(side,hand)
    }
    rider.syncPose(false)
    ripple(m.speed,direction,dt)
  }
}

function buildRide(mode: RideMode) {
  const root = new Group(), rider = createRig(mode==='bike')
  const paint = new MeshStandardMaterial({vertexColors:true, roughness:.7, side:DoubleSide})
  const update = mode==='bike' ? motorbike(root,rider,paint) : rowboat(root,rider,paint)
  update({speed:0,steer:0,pitch:0,throttle:0,paused:false},0)
  return {root, update}
}

export function Ride({ mode, motion }: { mode: RideMode; motion: RideMotion }) {
  const ride = useMemo(()=>buildRide(mode),[mode])
  useEffect(()=>()=>{
    const materials = new Set<MeshStandardMaterial | MeshBasicMaterial>()
    ride.root.traverse(obj=>{
      if (obj instanceof InstancedMesh) obj.dispose()
      if (obj instanceof Mesh) {
        obj.geometry.dispose()
        materials.add(obj.material)
      }
    })
    materials.forEach(material=>material.dispose())
  },[ride])
  useFrame((_,dt)=>{
    if (!motion.paused) ride.update(motion,Math.min(.1,dt))
  })
  return <primitive object={ride.root} />
}
