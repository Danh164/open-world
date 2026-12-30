import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, DoubleSide, Fog, Group, MeshBasicMaterial, Vector3 as V } from 'three'
import { Batch } from './Flora'
import { calendar } from './calendar'
import { useGame } from './game'
import { randomSequence, smooth } from './terrain'
import { houses, villageY } from './village'

const p = (x:number,y:number,z:number) => new V(x,y,z)
const timber = new Color('#693c28'), dark = new Color('#422923'), cane = new Color('#da9a50')
const ivory = new Color('#ffe6ae'), clay = new Color('#b65533'), leaf = new Color('#649839')
const styles = [
  // Tường, cửa, mái, diềm, kiểu nóc.
  ['#d89550','#296f63','#a83824','#ffcb78','gable'],
  ['#986044','#8ab2a1','#386673','#e8b96a','tin'],
  ['#edc587','#7b3430','#b94a2b','#ffedbf','hip'],
  ['#77a89a','#294f58','#924536','#fff2c8','gable'],
  ['#b46c39','#553931','#427b76','#fbdca3','hip'],
  ['#efd6ad','#266766','#a74734','#8e4732','tin'],
] as const

function quad(g:Batch, c:Color, a:V, b:V, d:V, e:V, light=1) {
  g.face(a,b,d,c,light)
  g.face(a,d,e,c,light)
}

function board(g:Batch,c:Color,x:number,y:number,z:number,w:number,h:number,light=1) {
  quad(g,c,p(x-w/2,y-h/2,z),p(x+w/2,y-h/2,z),p(x+w/2,y+h/2,z),p(x-w/2,y+h/2,z),light)
}

function box(g:Batch,c:Color,x:number,y:number,z:number,w:number,h:number,d:number) {
  const a=x-w/2, b=x+w/2, u=y-h/2, v=y+h/2, s=z-d/2, t=z+d/2
  board(g,c,x,y,t,w,h)
  board(g,c,x,y,s,w,h)
  for (const i of [a,b]) quad(g,c,p(i,u,s),p(i,u,t),p(i,v,t),p(i,v,s))
  for (const i of [u,v]) quad(g,c,p(a,i,s),p(b,i,s),p(b,i,t),p(a,i,t))
}

// Cửa chớp mở ra hai bên. Ô kính dùng chung một lưới với các đèn hiên.
function windowBay(g:Batch,trim:Batch,glass:Batch,x:number,y:number,c:Color,frame:Color) {
  board(g,frame,x,y,1.82,1.41,1.47)
  board(glass,ivory,x,y,1.84,1.2,1.27,.61+.39*frame.g)
  board(g,timber,x,y,1.87,.075,1.33)
  board(g,timber,x,y+.18,1.87,1.22,.06)
  box(trim,frame,x,y-.735,1.88,1.54,.09,.25)
  for (const side of [-1,1]) {
    const a=x+side*.72, b=x+side*1.24
    quad(g,c,p(a,y-.68,1.86),p(b,y-.68,2.14),p(b,y+.68,2.14),p(a,y+.68,1.86))
    for(let k=0;k<10;k++) {
      const t=y+.56-k*.12
      quad(trim,c,p(a,t,1.89),p(b,t,2.17),p(b,t-.058,2.19),p(a,t-.058,1.91),.6)
    }
  }
}

function roof(g:Batch,trim:Batch,style:typeof styles[number][4],h:number,paint:Color,wall:Color,edge:Color) {
  const front=style==='gable', hip=style==='hip'
  const peak=h+(front?1.82:hip?1.7:1.24)
  const ridge=hip?2.15:front?3.63:4.16
  const span=front?4.17:3.68
  // Nhà mặt hồi có sống mái vuông góc với đường.
  const at=(x:number,y:number,z:number)=> front?p(z,y,x):p(x,y,z)
  for(const s of [-1,1]) {
    const roofPoint=(t:number,k:number,raise=0)=>at(
      t*(ridge+(hip?2.01:0)*k),peak+(h-peak)*k+raise,s*k*span)
    const segments=style==='tin'?30:23
    for(let j=0;j<segments;j++) {
      const a=2*j/segments-1,b=2*(j+1)/segments-1
      quad(g,paint,roofPoint(a,0),roofPoint(b,0),roofPoint(b,1),roofPoint(a,1),
        .85+.19*((j*7)%5)/4)
      if(j) quad(trim,paint,roofPoint(a,0,.018),roofPoint(a+.012,0,.042),
        roofPoint(a+.012,1,.042),roofPoint(a,1,.018),1.46)
    }
    if(style!=='tin') for (let i=1;i<10;i++) {
      const k=i*.1
      quad(trim,paint,roofPoint(-1,k,.012),roofPoint(1,k,.012),
        roofPoint(1,k+.012,.015),roofPoint(-1,k+.012,.015),.68)
    }
    g.stem(roofPoint(-1,1),roofPoint(1,1),.084,.084,edge,4)
    if (hip) {
      const left=p(s*4.16,h,-span),right=p(s*4.16,h,span),top=p(s*ridge,peak,0)
      g.face(left,right,top,paint,.88)
      for (const end of [left,right]) g.stem(end,top,.075,.075,paint)
      g.stem(left,right,.084,.084,edge,4)
    } else {
      const end=(x:number,y:number)=>at(s*(front?(s>0?3.09:3.18):3.77),y,x)
      const top=end(0,peak-.005)
      g.face(end(-span,h-.04),end(span,h-.04),top,wall,.78)
      for(const sign of [-1,1]) {
        const apex=at(s*ridge,peak,0)
        const foot=at(s*ridge,h,sign*span)
        g.stem(foot,apex,.106,.106,edge,4)
        g.stem(foot.clone().add(p(0,-.128,0)),apex.clone().add(p(0,-.128,0)),.075,.075,timber,4)
      }
      g.stem(end(-span,h),end(span,h),.105,.105,timber,4)
      if(front && s>0) {
        for(let j=-6;j<=6;j++) {
          const len=1.34-Math.abs(j)*.156
          board(trim,timber,j*.38,h+.11+len/2,3.12,.066,len)
        }
        for(const sign of [-1,1]) trim.stem(p(sign*2.24,h+.04,3.17),p(0,peak-.32,3.17),.07,.07,edge,4)
        board(g,dark,0,h+.69,3.24,1.04,.57)
        for(let i=0;i<5;i++) board(trim,edge,0,h+.46+i*.11,3.26,1.04,.04)
      }
    }
  }
  g.stem(at(-ridge-.1,peak+.03,0),at(ridge+.1,peak+.03,0),.125,.125,paint,7)
}

function flowers(g:Batch,x:number,z:number,seed:number) {
  const rnd=randomSequence(seed)
  const bloom=new Color(['#ff6a41','#ffe164','#f54483'][seed%3])
  g.stem(p(x,-.04,z),p(x,.39,z),.19,.285,clay,9)
  g.stem(p(x,.36,z),p(x,.45,z),.3,.3,cane,9)
  g.clump(p(x,.41,z),p(.27,.07,.27),timber,rnd)
  for(let i=0;i<14;i++) {
    const a=i*2.4, r=.23+rnd()*.13
    const tip=p(x+r*Math.cos(a),.58+rnd()*.37,z+r*Math.sin(a))
    const base=p(x,.4,z)
    const mid=base.clone().lerp(tip,.6)
    const edge=p(-.11*Math.sin(a),.04,.11*Math.cos(a))
    g.face(base,mid.clone().add(edge),tip,leaf,.8+.45*rnd())
    g.face(base,tip,mid.sub(edge),leaf,.61+.48*rnd())
    if(i%3===1) g.clump(tip,p(.09,.075,.09),bloom,rnd)
  }
}

function waterJar(g:Batch,x:number) {
  const pottery=new Color('#965133')
  const rings=[[0,.26],[.18,.38],[.54,.445],[.68,.39],[.8,.285],[.86,.31]]
  for(let i=1;i<rings.length;i++) {
    const [a,r]=rings[i-1], [b,s]=rings[i]
    g.stem(p(x,a,3.71),p(x,b,3.71),r,s,i===3 ? cane : pottery,12)
  }
  g.stem(p(x,.861,3.71),p(x,.89,3.71),.33,.33,timber,12)
  g.stem(p(x,.89,3.71),p(x,.942,3.71),.33,0,cane,12)
  g.clump(p(x,.946,3.71),p(.064,.046,.064),timber,randomSequence(841))
}

function vine(g:Batch,side:number,h:number,seed:number) {
  const rnd=randomSequence(seed)
  const green=new Color('#578538'), blossom=new Color(side>0?'#f45672':'#ec5191')
  const origin=p(side*3.52,0,3.41)
  g.stem(origin,p(origin.x,h,3.41),.055,.019,timber,5)
  for (let i=0;i<16;i++) {
    const t=i/15
    const x=side*(3.52-2.38*Math.max(0,t-.43)*1.75)+rnd()*.23-.12
    const b=p(x,Math.min(t*2.3,1)*h-.12+.19*rnd(),3.47)
    g.clump(b,p(.21+t*.12,.24,.225),green,rnd)
    if (i<3) continue
    for(let j=0;j<3;j++) {
      const a=b.clone().add(p(rnd()*.42-.21,rnd()*.36-.28,.21))
      const l=.07+rnd()*.09
      const bottom=a.clone().add(p(0,-l,.012)),top=a.clone().add(p(0,l,0))
      g.face(bottom,a.clone().add(p(l,0,.018)),top,blossom,1.35)
      g.face(bottom,top,a.clone().add(p(-l,0,-.018)),blossom,.84)
    }
  }
}

function laundry(g:Batch,floor:number) {
  const cloth=[new Color('#2e8197'),ivory,new Color('#df6250'),new Color('#faa944')]
  const onLine=(t:number,h=0,d=0)=>p(-3.5+2.3*t,floor+1.89-.13*Math.sin(Math.PI*t)-h,3.13+d)
  for(let i=0;i<4;i++) {
    const a=i*.25,b=a+.25
    g.stem(onLine(a),onLine(b),.015,.015,dark,3)
    const h=.65+.19*(i%2)
    const left=a+.037,right=b-.027
    const drape=(t:number)=>onLine(t,h,.14+.07*Math.sin(31*t))
    quad(g,cloth[i],onLine(left),onLine(right),drape(right),drape(left))
    const hem=(t:number,k:number)=>onLine(t).lerp(drape(t),k).add(p(0,0,.012))
    quad(g,ivory,hem(left,.79),hem(right,.79),hem(right,.86),hem(left,.86))
  }
}

// Tán dừa sau vườn. Tàu lá gập theo sống giữa và rủ xuống phía ngọn.
function garden(g:Batch,trim:Batch,index:number) {
  const rand=randomSequence(65+index)
  const base=p((index%2?1:-1)*3,-.21,-7.2)
  const tip=base.clone().add(p(rand()*1.9-1,6.7+rand()*2.25,.61))
  const mid=base.clone().lerp(tip,.52).add(p(.35,0,-.33))
  g.stem(base,mid,.245,.154,timber)
  g.stem(mid,tip,.155,.13,cane)
  for(let i=0;i<14;i++) {
    const a=i*2.4
    const side=p(Math.sin(a),0,-Math.cos(a))
    const length=2+rand()*1.65
    const spine=(t:number)=>tip.clone().add(p(Math.cos(a)*t*length,
      t*(2.65+i*.13-4.24*t),Math.sin(a)*t*length))
    for(let j=0;j<4;j++) {
      const t=j*.25, next=t+.25
      const edge=(u:number,s:number)=>spine(u).addScaledVector(side,.39*Math.sin(u*Math.PI)*s).add(p(0,-.25*Math.sin(u*Math.PI),0))
      for(const s of [-1,1]) {
        quad(g,leaf,spine(t),spine(next),edge(next,s),edge(t,s),(.5+i*.047)*(s===1 ? .82 : 1))
        if (j) for(let k=0;k<3;k++) {
          const u=t+k/12
          const end=edge(u,s).addScaledVector(side,s*.16).add(p(0,-.28,0))
          trim.face(spine(u),spine(u+.079),end,leaf,.52+rand()*.66)
        }
      }
    }
    if (i<5) g.clump(tip.clone().add(p(Math.cos(a)*.24,-.15+rand()*.18,Math.sin(a)*.24)),p(.18,.225,.18),new Color('#a5a334'),rand)
  }
  const shrub=new Color('#61944a')
  for(let i=0;i<8;i++) g.clump(p(-3.7+i,.63,-5-rand()),p(1.06,.7+rand()*.61,.95),shrub,rand)
}

function buildHome(g:Batch,trim:Batch,glass:Batch,index:number,withPalm:boolean) {
  const [plaster,shutters,tiles,border,style]=styles[index%styles.length]
  const wall=new Color(plaster),door=new Color(shutters),frame=new Color(border)
  const floor=.45+.08*(index%3), h=floor+2.83+.095*(index%4)
  box(g,timber,0,floor/2-.08,0,7.52,floor+.16,6.35)
  box(g,frame,0,floor-.066,0,7.65,.14,6.49)
  box(g,wall,0,(h+floor)/2,-.69,7.46,h-floor,4.98)
  for(let i=0;i<3;i++) box(g,i%2?timber:clay,0,floor*(2.5-i)/3,3.37+i*.28,2.16+i*.17,floor/3,.29)
  for(const s of [-1,1]) {
    const x=s*3.75
    for (const z of [-2.93,-2.5,-.88,.66,1.77]) box(trim,timber,x,floor+1.33,z,.09,2.74,.089)
    box(g,door,x,floor+1.49,-.83,.08,1.42,1.41)
    for (let k=0;k<9;k++) box(trim,door,x*1.018,floor+.95+.135*k,-.83,.08,.058,1.28)
    board(g,door,2.14*s,floor+1.52,-3.22,1.42,1.34)
    windowBay(g,trim,glass,2.1*s,floor+1.52,door,frame)
    for(const a of [1.19,3.52]) {
      const col=s*a
      box(g,timber,col,(floor+h)/2,3.03,.161,h-floor,.161)
      box(trim,frame,col,floor+.19,3.03,.237,.4,.237)
      box(trim,frame,col,h-.22,3.03,.231,.13,.231)
      trim.stem(p(col,h-.64,3.03),p(s*(a===1.19?1.69:3.02),h-.1,3.03),.072,.072,timber,4)
    }
    box(g,door,s*2.335,floor+.73,3.05,2.25,.108,.13)
    for(let k=0;k<10;k++) box(trim,door,s*(1.39+k*.21),floor+.35,3.05,.095,.68,.082)
    for(const z of [-3.14,1.77]) box(g,timber,3.68*s,floor+(h-floor)/2,z,.14,h-floor,.16)
  }
  box(g,timber,0,h-.076,3.03,7.67,.21,.19)
  board(g,frame,0,floor+1.21,1.836,1.78,2.42)
  board(g,door,0,floor+1.11,1.85,1.54,2.22)
  for(const s of [-1,1]) {
    const x=s*.38
    board(trim,door,x,floor+.55,1.873,.58,.85,.6)
    board(trim,door,x,floor+1.59,1.873,.58,.99,.6)
    board(trim,cane,s*.1,floor+1.03,1.89,.058,.18)
  }
  board(trim,dark,0,floor+1.07,1.881,.03,2.14)
  const lamp=p(0,h-.52,3.035)
  trim.stem(p(0,h,3.035),lamp,.02,.02,dark)
  trim.stem(p(0,h-.34,3.035),p(0,h-.46,3.035),.053,.218,timber,8)
  glass.clump(lamp,p(.112,.153,.112),ivory,randomSequence(index))
  roof(g,trim,style,h,new Color(tiles),wall,frame)
  for (const s of [-1,1]) {
    flowers(trim,s*1.81,3.7,90+index+s)
    if(index%2) {
      for(let k=0;k<6;k++) {
        const x=s*(2.65+k*.31), top=.62+.12*(k%2)
        board(trim,cane,x,top/2,4.02,.216,top)
        trim.face(p(x-.108,top,4.02),p(x+.108,top,4.02),p(x,top+.11,4.02),cane)
      }
      for(const y of [.18,.47]) box(trim,timber,s*3.415,y,3.99,1.88,.083,.045)
    } else if (s<0 || index%4) flowers(trim,s*2.63,3.63,145+index+s)
    else waterJar(trim,2.81)
  }
  if(index%3===1) laundry(trim,floor)
  if(index%3===0 || index%5===1) vine(trim,index%2 ? 1 : -1,h,index)
  if (withPalm) garden(g,trim,index)
}

// Các căn cùng dãy dùng một lưới, chi tiết sân vườn nằm cuối bộ đệm.
// Đổi tầm nhìn chỉ thay số đỉnh cần vẽ. Mọi ô cửa cùng đổi màu trong một lượt.
function street() {
  const lamps=new Batch()
  const blocks=new Map<number,{shell:Batch,trim:Batch}>()
  for(const {x,z,face} of houses) {
    const key=face*Math.ceil(x/26)
    const b=blocks.get(key)??{shell:new Batch(),trim:new Batch()}
    blocks.set(key,b)
    const nodes=[b.shell,b.trim,lamps]
    const start=nodes.map(n=>n.positions.length)
    buildHome(b.shell,b.trim,lamps,Math.round(x/10)+(face>0?3:0),face<0 || x<100)
    nodes.forEach(({positions},i)=>{
      for(let k=start[i];k<positions.length;k+=3) {
        positions[k]=x+face*positions[k]
        positions[k+1]+=villageY
        positions[k+2]=z+face*positions[k+2]
      }
    })
  }
  const row=[...blocks.values()].map(({shell,trim})=>{
    const count=shell.positions.length/3
    shell.positions=shell.positions.concat(trim.positions)
    shell.colors=shell.colors.concat(trim.colors)
    const geometry=shell.geometry()
    geometry.computeBoundingSphere()
    return { geometry, count, sphere:geometry.boundingSphere! }
  })
  return {row,windows:lamps.geometry()}
}

const dusk = new Color('#ffae51'), day = new Color('#28443e')
export function Hamlet() {
  const { row,windows }=useMemo(street,[])
  const root=useRef<Group>(null!)
  const light=useRef<MeshBasicMaterial>(null!)
  const quality=useGame(s=>s.quality)
  const limit=quality==='high'?44:quality==='medium'?28:15
  useFrame(({camera,scene})=>{
    const far=scene.fog instanceof Fog ? scene.fog.far : 200
    const night=1-smooth(5.2,6.3,calendar.hour)+smooth(17.3,18.45,calendar.hour)
    light.current.color.copy(day).lerp(dusk,night)
    let visible=false
    row.forEach(({geometry,count,sphere},i)=>{
      const d=sphere.distanceToPoint(camera.position)
      const mesh=root.current.children[i]
      mesh.visible=d<far
      if (!mesh.visible) return
      visible=true
      mesh.castShadow=quality!=='low' && d<31
      geometry.setDrawRange(0,d<limit ? Infinity : count)
    })
    root.current.visible=visible
  })
  return <group ref={root} name="Xóm nhà ven chợ">
    {row.map(({geometry})=><mesh key={geometry.uuid} geometry={geometry} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>)}
    <mesh geometry={windows}>
      <meshBasicMaterial ref={light} vertexColors side={DoubleSide}/>
    </mesh>
  </group>
}
