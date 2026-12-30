import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color, CylinderGeometry, DoubleSide, DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, MathUtils,
  Matrix4, MeshBasicMaterial, MeshLambertMaterial, Object3D,
} from 'three'
import { Part } from './Traveler'
import { location, useGame } from './game'
import { channelX, onDeck, tram } from './terrain'
import { weather } from './weather'

const { sin,cos,PI }=Math
const { lerp,smoothstep,damp }=MathUtils
const tau=2*PI
const white='#fffdf0', grey='#d5e3e7', amber='#ffac23', black='#213434'
type Point=[number,number,number]
function oval(g:Part,color:string,center:Point,x:number,y:number,z:number) {
  g.add(color,new IcosahedronGeometry(1).scale(x,y,z),center)
}

// Mỏ hướng theo trục +Z, vai ở gốc cánh. Các lông dài xòe về phía đuôi.
function egret() {
  const body=new Part(),head=new Part(),wing=new Part()
  oval(body,grey,[0,-.021,-.026],.164,.142,.338)
  oval(body,white,[0,.026,.012],.174,.158,.31)
  body.add(white,new CylinderGeometry(.04,.115,.3,7).rotateX(-1.72),[0,.057,-.31])
  for (const s of [-1,1]) {
    oval(body,'#f8f9f5',[s*.109,.037,-.081],.088,.119,.303)
    for (let i=0;i<3;i++) {
      const x=s*(.156-i*.022)
      body.quad(i===0?grey:white,[x,.096,-.11],[x+s*.027,.053,-.104],
        [x*.75,.038+i*.02,-.41],[x*.48,.119,-.1])
    }
  }
  oval(head,white,[0,0,.014],.092,.089,.137)
  oval(head,white,[0,.036,.012],.076,.07,.102)
  head.add(amber,new CylinderGeometry(.003,.043,.298,7).rotateX(1.59),[0,-.017,.226])
  head.add('#db741b',new CylinderGeometry(.003,.016,.235,5).rotateX(1.47),[0,-.034,.216])
  for(const s of [-1,1]) {
    oval(head,amber,[.074*s,.019,.052],.015,.028,.034)
    oval(head,black,[.085*s,.021,.052],.012,.021,.019)
    oval(head,white,[.095*s,.029,.059],.004,.006,.006)
    head.rod(white,[0,.061,-.008],[.046*s,.082,-.206],.023,5)
  }
  oval(wing,white,[.27,0,-.043],.36,.064,.215)
  wing.quad(white,[.03,0,-.16],[.067,0,.086],[.56,0,.121],[.811,0,-.18])
  for(let i=0;i<10;i++) {
    const u=i/9
    const x=.052+.49*u, dx=.065+.41*u, reach=.313-.15*u**5
    wing.quad(i%2?white:grey,[x,0,-.072],[x+.061,.011,.081],
      [x+dx,.012,-reach+.06],[x+dx-.047,0,-reach])
  }
  return {body,head,wing}
}

function duck() {
  const g=new Part()
  oval(g,'#d9a25e',[0,0,0],.172,.145,.332)
  oval(g,'#a65829',[0,.032,.091],.156,.138,.229)
  oval(g,'#fff2c0',[0,.141,.156],.102,.061,.104)
  oval(g,'#12645c',[0,.245,.175],.129,.132,.141)
  oval(g,'#efa035',[0,.227,.325],.085,.036,.101)
  for (const s of [-1,1]) {
    oval(g,black,[.103*s,.278,.243],.023,.029,.027)
    oval(g,'#603920',[.118*s,.058,-.092],.081,.086,.231)
    oval(g,'#217d8b',[.16*s,.096,-.105],.038,.037,.105)
  }
  g.rod(black,[0,.061,-.186],[0,.139,-.37],.092)
  return g
}

function ripple() {
  const g=new Part()
  for(let i=0;i<24;i++) {
    const edge=(r:number,j:number):Point=>[r*sin(j*tau/24),0,r*cos(j*tau/24)]
    if (i%8!==0) g.quad('#caffed',edge(.96,i),edge(1,i),edge(1,i+1),edge(.96,i+1))
    g.quad('#135c51',[0,0,0],edge(.67,i),edge(.67,i+1),[0,0,0])
  }
  return g
}

const perches=[-46,-35,-23,-14,-6,1,8,16,28,34,42]
const families=[-32,-18,-1,11,29,39]

// Mỗi bộ phận dùng chung lưới cho cả đàn. Chỉ đưa chim gần máy quay vào bộ đệm.
function buildFlock() {
  const flock=new Group()
  flock.name='Chim nước Trà Sư'
  const paint=new MeshLambertMaterial({vertexColors:true,side:DoubleSide})
  const foam=new MeshBasicMaterial({vertexColors:true,side:DoubleSide,transparent:true,opacity:.53,depthWrite:false})
  const groups:InstancedMesh[]=[]
  const root=new Object3D(), local=new Object3D(), matrix=new Matrix4()
  function batch(name:string,shape:Part,count:number,water=false) {
    const mesh=new InstancedMesh(shape.geometry(),water?foam:paint,count)
    mesh.name=name
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.frustumCulled=false
    mesh.count=0
    groups.push(mesh)
    flock.add(mesh)
    return mesh
  }
  const g=egret(),n=perches.length
  const body=batch('Cò trắng',g.body,n)
  const head=batch('Đầu cò',g.head,n)
  const wings=batch('Cánh cò',g.wing,n*2)
  const bone=new Part()
  bone.rod('#ffffff',[0,0,0],[0,1,0],1,6)
  const joints=batch('Cổ và chân cò',bone,n*7)
  const pale=new Color(white),brown=new Color('#693722')
  const ducks=batch('Đàn vịt trời',duck(),families.length*3)
  const wakes=batch('Gợn nước của chim',ripple(),n+families.length*3,true)
  function put(mesh:InstancedMesh,x:number,y:number,z:number,pitch=0,yaw=0,roll=0,sx=1,sy=1,sz=1) {
    local.position.set(x,y,z)
    local.scale.set(sx,sy,sz)
    local.rotation.set(pitch,yaw,roll,'YXZ')
    local.updateMatrix()
    mesh.setMatrixAt(mesh.count++,matrix.multiplyMatrices(root.matrix,local.matrix))
  }
  function link(x:number,y:number,z:number,h:number,d:number,r:number) {
    joints.setColorAt(joints.count,x===0?pale:brown)
    put(joints,x,y,z,Math.atan2(d-z,h-y),0,0,r,Math.hypot(h-y,d-z),r)
  }
  const birds=perches.map((base,i)=>({
    base,side:i%2?1:-1,yaw:i%2?-1.45:1.45,
    start:-100,direction:1,ready:0,clock:0,phase:1.81*i,auto:0,lastSeen:-10,
  }))
  const broods=families.map(()=>({avoid:0,side:1}))
  function update(t:number,dt:number,range:number,boat:boolean) {
    for(const mesh of groups) mesh.count=0
    const deck=onDeck(location.x,location.z)
    for (const bird of birds) {
      const {base,side,phase}=bird
      if (Math.abs(base-location.z)>range+8) continue
      // Tính lịch cất cánh từ lúc vào vùng nhìn, kể cả khi đã chơi hàng giờ.
      if(t-bird.lastSeen>2) bird.auto=t+4+((phase*7+8)%36)
      bird.lastSeen=t
      const time=t+phase
      // Khi lội, cò bước chậm dọc mép bèo. Nhịp chân dừng lúc cúi bắt mồi.
      const walk=.47*bird.clock+phase
      const shore=base+1.07*sin(walk)
      const rim=side*(2.47+.24*cos(walk))
      const gap=Math.hypot(channelX(shore)+rim-location.x,shore-location.z)
      const duration=6.4+.29*cos(phase)
      if(t>=bird.ready && (gap<(boat?5.3:deck?2.65:3.35) || t>=bird.auto)) {
        bird.start=t
        bird.direction=shore>location.z?1:-1
        bird.ready=t+duration+6
        bird.auto=t+26+8*sin(phase)
      }
      // Đường bay ôm theo luồng nước, giữa vách cây bên trái và cầu bên phải.
      const u=Math.min(1,(t-bird.start)/duration)
      const flying=u<1
      const flap=sin(t*14.3+phase)
      const open=smoothstep(u,0,.065)*(1-smoothstep(u,.924,1))
      const rise=smoothstep(u,.018,.204)*(1-smoothstep(u,.755,.987))
      const angle=tau*u
      const z=shore+bird.direction*7.1*sin(angle)
      const x=channelX(z)+rim*cos(angle)
      const moving=.5+.5*cos(time*.97)
      const dip=(1-smoothstep(Math.abs(sin(time*.61)),0,.64))*(1-moving)
      const preen=(1-smoothstep(Math.abs(cos(time*.29)),0,.31))*(1-dip)
      const feed=dip*(1-open), groom=preen*(1-open)
      const step=moving*(1-dip)*(1-preen)
      if(!flying) bird.clock+=dt*step
      const stride=bird.clock*6.9+phase
      const y=.51+.024*sin(stride*2)*step+rise*(3.56+.18*cos(time*3.4)+.071*flap)-.082*feed
      const ahead=bird.direction*7.1*cos(angle)
      const heading=flying?Math.atan2(-rim*sin(angle)+ahead*(channelX(z+.5)-channelX(z-.5)),ahead)
        :Math.atan2(-side*.75,cos(walk))
      const turn=heading-bird.yaw
      bird.yaw+=Math.atan2(sin(turn),cos(turn))*(1-Math.exp(-dt*9))
      root.position.set(x,y,z)
      root.rotation.set(0,bird.yaw,0)
      root.updateMatrix()
      put(body,0,0,0,.077*feed-.13*open*cos(angle))
      if(open>.01) for(const s of [-1,1]) {
        put(wings,s*.104,.072,.06,0,0,(s>0?0:PI)+s*(.18+1.04*flap),open,1,open)
      }
      const neckY=.5-.707*feed-.297*groom-.384*open+.02*sin(time*3)
      const neckZ=.308+.271*feed-.307*groom+.185*open
      const elbowY=.149-.129*feed+.015*open
      const elbowZ=.255+.038*feed
      const bendY=.36-.43*feed-.111*groom-.192*open
      const bendZ=.132+.263*feed+.175*open
      link(0,0,.123,elbowY,elbowZ,.079)
      link(0,elbowY,elbowZ,bendY,bendZ,.051)
      link(0,bendY,bendZ,neckY,neckZ,.054)
      put(head,0,neckY,neckZ,.105+.787*feed+.296*groom,.28*sin(time*1.7)*(1-open)+groom*2.55)
      for (const s of [-1,1]) {
        const lift=s*.107*step
        const ankle=lerp(-y-.036+Math.max(0,lift*sin(stride)), -.067,open)
        const toe=lerp(lift*cos(stride)+s*.046,-.556,open)
        const hock=lerp(-.267,-.147,open)
        const back=lerp(-.104+toe*.35,-.306,open)
        link(s*.056,-.043,0,hock,back,.019)
        link(s*.056,hock,back,ankle,toe,.014)
      }
      if(rise<.08) {
        const r=.305+.05*sin(stride)+.29*feed+.27*open
        put(wakes,0,.017-y,.25*feed,0,0,0,r,1,r*1.3)
      }
    }
    // Các con nhỏ bơi theo vệt nước của con đầu đàn, dạt sang bên khi xuồng tới.
    families.forEach((base,i)=>{
      if(Math.abs(base-location.z)>range) return
      const brood=broods[i]
      const near=Math.abs(base-location.z)<9 && !deck
      if(near && brood.avoid<.01) brood.side=location.x>channelX(location.z)?-1:1
      brood.avoid=damp(brood.avoid,near?1:0,near?2.6:1.1,dt)
      for(let j=0;j<3;j++) {
        const a=t*.245+1.7*i-(j?.23:0)
        const mid=base+3.77*sin(a)
        const side=lerp(1.19*cos(a),brood.side*2.3+.47*cos(a),brood.avoid)
        const dz=3.77*cos(a)
        const yaw=Math.atan2(-sin(a)*lerp(1.19,.47,brood.avoid)+(channelX(mid+.5)-channelX(mid-.5))*dz,dz)
        const trail=j===0?0:.29, flank=j===0?0:j===1?.29:-.29
        const z=mid-trail*cos(yaw)-flank*sin(yaw)
        const x=channelX(mid)+side-trail*sin(yaw)+flank*cos(yaw)
        const scale=j===0?1:.61
        root.position.set(x,.076*scale+.016*sin(t*3+a),z)
        root.rotation.set(0,yaw,0)
        root.updateMatrix()
        put(ducks,0,0,0,.063*sin(t*4+a)+.71*Math.max(0,sin(t*1.7+i+j))**13,0,0,scale,scale,scale)
        const r=(.396+.037*sin(t*3+a))*scale
        put(wakes,0,.015-root.position.y,-.074*scale,0,0,0,r,1,r*1.42)
      }
    })
    for(const mesh of groups) {
      mesh.visible=mesh.count>0
      if(!mesh.visible) continue
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true
    }
  }
  return {flock,update,dispose() {
    for(const mesh of groups) { mesh.geometry.dispose(); mesh.dispose() }
    paint.dispose()
    foam.dispose()
  }}
}

export function WetlandBirds({level}:{level:number}) {
  const birds=useMemo(buildFlock,[])
  useEffect(()=>()=>birds.dispose(),[birds])
  useFrame(({camera},dt)=>{
    const state=useGame.getState()
    if(state.panel || state.room) return
    const range=state.quality==='low'?25:state.quality==='medium'?39:60
    birds.flock.visible=Math.abs(camera.position.x-tram.x)<range+10 && Math.abs(camera.position.z-tram.z)<range+55
    if(birds.flock.visible) birds.update(weather.elapsed,Math.min(dt,.1),range,state.mode==='boat')
  })
  return <primitive object={birds.flock} position-y={level}/>
}
