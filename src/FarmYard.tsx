import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, DoubleSide, Fog, Group, InstancedMesh, MathUtils, Object3D, Vector3 as V } from 'three'
import { bedOffsets as rows } from './chores'
import { Batch } from './Flora'
import { useGame } from './game'
import { randomSequence } from './terrain'
import { villageY } from './village'
import { weather } from './weather'

const dark=0x653720, timber=0xa4532d, cane=0xe69c4c, straw=0xffce64, sun=0xffb617
const jade=0x197164, sky=0x4ba990, cream=0xffebb9, red=0xdf391e
const green=0x539331, lime=0x94c332, pine=0x26663c
const p=(x:number,y:number,z:number)=>new V(x,y,z)
const plus=(a:V,x:number,y:number,z:number)=>p(a.x+x,a.y+y,a.z+z)
const spoke=(a:V,angle:number,r:number,h:number)=>plus(a,r*Math.cos(angle),h,r*Math.sin(angle))


class Parts extends Batch {
  private dye=new Color()
  private rnd=randomSequence(255)
  panel(c:number,a:V,b:V,d:V,e:V,light=1) {
    this.face(a,b,d,this.dye.setHex(c),light)
    this.face(a,d,e,this.dye,light)
  }
  box(c:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    const pt=(i:number,j:number,k:number)=>p(x+i*w*.5,y+j*h*.5,z+k*d*.5)
    for (const s of [-1,1]) {
      this.panel(c,pt(s,-1,-1),pt(s,1,-1),pt(s,1,1),pt(s,-1,1))
      this.panel(c,pt(-1,s,-1),pt(1,s,-1),pt(1,s,1),pt(-1,s,1))
      this.panel(c,pt(-1,-1,s),pt(1,-1,s),pt(1,1,s),pt(-1,1,s))
    }
  }
  rod(c:number,a:V,b:V,r:number,end=r,n=6) {
    this.stem(a,b,r,end,this.dye.setHex(c),n)
  }
  oval(c:number,o:V,x:number,y=x,z=x,round=false) {
    this.clump(o,p(x,y,z),this.dye.setHex(c),this.rnd,round)
  }
  blade(c:number,a:V,angle:number,length:number,h:number,w:number,bend:number) {
    const b=spoke(a,angle,length,h)
    const mid=spoke(a,angle,length*.47,h*.58+bend)
    for(const s of [-1,1]) {
      const edge=spoke(mid,angle+Math.PI*.5,s*w,-w*.45)
      this.panel(c,mid,a,edge,b,1+s*.17)
    }
  }
}

function layers(far:Parts,near:Parts) {
  const count=far.positions.length/3
  far.positions=far.positions.concat(near.positions)
  far.colors=far.colors.concat(near.colors)
  return {geo:far.geometry(),count}
}

// Dải hoa cạnh rào, vài cụm cỏ ở chỗ giáp đường đất.
function border(g:Parts,side:number) {
  const rnd=randomSequence(515)
  for(let i=0;i<29;i++) {
    const o=i<18 ? p(side*(3.28+.4*rnd()),0,-2.45+i*.281) : p(side*(3.66-rnd()*1.04),0,2.28+.33*rnd())
    for(let k=0;k<5;k++) g.blade([pine,green,lime][k%3],o,k*2.4,.32,.21+.4*rnd(),.068,.06)
    if(i%3===1) {
      const top=plus(o,0,.64+.22*rnd(),0)
      g.rod(pine,o,top,.017,.011,3)
      for(let k=0;k<4;k++) g.oval(i%2?0xf45052:0xffae10,spoke(top,k*1.57,.066,.01),.092,.065)
      g.oval(0xffe56f,plus(top,0,.056,0),.063)
    }
  }
  for(let i=0;i<30;i++) {
    const a=p((rnd()-.5)*6.23,.011,2.32+rnd()*.4)
    g.face(a,plus(a,.054,.004,.072),plus(a,.155,0,.045),new Color(i%2?0xeec589:0xba834b))
  }
  for(let i=0;i<6;i++) {
    const o=p(-side*(3.25+rnd()*.18),0,2.28-i*.131)
    for(let k=0;k<6;k++) g.blade(k%2?lime:green,o,2.4*k,.237,.131+rnd()*.213,.034,.048)
  }
}

// Ba luống bắp dùng chung lưới cho từng giai đoạn phát triển.
function corn(stage:number) {
  const g=new Parts(), rnd=randomSequence(820)
  for(let i=0;i<8;i++) {
    const root=p((i%2?1:-1)*.41+.1*(rnd()-.5),.216,Math.floor(i/2)*.94-1.51)
    const h=(stage===1?.34:stage===2?1.18:1.96)*(.86+.23*rnd())
    const top=plus(root,(rnd()-.5)*h*.1,h,0)
    const phase=i*2.41
    g.rod(green,root,top,h*.024,h*.01,5)
    const leaves=stage===1?4:8
    for(let k=0;k<leaves;k++) {
      const a=root.clone().lerp(top,.13+k*.73/leaves)
      const r=(stage===1?.245:stage===2?.485:.613)*(1.11-k*.041)
      g.blade([pine,green,0x68a337,lime][Math.floor(k*4/leaves)],a,phase+k*2.83,r,h*(k/leaves*.26-.063),r*.205,r*.395)
    }
    if(stage!==3) continue
    const start=root.clone().lerp(top,.473)
    const end=plus(start,i%2?.16:-.16,.38,.23)
    g.rod(sun,start,end,.124,.087,8)
    g.rod(straw,end,plus(end,.016,.09,.025),.088,.015)
    for(let k=1;k<6;k++) {
      const ring=start.clone().lerp(end,k/6)
      g.rod(0xffda3d,ring,plus(ring,i%2?.014:-.014,.03,.018),.132-.007*k,.13-.007*k,8)
    }
    for (const s of [-1,1]) g.blade(0x93bf26,start,s*.83,.29,.285,.118,.02)
    for(let j=0;j<4;j++) g.rod(straw,top,spoke(top,j*2.4,.122,.24-.026*j),.021,.005,4)
  }
  return g.geometry()
}

function field() {
  const far=new Parts(), g=new Parts(), rnd=randomSequence(458)
  far.box(0xab6d3b,0,.025,0,6.58,.052,4.54)
  for(const x of rows) {
    far.box(0x6e3a27,x,.126,0,1.84,.2,4.02)
    for(const s of [-1,1]) {
      far.box(timber,x+s*.96,.15,0,.086,.29,4.21)
      far.box(0xc57938,x,.15,s*2.05,1.88,.29,.1)
      g.box(0x8e5031,x+s*.41,.223,0,.646,.052,3.92)
      for(let k=0;k<4;k++) {
        const z=k*.94-1.51
        g.oval(0x5c3425,p(x+s*.41,.252,z),.208,.033,.18)
      }
      for(const z of [-2.092,2.092]) {
        g.box(dark,x+s*.84,.208,z,.098,.42,.123)
        g.box(cane,x+s*.84,.418,z,.106,.021,.129)
      }
    }
    for(let i=0;i<70;i++) {
      const o=p(x+1.76*(rnd()-.5),.26,(rnd()-.5)*3.87)
      g.face(o,plus(o,.063,.017,.031),plus(o,.078,0,-.036),new Color(i%2?0xc88448:0x592f23))
    }
    // Số hạt trên thẻ gỗ đánh dấu thứ tự của luống.
    const n=rows.indexOf(x)+1, tag=x-.708
    g.box(timber,tag,.452,2.13,.067,.62,.064)
    g.box(cane,tag,.726,2.124,.568,.34,.084)
    g.box(jade,tag,.726,2.17,.522,.29,.021)
    for(let k=0;k<n;k++) g.oval(straw,p(tag+(k-(n-1)/2)*.134,.726,2.18),.054,.082,.019)
  }
  // Phên tre thấp buộc lạt sau luống.
  for(let i=-3;i<=3;i++) {
    const x=i*1.053
    far.rod(timber,p(x,0,-2.16),p(x,1.12,-2.16),.065)
    for(const y of [.35,.89]) g.rod(straw,p(x,y,-2.16),p(x,y+.08,-2.16),.081)
  }
  for(let k=0;k<7;k++) g.box(k%2?0xe4a052:0xc57c37,0,.19+k*.131,-2.195,6.44,.112,.04)
  // Bình tưới sơn xanh trên đôn gỗ và vòi hoa sen.
  const o=p(-2.816,.35,.85)
  g.box(dark,o.x,.19,o.z,.55,.36,.5)
  const can=new Parts()
  can.rod(jade,o,plus(o,0,.52,0),.269,.218,10)
  for(const y of [.049,.424]) can.rod(sky,plus(o,0,y,0),plus(o,0,y+.039,0),.278-y*.107,.271-y*.107,10)
  can.rod(0x204c41,plus(o,0,.501,0),plus(o,0,.502,0),.218,0,10)
  can.rod(jade,plus(o,-.13,.1,0),plus(o,-.558,.59,0),.091,.047)
  can.rod(straw,plus(o,-.527,.55,0),plus(o,-.62,.65,0),.057,.141)
  can.rod(dark,plus(o,-.62,.65,0),plus(o,-.624,.658,0),.139,0)
  for(let i=0;i<8;i++) {
    const grip=(a:number)=>plus(o,.234*Math.cos(a),.45+.304*Math.sin(a),0)
    can.rod(cane,grip(i*Math.PI/8),grip((i+1)*Math.PI/8),.029)
  }
  // Hàng hướng dương ở đầu luống nhìn về phía sân.
  for(const x of [-3.15,-2.72,2.52,2.91,3.26]) {
    const bottom=p(x,0,-1.83)
    const top=plus(bottom,x*.1,1.54+.88*rnd(),.27*rnd())
    far.rod(green,bottom,top,.041,.021)
    for(let k=0;k<6;k++) g.blade(k%2?green:pine,bottom.clone().lerp(top,.29+k*.094),k*2.4,.475,-.025,.154,.13)
    for(let k=0;k<11;k++){
      const a=k*Math.PI*2/11
      g.oval(k%2?0xffc824:0xffa809,plus(top,.211*Math.cos(a),.211*Math.sin(a),0),.11,.117,.067)
    }
    far.oval(0x823d18,plus(top,0,0,.062),.189,.19,.109)
  }
  border(g,-1)
  return {...layers(far,g),can:can.geometry()}
}

function pen() {
  const far=new Parts(), g=new Parts(), meal=new Parts(), eggs=new Parts()
  const rnd=randomSequence(734)
  far.box(0xd39853,0,.017,0,6.54,.036,4.45)
  for(let i=0;i<118;i++) {
    const a=p((rnd()-.5)*6.4,.039,rnd()*3.12-.98)
    g.face(a,plus(a,.045,.004,.064),plus(a,.113,0,.046),new Color(i%2?0xe7b568:0xb77c40))
  }
  // Cọc rào hạ thấp dần về phía người chơi để nhìn thấy đàn gà.
  for(const side of [-1,1]) {
    const x=side*3.175
    for(let k=-3;k<=3;k++) {
      const z=k*.7,h=.775-z*.136
      far.rod(cane,p(x,0,z),p(x,h,z),.062,.055)
      g.rod(cream,p(x,h-.007,z),p(x,h+.005,z),.055,0)
      for(const y of [h*.24,h*.78]) g.rod(timber,p(x,y,z),p(x,y+.056,z),.072)
    }
    for(const y of [.24,.78]) {
      far.rod(timber,p(x,.991*y,-2.15),p(x,.442*y,2.15),.046)
      far.rod(0xb56b33,p(-3.22,(side<0?.991:.442)*y,side*2.1),p(3.22,(side<0?.991:.442)*y,side*2.1),.045)
    }
    for(let k=-2;k<=2;k++) {
      const h=side<0?.94:.455
      const post=p(k*1.078,0,side*2.136)
      far.rod(cane,post,plus(post,0,h,0),.049)
      g.rod(straw,plus(post,0,h,0),plus(post,0,h+.016,0),.053,0)
      g.rod(timber,plus(post,0,h*.69,0),plus(post,0,h*.84,0),.057)
    }
  }
  // Lán gỗ kê cao, có cửa ra sân và cầu thang ghép từ ván nhỏ.
  const x=-.616
  far.box(0x276853,x,1.034,-1.42,3.46,1.162,1.33)
  far.box(timber,x,.478,-1.415,3.72,.18,1.551)
  for(let i=-8;i<=8;i++) {
    g.box(i%2?0x268474:0x388e76,x+.201*i,1.056,-.75,.19,1.034,.028)
  }
  for(const s of [-1,1]) {
    for(const z of [-2.04,-.778]) {
      const post=p(x+1.692*s,0,z)
      far.rod(timber,post,plus(post,0,1.66,0),.088)
      g.rod(cane,plus(post,0,.419,0),plus(post,0,.61,0),.102)
    }
    for(const z of [-2.1,-.722]) {
      far.face(p(x,2.59,z),p(x+s*1.817,1.53,z),p(x,1.53,z),new Color(jade))
      far.rod(cream,p(x+s*1.895,1.45,z),p(x,2.653,z),.082)
    }
    const roof=(u:number,z:number,k=0)=>p(x+s*u*2.032,2.74-1.25*u-.026*k,z)
    far.panel(0xac3d1e,roof(0,-2.277),roof(0,-.447),roof(1,-.447),roof(1,-2.277))
    for(let k=0;k<5;k++) {
      for(let i=0;i<9;i++) {
        const z=-.44-i*.208, t=.201*k
        const a=(u:number,v:number)=>plus(roof(u,v,k),0,.165,0)
        const shade=[0xec6e33,0xda4d1f,0xc64927,0xe6612b][Math.floor(4*rnd())]
        g.panel(shade,a(t,z),a(t,z-.21),a(t+.224,z-.21),a(t+.224,z))
        g.rod(shade,a(t,z),a(t+.224,z),.033,.046,4)
      }
    }
    far.rod(0xf59e52,roof(0,-.428),roof(1.035,-.428),.09)
    g.rod(cream,roof(0,-.338),roof(1.035,-.338),.038)
    // Cửa sổ song tre.
    const wx=x+s*1.112
    g.box(dark,wx,1.077,-.721,.763,.564,.04)
    for(let k=-2;k<=2;k++) g.box(straw,wx+k*.137,1.077,-.685,.039,.586,.04)
    for(const y of [.765,1.385]) g.box(cane,wx,y,-.653,.851,.066,.17)
  }
  far.rod(0xa7361f,p(x,2.825,-2.344),p(x,2.825,-.301),.121)
  g.rod(sun,p(x,2.825,-.3),p(x,2.825,-.252),.119,0)
  far.box(0x3c241e,x,.968,-.714,.728,.834,.055)
  for(const s of [-1,1]) {
    g.box(cane,x+s*.389,.982,-.66,.065,.874,.102)
    g.rod(dark,p(x+s*.301,.552,-.712),p(x+s*.301,.052,.039),.042)
  }
  g.box(cream,x,1.42,-.651,.991,.109,.122)
  for(let i=0;i<6;i++) g.box(i%2?cane:timber,x,.543-.089*i,-.595+.137*i,.778,.07,.137)
  // Huy hiệu con gà trên đầu hồi.
  g.rod(dark,p(x,1.95,-.695),p(x,1.95,-.596),.355,.355,14)
  g.rod(straw,p(x,1.95,-.596),p(x,1.95,-.594),.352,0,14)
  g.oval(cream,p(x,1.923,-.563),.191,.117,.051)
  g.oval(cream,p(x+.139,2.039,-.553),.095,.1,.054)
  g.oval(red,p(x+.13,2.137,-.551),.066,.037,.042)
  g.oval(dark,p(x+.165,2.06,-.497),.019)
  g.rod(timber,p(x+.19,2.04,-.549),p(x+.302,2.01,-.547),.054,0)
  g.rod(cream,p(x-.159,1.91,-.557),p(x-.243,2.084,-.557),.08,.032)
  // Ổ rơm trên thùng gỗ. Mỗi quả trứng dùng cùng số đỉnh để chỉ vẽ đúng số còn trong ổ.
  const nest=p(2.11,.635,1.59)
  far.box(timber,nest.x,.363,nest.z,1.44,.65,1.208)
  for(let k=0;k<4;k++) g.box(k%2?cane:0xc98447,nest.x,.16+k*.141,nest.z+.609,1.441,.128,.05)
  for(const s of [-1,1]) g.box(dark,nest.x+.611*s,.363,nest.z+.652,.101,.627,.066)
  g.oval(0xb36620,nest,.881,.229,.753)
  for(let k=0;k<36;k++) {
    const a=k*2.4
    const o=spoke(nest,a,.52+.1*rnd(),.163+.095*rnd())
    g.rod(k%2?0xf3bd49:straw,o,spoke(o,a+1.67,.331,.055*rnd()),.034,.011,3)
  }
  for(let k=0;k<9;k++) {
    const o=k<3 ? plus(nest,[0,-.328,.328][k],.363,.262)
      : plus(nest,(k%3-1)*.318,.325,k<6?-.233:.37)
    eggs.oval(k%3===1?0xffdbac:0xfff6d8,o,.148,.203,.148,true)
  }
  // Máng hạt ngay trong rào, trước chỗ người chơi rải bắp.
  const trough=p(-.57,.16,1.68)
  for (const s of [-1,1]) {
    g.box(timber,trough.x+1.08*s,.154,trough.z,.068,.24,.47)
    g.box(cane,trough.x,.142,trough.z+s*.22,2.22,.223,.065)
  }
  g.box(dark,trough.x,.093,trough.z,2.16,.115,.42)
  meal.box(0xfac536,trough.x,.179,trough.z,2.11,.113,.36)
  for(let i=0;i<56;i++) {
    const o=plus(trough,2*rnd()-1,.085+rnd()*.045,.31*(rnd()-.5))
    meal.oval(i%2?straw:sun,o,.041,.036,.057)
  }
  border(g,1)
  return {...layers(far,g),meal:meal.geometry(),eggs:eggs.geometry()}
}

function flock() {
  const body=new Parts(), head=new Parts(), leg=new Parts()
  body.oval(0xffedd6,p(0,0,0),.304,.289,.399,true)
  for(const side of [-1,1]) {
    body.oval(0xf1c49c,p(side*.231,.011,-.069),.108,.196,.266)
    for(let k=0;k<3;k++) {
      body.rod(k===0?0x30515a:0x643728,p(side*.071,.058,-.217),
        p(side*(.157-.043*k),.24+k*.075,-.529+k*.046),.101,.051)
      body.oval(cream,p(side*.315,.074-.046*k,-.147+.101*k),.028,.036,.042)
    }
    head.oval(0x2b1a10,p(side*.154,.275,.312),.042,.051,.049)
    head.oval(0xffffff,p(side*.178,.292,.343),.017)
    head.oval(red,p(side*.047,.139,.362),.048,.071,.052)
  }
  head.rod(cream,p(0,0,0),p(0,.245,.231),.219,.155,10)
  head.oval(0xfffae5,p(0,.263,.236),.192,.195,.188,true)
  for(let k=-1;k<=1;k++) head.oval(red,p(0,.454-.036*k*k,.237+k*.094),.045,.091,.067)
  head.rod(0xffab10,p(0,.238,.382),p(0,.211,.491),.075,.006)
  leg.rod(0xff911a,p(0,0,0),p(0,-.313,0),.029,.022,5)
  for (const s of [-1,0,1]) leg.rod(0xffaf20,p(0,-.313,0),p(s*.069,-.322,.105-.025*Math.abs(s)),.022,.009,4)
  return {body:body.geometry(),head:head.geometry(),leg:leg.geometry()}
}

const plumage=[new Color(0xffad56),new Color(0xfffcf7),new Color(0xcb7451)]

// Quỹ đạo từng con có một khoảng dừng ở mỗi nhịp mổ. Dùng đồng hồ thế giới
// cho cả bước chân, đầu và bóng để giữ nguyên tư thế khi mở sổ.
function Hens({count,fed}:{count:number;fed:boolean}) {
  const meal=useRef(0)
  const {body,head,leg}=useMemo(flock,[])
  const pose=useMemo(()=>new Object3D(),[])
  const bodies=useRef<InstancedMesh>(null!), heads=useRef<InstancedMesh>(null!)
  const legs=useRef<InstancedMesh>(null!), shadows=useRef<InstancedMesh>(null!)
  useLayoutEffect(()=>{
    plumage.forEach((color,i)=>bodies.current.setColorAt(i,color))
  },[])
  useFrame(({camera},dt)=>{
    if(Math.hypot(camera.position.x-99,camera.position.z-91.6)>46) return
    const t=weather.elapsed
    const called=useGame.getState().chore?.action.type==='feed'
    meal.current=MathUtils.damp(meal.current,fed||called?1:0,3.5,Math.min(dt,.1))
    const eating=meal.current
    const flock=bodies.current, faces=heads.current, feet=legs.current, shade=shadows.current
    flock.count=faces.count=shade.count=count
    feet.count=2*count
    for(let i=0;i<count;i++) {
      const phase=t*(.526+.044*i)+1.67*i
      const angle=phase-.25*Math.sin(4*phase)+i*1.46
      const moving=.5-.5*Math.cos(4*phase)
      const peck=MathUtils.lerp((1-moving)**4,.68+.31*Math.sin(12*t+i),eating)
      const width=i===2?.364:.42
      const x=MathUtils.lerp((i===0?-.25:i===1?-1.535:1.16)+Math.cos(angle)*width,-.57-(i===1?.73:i===2?-.73:0),eating)
      const z=MathUtils.lerp(.33+.39*Math.sin(angle),.987,eating)
      const yaw=(Math.atan2(-width*Math.sin(angle),.39*Math.cos(angle))+.165*Math.sin(phase*7))*(1-eating)
      const step=Math.sin(phase*14)*MathUtils.lerp(moving,0,eating)
      const bob=.466+.024*Math.abs(step)
      const dx=Math.sin(yaw), dz=Math.cos(yaw)
      pose.scale.set(1,1,1)
      pose.position.set(x,bob,z)
      pose.rotation.set(.145*peck,yaw,.067*step,'YXZ')
      pose.updateMatrix()
      flock.setMatrixAt(i,pose.matrix)
      pose.position.set(x+dx*.152,bob,z+dz*.152)
      pose.rotation.set(1.334*peck+.036*Math.sin(phase*14),yaw+.128*Math.sin(phase*6),0,'YXZ')
      pose.updateMatrix()
      faces.setMatrixAt(i,pose.matrix)
      for(let k=0;k<2;k++) {
        const side=k?1:-1
        pose.position.set(x+dz*side*.104,.371,z-dx*side*.104)
        pose.rotation.set(-.405*step*side,yaw,0,'YXZ')
        pose.updateMatrix()
        feet.setMatrixAt(2*i+k,pose.matrix)
      }
      pose.scale.set(.319,.443,1)
      pose.position.set(x,.048,z)
      pose.rotation.set(-Math.PI*.5,yaw,0,'YXZ')
      pose.updateMatrix()
      shade.setMatrixAt(i,pose.matrix)
    }
    for (const part of [flock,faces,feet,shade]) part.instanceMatrix.needsUpdate=true
  })
  return <>
    <instancedMesh ref={bodies} args={[body,undefined,3]} frustumCulled={false}>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </instancedMesh>
    <instancedMesh ref={heads} args={[head,undefined,3]} frustumCulled={false}>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </instancedMesh>
    <instancedMesh ref={legs} args={[leg,undefined,6]} frustumCulled={false}>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </instancedMesh>
    <instancedMesh ref={shadows} args={[undefined,undefined,3]} frustumCulled={false}>
      <circleGeometry args={[1,9]}/>
      <meshBasicMaterial color="#692818" transparent opacity={.32} depthWrite={false}/>
    </instancedMesh>
  </>
}

type FarmYardProps={plots:readonly (0|1|2|3)[];hens:number;fed:boolean;eggs:number}
export function FarmYard({plots,hens,fed,eggs}:FarmYardProps) {
  const watering=useGame(s=>s.chore?.action.type==='water')
  const wet=useGame(s=>s.farm.plots.reduce((mask,p,i)=>p?.watered?mask | (1<<i):mask,0))
  const beds=useMemo(field,[]), coop=useMemo(pen,[])
  const crops=useMemo(()=>[corn(1),corn(2),corn(3)],[])
  const plot=useRef<Group>(null!), sprouts=useRef<Group>(null!)
  const run=useRef<Group>(null!), birds=useRef<Group>(null!)
  const quality=useGame(s=>s.quality)
  useFrame(({camera,scene})=>{
    const far=Math.min(89,scene.fog instanceof Fog?scene.fog.far+6:89)
    const near=quality==='low'?22:quality==='medium'?32:45
    const dx=camera.position.x, dz=camera.position.z-91.6
    const a=Math.hypot(dx-79,dz), b=Math.hypot(dx-99,dz)
    plot.current.visible=a<far
    run.current.visible=b<far
    sprouts.current.visible=a<near
    birds.current.visible=b<near
    beds.geo.setDrawRange(0,a<near?Infinity:beds.count)
    coop.geo.setDrawRange(0,b<near?Infinity:coop.count)
    coop.eggs.setDrawRange(0,coop.eggs.getAttribute('position').count/9*eggs)
  })
  return <>
    <group ref={plot} position={[79,villageY,91.6]} name="Luống bắp">
      <mesh geometry={beds.geo} receiveShadow>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <group ref={sprouts}>
        <mesh geometry={beds.can} visible={!watering}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
        {rows.map((x,i)=>!!(wet & (1<<i)) && <mesh key={'wet'+i} rotation-x={-Math.PI/2} position={[x,.255,0]}>
          <planeGeometry args={[1.77,3.98]}/>
          <meshLambertMaterial color="#603627" transparent opacity={.66} depthWrite={false}/>
        </mesh>)}
        {rows.map((x,i)=>plots[i]>0 && <mesh key={i} geometry={crops[plots[i]-1]} position-x={x} castShadow={quality==='high'}>
          <meshLambertMaterial vertexColors side={DoubleSide}/>
        </mesh>)}
      </group>
    </group>
    <group ref={run} position={[99,villageY,91.6]} name="Sân gà">
      <mesh geometry={coop.geo} receiveShadow castShadow={quality==='high'}>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <group ref={birds}>
        <mesh visible={fed} geometry={coop.meal}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
        <mesh visible={eggs>0} geometry={coop.eggs}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
        <Hens count={hens} fed={fed}/>
      </group>
    </group>
  </>
}
