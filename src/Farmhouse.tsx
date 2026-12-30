import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Color, DoubleSide, Fog, Group, Mesh, MeshBasicMaterial, SRGBColorSpace, Vector3 } from 'three'
import { porchStools, porchTableZ } from './rest'
import { Batch } from './Flora'
import { useGame } from './game'
import { calendar } from './calendar'
import { farmBuildings } from './homestead'
import { randomSequence, smooth } from './terrain'
import { villageY } from './village'

const wood=0x884627, beam=0x572e24, cane=0xe49b48, gold=0xffcc6b, ivory=0xffe4ac
const pine=0x175550, jade=0x228575, blue=0x22677e, clay=0xb74329, dark=0x432520
const p=(x:number,y:number,z:number)=>new Vector3(x,y,z)
const sides=[-1,1]
const house=farmBuildings[0]

// Các bộ phận dùng chung màu theo đỉnh. Lưới chi tiết nằm ở cuối bộ đệm của căn nhà.
class Timber extends Batch {
  private paint=new Color()
  private rnd=randomSequence(924)
  panel(c:number,a:Vector3,b:Vector3,d:Vector3,e:Vector3,shade=1) {
    this.face(a,b,d,this.paint.setHex(c),shade)
    this.face(a,d,e,this.paint,shade)
  }
  front(c:number,x:number,y:number,z:number,w:number,h:number,shade=1) {
    this.panel(c,p(x-w/2,y-h/2,z),p(x+w/2,y-h/2,z),p(x+w/2,y+h/2,z),p(x-w/2,y+h/2,z),shade)
  }
  box(c:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    const a=x-w/2,b=x+w/2,u=y-h/2,v=y+h/2,f=z-d/2,g=z+d/2
    this.front(c,x,y,g,w,h)
    this.front(c,x,y,f,w,h)
    for (const k of [a,b]) this.panel(c,p(k,u,f),p(k,u,g),p(k,v,g),p(k,v,f))
    for (const k of [u,v]) this.panel(c,p(a,k,f),p(a,k,g),p(b,k,g),p(b,k,f))
  }
  rod(c:number,a:Vector3,b:Vector3,r:number,end=r,n=6) {
    this.stem(a,b,r,end,this.paint.setHex(c),n)
  }
  urn(c:number,x:number,y:number,z:number,profile:[number,number][]) {
    for(let i=1;i<profile.length;i++) {
      const [lo,a]=profile[i-1], [hi,b]=profile[i]
      this.rod(c,p(x,y+lo,z),p(x,y+hi,z),a,b,10)
    }
  }
  bunch(c:number,x:number,y:number,z:number,r:number,h=r) {
    this.clump(p(x,y,z),p(r,h,r),this.paint.setHex(c),this.rnd)
  }
}

function roof(g:Timber,d:Timber,level:number) {
  const rnd=randomSequence(769)
  const tile=level>=2
  const peak=tile?5.12:5.25
  const eave=3.42,edge=tile?clay:0xc48538
  const row=tile?8:5, strips=tile?34:51
  for (const s of sides) {
    const at=(x:number,k:number,h=0)=>p(x,peak+(eave-peak)*k+h,s*k*3.39)
    g.panel(edge,at(-4.89,0),at(4.89,0),at(4.89,1),at(-4.89,1))
    g.face(p(s*4.32,eave,-3.36),p(s*4.32,peak,0),p(s*4.32,eave,3.36),new Color(wood))
    g.rod(beam,at(-4.87,1,-.08),at(4.87,1,-.08),.102)
    g.rod(tile?ivory:cane,at(-4.89,1,-.02),at(4.89,1,-.02),.064)
    for (const side of sides) {
      g.rod(beam,at(side*4.82,0,-.06),at(side*4.82,1,-.06),.11)
      d.rod(tile?gold:cane,at(side*4.88,0,.08),at(side*4.88,1,.08),.084)
    }
    // Tàu lá lợp chồng từ dưới lên. Nhà nâng cấp thay từng hàng bằng ngói đất nung.
    for(let i=0;i<strips;i++) {
      const a=9.77*(i/strips-.5),b=a+9.77/strips
      for(let k=0;k<row;k++) {
        const u=k/row, v=(k+1)/row+(tile?.012:.018+.021*rnd())
        const tint=tile?[0xc24929,0xc64b28,0xad3926,0xd55630]:[0xdb923e,0xe6ab4c,0xe5a340,0xfecc6c]
        const c=tint[Math.floor(rnd()*tint.length)]
        d.panel(c,at(a,u,.025),at(b,u,.025),at(b,v,.08),at(a,v,.08),.9+.14*rnd())
        if (!tile) {
          const tip=at(a+.09,v+.024+rnd()*.023,.01)
          d.face(at(a,v,.081),at(b,v,.081),tip,new Color(c),.9)
        }
      }
      if (tile) {
        d.rod(0xe47740,at(a,0,.078),at(a,1.018,.078),.045,.046,5)
        d.rod(0x973728,at(a,1.018,.078),at(a,1.023,.078),.048,0,5)
      }
    }
  }
  g.rod(edge,p(-4.99,peak+.075,0),p(4.99,peak+.075,0),.149,.149,8)
  d.rod(tile?0xec7644:gold,p(-5.02,peak+.162,0),p(5.02,peak+.162,0),.08)
}

function loft(g:Timber,d:Timber,glass:Timber) {
  g.box(0xffcd79,0,4.47,1.51,3.56,1.73,2.61)
  for (const z of [.204,2.82]) {
    g.face(p(-1.78,5.33,z),p(0,6.52,z),p(1.78,5.33,z),new Color(wood))
  }
  g.box(beam,0,5.28,2.87,3.66,.13,.17)
  g.box(wood,0,3.93,2.93,3.93,.16,.51)
  g.front(pine,0,4.6,2.83,2.1,1.19)
  glass.front(ivory,0,4.6,2.84,1.91,1.01)
  for (let i=-2;i<=2;i++) {
    d.front(pine,i*.316,4.6,2.86,.039,1.04)
    d.front(cane,i*.28,5.34+.5*(.8-Math.abs(i)*.16),2.84,.1,.8-Math.abs(i)*.16)
  }
  d.front(pine,0,4.8,2.86,2,.063)
  for(const s of sides) {
    g.box(beam,s*1.71,4.54,2.84,.16,1.56,.17)
    g.front(jade,s*1.33,4.6,2.84,.48,1.19)
    for (let i=0;i<8;i++) d.front(pine,s*1.33,4.1+.14*i,2.87,.44,.055)
    const roofLine=(k:number,z:number,y=0)=>p(s*k*2.08,6.52-1.24*k+y,z)
    g.panel(clay,roofLine(0,-.07),roofLine(1,-.07),roofLine(1,3.27),roofLine(0,3.27))
    for(let i=0;i<13;i++) d.rod(0xe37440,roofLine(0,i*.27,.01),roofLine(1,i*.27,.01),.049)
    g.rod(beam,roofLine(0,3.22,-.13),roofLine(1,3.22,-.13),.104)
    g.rod(gold,roofLine(0,3.28),roofLine(1,3.28),.064)
    d.rod(0xbc422c,p(s*2.04,5.25,3.25),p(s*2.04,5.31,-.07),.089)
  }
  g.rod(0xce4a2b,p(0,6.54,-.1),p(0,6.54,3.33),.112)
  d.box(pine,0,4.09,3.02,2.68,.21,.26)
  for(let i=0;i<17;i++) {
    d.bunch(i%2?0x519935:0x336938,i*.148-1.18,4.23,3.02,.12,.18)
    d.bunch(i%3===1?0xffcb25:0xff5c62,i*.148-1.18,4.3+.075*Math.sin(i*3.7),3.13,.078)
  }
}

function facade(g:Timber,d:Timber,glass:Timber,level:number) {
  const tile=level>=2
  const border=tile?ivory:cane
  const wall=level===3?0xffd476:tile?0xe2a35a:0xbb6e37
  g.box(beam,0,.21,0,8.8,.49,5.88)
  g.box(tile?0xe1a76f:wood,0,.48,0,8.92,.12,5.93)
  g.box(wall,0,2,-.62,8.65,2.95,4.64)
  for(let i=0;i<3;i++) {
    const h=.18*(3-i),z=2.86+.26*i
    g.box(tile?clay:wood,0,h/2,z,2.43+.21*i,h,.285)
    d.box(border,0,h-.025,z,2.48+.21*i,.06,.31)
  }
  for(let i=-18;i<=18;i++) {
    const x=i*.234
    d.front(wall,x,2,1.707,.226,2.88,.86+.06*((i+20)*7%5))
    d.panel(i%2?0xad6338:0xbc723f,p(x-.11,.546,1.71),p(x+.11,.546,1.71),
      p(x+.11,.546,2.825),p(x-.11,.546,2.825))
  }
  // Nẹp cửa kép, tay nắm và ô chớp cao đón gió.
  g.box(beam,0,1.85,1.79,2.08,2.59,.15)
  g.front(pine,0,1.84,1.885,1.84,2.55)
  g.front(border,0,2.93,1.911,1.85,.265)
  for(let i=-7;i<=7;i++) d.front(beam,i*.118,2.93,1.924,.075,.185)
  for(const s of sides) {
    g.front(jade,.462*s,1.67,1.907,.87,2.16)
    for(let i=0;i<3;i++) {
      const y=.99+.68*i
      d.front(pine,.466*s,y,1.917,.695,.585)
      d.front(i===2?blue:0x297363,.466*s,y,1.927,.594,.495)
    }
    d.bunch(gold,s*.118,1.61,1.969,.064)
    // Hai cặp cột, kèo chéo và ngạch gỗ.
    for(const x of [1.49,4.13]) {
      g.box(wood,s*x,1.96,2.79,.188,2.96,.213)
      for(const y of [.62,.78,2.85,3.12]) d.box(y<.7?beam:border,x*s,y,2.79,.246,.098,.247)
      d.rod(beam,p(s*x,2.56,2.79),p(s*(x+(x<2?1:-1)*.61),3.24,2.79),.078)
    }
    for(const z of [-2.88,-1.11,.68,1.67]) g.box(wood,4.31*s,1.92,z,.125,2.93,.129)
    g.box(pine,s*4.334,1.96,-.22,.063,1.4,1.35)
    for(let i=0;i<7;i++) d.box(jade,s*4.39,1.42+.18*i,-.22,.035,.08,1.27)
    // Cửa sổ cánh chớp, kính lên đèn khi trời tối.
    const x=s*2.77
    g.front(beam,x,1.98,1.757,1.55,1.54)
    glass.front(ivory,x,1.98,1.777,1.37,1.36)
    for(let j=-2;j<=2;j++) d.front(wood,x+j*.24,1.98,1.796,.036,1.38)
    d.front(wood,x,2.28,1.806,1.46,.065)
    d.box(border,x,1.207,1.808,1.68,.095,.196)
    for(const u of sides) {
      const left=x+u*.786,right=x+u*1.235
      g.panel(jade,p(left,1.24,1.822),p(right,1.24,2.058),p(right,2.72,2.058),p(left,2.72,1.822))
      for(let i=0;i<11;i++) {
        const y=i*.122+1.34
        d.panel(pine,p(left,y,1.844),p(right,y,2.08),p(right,y+.05,2.08),p(left,y+.05,1.844))
      }
    }
    g.box(beam,0,3.315,s*2.81,8.81,.176,.218)
    g.box(beam,0,3.28,s*1.71,8.81,.127,.178)
    d.box(border,0,3.203,s*2.81,8.83,.056,.23)
    // Cửa sổ sau nhà nhìn ra đường chợ.
    g.box(pine,s*2.44,1.92,-2.967,1.81,1.36,.08)
    glass.front(ivory,s*2.44,1.92,-3.013,1.58,1.12)
    for(let j=-2;j<=2;j++) d.front(wood,s*2.44+j*.27,1.92,-3.032,.056,1.14)
  }
  g.box(dark,0,3.11,3.429,3.05,.748,.14)
}

function vase(d:Timber,x:number,z:number,c:number) {
  d.urn(clay,x,0,z,[[0,.185],[.31,.283],[.36,.282]])
  d.urn(cane,x,0,z,[[.32,.304],[.394,.3]])
  d.bunch(wood,x,.37,z,.287,.065)
  for(let i=0;i<13;i++) {
    const x1=x+.26*Math.cos(i*2.4),z1=z+.26*Math.sin(i*2.4),y=.55+.11*(i%4)
    d.bunch(i%2?0x769537:0x387b41,x1,y-.06,z1,.158,.203)
    if(i%3) d.bunch(i%2?c:0xffcb32,x1,y+.105,z1,.117)
  }
}

function porch(d:Timber,lamp:Timber,level:number) {
  for(const side of sides) {
    vase(d,side*1.78,3.15,0xff6c72)
    vase(d,side*4.33,3.21,0xff6523)
    // Tay vịn bằng tre và dây hoa giấy leo dọc đầu hiên.
    if (level>1) {
      for(let k=0;k<11;k++) {
        const x=side*(1.66+k*.225)
        d.rod(wood,p(x,.5,2.81),p(x,1.082,2.81),.033,.033,4)
      }
      d.box(wood,side*2.82,1.08,2.81,2.51,.104,.13)
      d.box(cane,side*2.82,1.136,2.81,2.56,.043,.152)
      const rnd=randomSequence(42+side)
      for(let k=0;k<21;k++) {
        const x=side*(4.3-.193*Math.max(0,k-11)+.19*rnd()-.095)
        const y=Math.min(.29*k+.18,3.216)+.175*rnd()
        const z=2.91+.46*Math.min(1,k/12)
        d.bunch(k%2?0x4d882e:0x2d663b,x,y,z,.251,.283)
        if (k>=4) {
          d.bunch(0xd63252,x+.158*rnd(),y-.043,z+.167,.129)
          d.bunch(0xff6994,x-.168*rnd(),y+.11,z+.164,.143)
        }
      }
    }
    // Đèn giấy xếp nếp, chụp đồng và tua chỉ đỏ.
    const x=side*(level===1?1.88:2.06)
    const size=level===1?.154:.225
    d.rod(beam,p(x,2.71,3.15),p(x,3.35,3.15),.012)
    for(const y of [2.27,2.79]) d.urn(beam,x,y,3.15,[[-.059,.125],[.063,.125],[.068,0]])
    lamp.urn(level===1?0xffdb82:0xff852f,x,2.53,3.15,[[-.231,.111],[-.117,size],[.117,size],[.231,.111]])
    lamp.urn(0xffdf7b,x,2.53,3.15,[[-.049,size+.004],[.049,size+.004]])
    d.rod(clay,p(x,2.25,3.15),p(x,2.014,3.15),.025,.065)
  }
  // Võng vải sọc, buộc vào hai cột bên trái.
  const sling=(k:number,w:number)=>p(-1.54-2.52*k,1.81-(.851-.18*Math.abs(w))*Math.sin(k*Math.PI),
    2.652+.4*w*Math.sin(k*Math.PI))
  for(let j=0;j<12;j++) {
    for(let i=0;i<5;i++) {
      const a=j/12,b=(j+1)/12,l=-1+.4*i,r=l+.4
      d.panel([jade,ivory,clay,ivory,jade][i],sling(a,l),sling(a,r),sling(b,r),sling(b,l))
    }
  }
  // Một bàn trà dưới cửa sổ, ghế đẩu và ấm men xanh.
  for(const x of [...porchStools,2.809]) {
    const table=x===2.809
    const h=table?.671:.402,r=table?.386:.214
    d.urn(wood,x,.536,porchTableZ,[[0,r*.69],[h-.081,r*.461],[h-.073,r],[h,r]])
    d.urn(cane,x,.536+h,porchTableZ,[[0,r],[.024,0]])
  }
  d.urn(jade,2.809,1.227,2.37,[[0,.098],[.084,.176],[.198,.134],[.226,.08],[.235,0]])
  d.rod(jade,p(2.89,1.312,2.37),p(3.049,1.426,2.37),.068,.031)
  d.bunch(gold,2.809,1.48,2.37,.034)
  for(const x of [2.6,3.032]) d.urn(ivory,x,1.222,2.553,[[0,.053],[.089,.082]])
  d.urn(0x9e4924,-3.432,0,3.157,[[0,.241],[.198,.382],[.636,.41],[.812,.265],[.888,.27]])
  d.urn(cane,-3.432,0,3.157,[[.837,.316],[.909,.31],[.976,0]])
  d.bunch(wood,-3.432,.989,3.157,.071,.048)
  // Lá chuối rủ xuống hai bên vách, mỗi lá có một nếp gấp ở sống.
  for(const s of sides) {
    const stem=p(4.92*s,2.06+(s>0?.98:0),s*1.33)
    d.rod(0x778d2c,p(s*4.94,0,stem.z),stem,.206,.096)
    for(let j=0;j<13;j++) {
      const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a)
      const base=stem.clone().add(p(0,-j*.102,0))
      const leaf=(t:number,w:number)=>base.clone().add(p(
        dx*t-w*dz, t*(4.73-4.17*t-.19*j)-Math.abs(w)*.83, dz*t*1.85+w*dx))
      for(let k=0;k<5;k++) for(const u of sides) {
        const a=k*.2,b=a+.2
        const w=(t:number)=>.303*u*Math.sin(Math.PI*t)
        d.panel(j%2?0x66a946:0x40914d,leaf(a,0),leaf(a,w(a)),leaf(b,w(b)),leaf(b,0),u<0?.82:1.2)
      }
    }
  }
}

function plaque() {
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=176
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#17544b'
  ctx.fillRect(0,0,768,176)
  ctx.strokeStyle='#ffcb70'
  ctx.lineWidth=6
  ctx.strokeRect(7,7,754,162)
  ctx.fillStyle='#fff3bf'
  ctx.font='bold 97px Georgia, serif'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillText('NHÀ MÌNH',384,98,515)
  for(const x of [74,694]) {
    ctx.fillStyle='#ffce67'
    ctx.beginPath()
    for (let k=0;k<8;k++) {
      const a=k*Math.PI/4,r=k%2?13:33
      ctx.lineTo(x+r*Math.cos(a),88+r*Math.sin(a))
    }
    ctx.fill()
  }
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  return map
}

function makeHouse(level:number) {
  const g=new Timber(),d=new Timber(),glass=new Timber(),lamp=new Timber()
  facade(g,d,glass,level)
  roof(g,d,level)
  if (level===3) loft(g,d,glass)
  porch(d,lamp,level)
  const count=g.positions.length/3
  g.positions=g.positions.concat(d.positions)
  g.colors=g.colors.concat(d.colors)
  return {body:g.geometry(),windows:glass.geometry(),lanterns:lamp.geometry(),count}
}

// Đèn cửa sổ và đèn trong phòng cùng bật khi chiều xuống.
export function houseNight() {
  return 1-smooth(5.1,6.24,calendar.hour)+smooth(17.2,18.4,calendar.hour)
}

const day=new Color(0x497279), dusk=new Color(0xffbd64)
export function Farmhouse({level}:{level:number}) {
  const {body,windows,lanterns,count}=useMemo(()=>makeHouse(level),[level])
  const map=useMemo(plaque,[])
  const root=useRef<Group>(null!),wall=useRef<Mesh>(null!),near=useRef<Group>(null!)
  const panes=useRef<MeshBasicMaterial>(null!)
  const quality=useGame(s=>s.quality)
  useEffect(()=>()=>map.dispose(),[map])
  useEffect(()=>()=>{body.dispose();windows.dispose();lanterns.dispose()},[body,windows,lanterns])
  useFrame(({camera,scene})=>{
    const d=Math.hypot(camera.position.x-house.x,camera.position.z-house.z)
    root.current.visible=d<Math.min(110,scene.fog instanceof Fog ? scene.fog.far+7 : 110)
    if (!root.current.visible) return
    const night=houseNight()
    panes.current.color.copy(day).lerp(dusk,night)
    near.current.visible=d<(quality==='low'?21:quality==='medium'?30:49)
    wall.current.castShadow=quality!=='low' && d<28
    body.setDrawRange(0,near.current.visible?Infinity:count)
  })
  return <group ref={root} position={[house.x,villageY,house.z]} name="Nhà mình">
    <mesh ref={wall} geometry={body} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <mesh geometry={windows}><meshBasicMaterial ref={panes} vertexColors side={DoubleSide}/></mesh>
    <group ref={near}>
      <mesh geometry={lanterns}><meshBasicMaterial vertexColors side={DoubleSide}/></mesh>
      <mesh position={[0,3.11,3.503]}>
        <planeGeometry args={[2.97,.68]}/>
        <meshBasicMaterial map={map}/>
      </mesh>
    </group>
  </group>
}
