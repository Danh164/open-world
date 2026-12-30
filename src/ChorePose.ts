import { DynamicDrawUsage, Group, InstancedMesh, MathUtils, Mesh, Object3D, Quaternion, Vector3 } from 'three'
import { armSolver, Part, type createRig } from './Traveler'

type Rig=ReturnType<typeof createRig>
const {lerp,smoothstep}=MathUtils
const wave=(t:number)=>Math.sin(t*Math.PI*2)
const gold='#ffce60', cane='#dc8635', bark='#85451f', jade='#228778'

function wateringCan() {
  const p=new Part()
  // Gốc đạo cụ ở giữa quai xách. Khi nghiêng bình, cả vòi và nước xoay quanh bàn tay.
  p.loft(jade,[[-.402,.142,.154],[-.383,.165,.18],[-.156,.15,.154],[-.139,.133,.144]],12)
  p.loft('#65dfbe',[[-.377,.168,.182],[-.353,.167,.18]],12)
  p.loft('#ffd473',[[-.215,.156,.163],[-.194,.155,.162]],12)
  p.oval('#134650',[0,-.142,0],[.106,.008,.113])
  p.oval('#8ce7f2',[0,-.137,0],[.092,.007,.097])
  for(const side of [-1,1]) {
    p.rod(jade,[0,-.16,side*.14],[0,-.032,side*.118],.018)
    p.rod('#155a54',[0,-.032,side*.118],[0,0,side*.067],.018)
    p.oval(gold,[side*.155,-.275,0],[.012,.047,.047])
  }
  p.rod(cane,[0,0,-.08],[0,0,.08],.024)
  p.rod(jade,[0,-.319,-.107],[0,-.041,-.51],.041)
  p.rod('#175c55',[0,-.05,-.495],[0,-.005,-.551],.06)
  p.rod(gold,[0,-.01,-.542],[0,0,-.56],.091,10)
  return p
}

function basket() {
  const p=new Part()
  p.loft('#bc6b31',[[-.146,.113,.1],[-.126,.118,.106],[0,.163,.132]],12)
  for(let i=0;i<4;i++) {
    const y=-.014-i*.033, w=.165-.011*i, d=.135-.007*i
    p.loft(i?cane:gold,[[y-.011,w,d],[y+.006,w+.004,d+.003]],12)
  }
  p.oval(bark,[0,.001,0],[.158,.01,.126],10)
  for(let i=0;i<10;i++) {
    const a=i*Math.PI/5
    p.rod(gold,[.105*Math.cos(a),-.136,.099*Math.sin(a)],[.163*Math.cos(a),-.002,.131*Math.sin(a)],.005)
  }
  return p
}

function cob() {
  const p=new Part()
  p.loft('#f99019',[[-.093,.039,.039],[.069,.069,.069],[.205,.054,.054],[.254,.014,.014]],9)
  for(let i=0;i<8;i++) {
    const y=i*.024+.04, r=.074-.0023*i
    p.loft(i%2?'#ffe275':'#ffc222',[[y,r,r],[y+.017,r,r]],9)
  }
  for(const s of [-1,1]) p.loft(s===1?'#9dcb39':'#559a37',[
    [-.124,.031,.036],[-.024,.056,.066,0,s*.024],[.151,.006,.004,0,s*.124],
  ],7)
  return p
}

const garden=['mango','palm','rice','flower']

function produce(type:string) {
  const p=new Part()
  if(type==='mango') {
    p.loft('#ffa81c',[[-.134,.02,.017,0,.03],[-.086,.076,.077,0,.016],[.025,.107,.091],[.101,.079,.078],[.13,.022,.022]])
    p.rod('#794913',[0,.106,0],[0,.167,.021],.011)
    p.oval('#568b29',[.071,.143,.017],[.079,.021,.046])
  } else if(type==='palm') {
    p.oval('#532f40',[0,.026,0],[.129,.138,.128],10)
    p.oval('#ced447',[0,.119,0],[.118,.067,.113],10)
    p.rod('#5d8d25',[0,.17,0],[0,.207,.032],.017)
  } else if(type==='flower') {
    for(let i=-1;i<=1;i++) {
      p.rod('#65a43c',[0,-.086,0],[i*.113,.204,0],.009)
      for(let j=0;j<3;j++) {
        p.oval(j===2?'#ffca25':'#ffe95c',[i*(.12-.017*j),.165-.043*j,(j-1)*.043],[.038,.06,.047],6)
        p.oval('#80b32e',[i*(.1-.023*j),.126-.035*j,.03],[.057,.017,.023],6)
      }
    }
  } else {
    p.loft(cane,[[-.036,.041,.036],[.021,.102,.086],[.057,.123,.094]],10)
    p.oval('#fff4d4',[0,.05,0],[.113,.06,.091])
    for(let i=0;i<8;i++) p.oval('#ffe8b3',[Math.cos(i)*.062,.094,Math.sin(i)*.049],[.011,.009,.02],5)
  }
  return p
}

function tools(rig:Rig,type:string) {
  const group=new Group()
  const add=(p:Part)=>p.mesh(rig.material,group,[0,0,0])
  const carry=type==='pick' || type==='collect' || garden.includes(type)
  const sprinkle=type==='water' || type==='sow' || type==='feed' || type==='treat'
  const can=type==='water'?add(wateringCan()):null
  const bucket=carry || type==='sow' || type==='feed'?add(basket()):null
  let item:Mesh|null=null
  if(type==='pick') item=add(cob())
  if(garden.includes(type)) item=add(produce(type))
  if(type==='collect' || type==='play') {
    const p=new Part()
    if(type==='play') {
      p.oval('#ff7624',[0,0,0],[.108,.108,.108],10)
      p.rod('#ffdf7d',[0,-.01,0],[0,.01,0],.11,10)
    } else p.loft('#fff0cf',[[-.082,.012,.012],[-.057,.058,.058],[0,.069,.069],[.065,.045,.045],[.09,.009,.009]],10)
    item=add(p)
  }
  if(bucket && !carry) {
    const p=new Part()
    for(let i=0;i<14;i++) p.oval(i%2?gold:'#f3a828',[
      .107*Math.cos(i*2.4)*Math.sqrt(i/14),.012+.016*(1-i/14),.085*Math.sin(i*2.4)*Math.sqrt(i/14),
    ],[.033,.024,.021],5)
    p.mesh(rig.material,bucket,[0,0,0])
  }
  let drops:InstancedMesh|null=null
  if(sprinkle) {
    const p=new Part()
    p.oval(can?'#93edff':type==='treat'?'#d58a48':gold,[0,0,0],[1,1,1],5)
    drops=new InstancedMesh(p.geometry(),rig.material,can?42:18)
    drops.instanceMatrix.setUsage(DynamicDrawUsage)
    drops.frustumCulled=false
    group.add(drops)
  }
  rig.root.add(group)
  return {can,bucket,item,drops,dispose() {
    group.removeFromParent()
    group.traverse(o=>{
      if(o instanceof Mesh) o.geometry.dispose()
      if(o instanceof InstancedMesh) o.dispose()
    })
  }}
}

export function createChorePose(rig:Rig) {
  const {hips,chest,head,ribbon,sides}=rig
  const reach=armSolver(rig)
  const upper=new Quaternion(), lower=new Quaternion()
  const left=new Vector3(), right=new Vector3(), start=new Vector3()
  const grain=new Object3D()
  let current:string|null=null, kit:ReturnType<typeof tools>|null=null
  function dispose() {
    kit?.dispose()
    kit=null
    current=null
  }
  function update(type:string|null,t:number) {
    if(current!==type) {
      dispose()
      current=type
      if(type) kit=tools(rig,type)
    }
    if(!kit || !type) return
    const {can,bucket,item,drops}=kit
    const step=(a:number,b:number)=>smoothstep(t,a,b)
    const blend=step(0,type==='play'?.095:.21)*(1-step(.8,1))
    const bend=step(.035,.29)*(1-step(.64,.94))
    const lift=step(.425,.715)
    const toss=step(.2,.55)
    const stroke=wave(t*3.15)
    let crouch=.09, lean=.3, twist=.035, nod=-.4, roll=0
    left.set(-.245,.887,-.399)
    right.set(.175,.93,-.449)
    if(type==='water') {
      crouch=.076
      lean=.285
      nod=-.51
      roll=-.066
      right.set(.32+.122*stroke,.979+.084*bend,-.437-.071*bend)
      left.set(-.234,.747,-.253)
    } else if(type==='sow' || type==='feed') {
      const low=type==='sow'
      crouch=low?.211:.093
      lean=low?.507:.349
      twist=.14*toss-.095
      roll=.063-.09*toss
      left.set(-.196,low?.726:.906,-.379)
      right.set(-.065+.45*toss,(low?.754:.951)+.164*Math.sin(toss*Math.PI),-.405-.184*toss)
    } else if(garden.includes(type)) {
      const high=type==='mango' || type==='palm'
      const height=high?1.68:type==='rice'?1.216:.971
      crouch=high?.018:.143*(1-lift)
      lean=high?.116:.446*(1-lift)
      twist=.139-.201*lift
      nod=lerp(high?.341:-.26,-.484,lift)
      roll=lerp(high?.163:-.079,.059,lift)
      left.set(-.19,high?.97:.815,-.374)
      right.set(.188-.255*lift,lerp(height,left.y+.107,lift)+.122*Math.sin(lift*Math.PI),lerp(high?-.417:-.682,-.38,lift))
    } else if(type==='pick' || type==='collect') {
      const low=type==='collect'
      crouch=(low?.146:.111)*(1-.84*lift)
      lean=(low?.394:.434)*(1-.78*lift)
      twist=.18-.165*lift
      roll=-.08+.117*lift
      nod=-.435-.127*lift
      left.set(-.205,low?.663+.176*lift:.807+.043*lift,-.372)
      right.set(.266-.334*lift,(low?.98:1.067)+((low?-.04:-.106)*lift)+.163*Math.sin(lift*Math.PI),-.732+.343*lift)
    } else if(type==='pet' || type==='treat') {
      const pet=type==='pet'
      crouch=.238
      lean=.539
      nod=-.705+.055*stroke
      roll=pet?-.064:.062
      twist=pet?.141:-.11
      if(pet) {
        left.set(-.211,.552,-.31)
        right.set(.035+.055*stroke,.773+.028*wave(t*6.3),-.695-.076*stroke)
      } else {
        left.set(-.348-.089*toss,.742+.045*stroke,-.415-.148*toss)
        right.set(.217,.548,-.305)
      }
    } else if(type==='adopt') {
      crouch=.081+.029*stroke
      lean=.22
      nod=-.43+.063*stroke
      roll=.062
      right.set(.389+.122*stroke,1.492+.035*wave(t*6.3),-.214)
      left.set(-.28,.761,-.25)
    } else if(type==='play') {
      const release=step(.144,.25), follow=step(.25,.334), settle=step(.32,.52)
      crouch=.069+.055*wave(t*2)
      lean=.137
      twist=.307-.687*release+.221*settle
      nod=-.282
      roll=.075-.155*release+.11*settle
      right.set(.113+.247*release+.227*follow-.308*settle,1.102+.098*release+.142*follow-.558*settle,-.411+.211*release+.24*follow-.21*settle)
      left.set(-.248,.959-.203*settle,-.296)
    }

    // Hạ trọng tâm bằng cách gập gối, giữ đế giày chạm đất.
    hips.position.y=lerp(hips.position.y,.813-crouch*bend,blend)
    hips.position.x=lerp(hips.position.x,-roll*.44,blend)
    hips.rotation.y*=1-blend
    chest.rotation.set(lerp(chest.rotation.x,-lean*bend,blend),lerp(chest.rotation.y,twist,blend),lerp(chest.rotation.z,roll,blend))
    head.rotation.x=lerp(head.rotation.x,nod-chest.rotation.x,blend)
    head.rotation.y=lerp(head.rotation.y,type==='play'?-.718*step(.17,.31)*(1-step(.69,.94)):-twist*.7,blend)
    ribbon.rotation.x+=.445*lean*bend
    for(const side of sides) {
      const {hip,knee,foot,shoulder,elbow,s}=side
      const height=hips.position.y-.112, stride=-.088*s*blend
      const kneeBend=Math.acos(Math.min(1,Math.hypot(height,stride)/.712))
      const angle=Math.atan2(stride,height)+kneeBend
      hip.rotation.x=lerp(hip.rotation.x,angle,blend)
      knee.rotation.x=lerp(knee.rotation.x,-2*kneeBend,blend)
      foot.rotation.x=lerp(foot.rotation.x,2*kneeBend-angle,blend)
      upper.copy(shoulder.quaternion)
      lower.copy(elbow.quaternion)
      const hand=s>0?right:left
      reach(side,hand,.86)
      shoulder.quaternion.slerp(upper,1-blend)
      elbow.quaternion.slerp(lower,1-blend)
      // Tính lại điểm giữa bàn tay sau khi giới hạn tầm với và chuyển tư thế.
      hand.set(0,-.255,0)
      for(const node of [elbow,shoulder,chest,hips]) hand.applyQuaternion(node.quaternion).add(node.position)
    }
    if(can) {
      can.position.copy(right)
      can.rotation.set(-.697*bend,.136*stroke,.054*stroke)
      can.scale.setScalar(blend)
      start.set(0,0,-.56).applyQuaternion(can.quaternion).add(right)
    } else start.copy(type==='treat'?left:right)
    if(bucket) {
      bucket.position.copy(left)
      bucket.position.x+=.079
      bucket.position.y-=.071
      bucket.scale.setScalar(blend)
    }
    if(item) {
      item.position.copy(right)
      if(type==='play') {
        item.scale.setScalar(t<.25?blend:0)
      } else if(bucket) {
        const drop=step(.664,.798)
        item.position.lerp(bucket.position,drop)
        item.position.y+=.044*(1-drop)
        item.rotation.set(-.431+.53*drop,.084*stroke,-.376*(1-drop))
        item.scale.setScalar(step(.338,.466)*blend)
      }
    }
    if(!drops) return
    // Hạt bay theo vòng cung. Tia nước vỡ thành giọt nhỏ khi chạm luống.
    const water=type==='water', treat=type==='treat', sow=type==='sow'
    let count=0
    const n=drops.instanceMatrix.count
    for(let i=0;i<n;i++) {
      const r=wave(i*.377), k=wave(i*.713+.24)
      const born=water?.262+.389*i/n:.324+.161*i/n
      const age=(t-born)/(water?.157:treat?.194:.249)
      if(age<0 || age>1.14) continue
      const u=Math.min(age,1), splash=Math.max(0,age-1)/.14
      const x=water?start.x+.115*r:treat?-.64+.089*r:sow?.7*r:.18+.86*r
      const y=treat?.163:.27
      const z=water?-1.32+.118*k:treat?-.95+.057*k:sow?-1.37+.473*k:-1.06+.14*k
      const arc=water?.176:treat?.235:.93
      grain.position.set(lerp(start.x,x,u)+.064*r*splash,lerp(start.y,y,u)+arc*u*(1-u)+.072*Math.sin(splash*Math.PI),lerp(start.z,z,u))
      grain.rotation.set(water?.456+.4*(1-u):i+u*6,0,water?-.087*r:i)
      const size=(water?.018:.026)*(1-splash)
      grain.scale.set(size,size*(water?2.08:1.33),size)
      grain.updateMatrix()
      drops.setMatrixAt(count++,grain.matrix)
    }
    drops.count=count
    drops.instanceMatrix.needsUpdate=true
  }
  return {update,dispose}
}
