import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Color, DoubleSide, Fog, Group, InstancedBufferAttribute, InstancedMesh, Mesh,
  type MeshLambertMaterial, Object3D, Vector3 as V,
} from 'three'
import { Batch, palm } from './Flora'
import { useGame } from './game'
import { pond } from './harvest'
import { randomSequence, smooth } from './terrain'
import { villageY } from './village'
import { weather } from './weather'

const tau=Math.PI*2, surface=.035
const vec=(x:number,y:number,z:number)=>new V(x,y,z)
const radial=(a:number,r:number,y=0)=>vec(Math.cos(a)*r,y,Math.sin(a)*r)
const shore=(a:number,r=1,y=surface)=>vec(pond.x+pond.rx*Math.cos(a)*r,y,pond.z+pond.rz*Math.sin(a)*r)
const gold=new Color(0xffc768), bamboo=new Color(0xca8743), wood=new Color(0x854727)
const white=new Color(0xd1fff0)

function quad(g:Batch,c:Color,a:V,b:V,d:V,e:V,light=1) {
  g.face(a,b,d,c,light)
  g.face(a,d,e,c,light)
}

// Các vành nước từ tâm ra bờ có màu khác nhau như bóng cây và vùng nước nông.
function water(g:Batch,random:()=>number) {
  const deep=new Color(0x117b82), light=new Color(0x23c6b5), edge=new Color(0x98d4a2)
  const n=60
  let line=[{p:shore(0,0),c:deep.clone().lerp(light,.51)}]
  const tri=(a:typeof line[number],b:typeof line[number],c:typeof line[number])=>{
    g.positions.push(a.p.x,a.p.y,a.p.z,b.p.x,b.p.y,b.p.z,c.p.x,c.p.y,c.p.z)
    g.colors.push(a.c.r,a.c.g,a.c.b,b.c.r,b.c.g,b.c.b,c.c.r,c.c.g,c.c.b)
  }
  for(const r of [.25,.47,.65,.78,.87,.94,.983,1]) {
    const next=Array.from({length:n},(_,i)=>{
      const a=(i+(random()-.5)*.5)*tau/n
      const p=shore(a,r+(r<.87 ? (random()-.5)*.08:0))
      const c=deep.clone().lerp(light,.43+.19*Math.sin(.9*p.z+.68*p.x)+.17*random()*r)
        .lerp(edge,.8*smooth(.72,1,r))
      const shadow=smooth(.55,.9,r+Math.sin(7*a)*.05)
      if(p.x<59 || p.z>39 || p.z<29) c.lerp(deep,shadow*.88)
      return {p,c}
    })
    for(let i=0;i<n;i++) {
      const j=(i+1)%n
      tri(line[i]??line[0],next[j],next[i])
      if (line.length>1) tri(line[i],line[j],next[j])
    }
    line=next
  }
}

// Tàu lá chuối gập dọc sống, mép tách thành từng dải theo chiều gân lá.
function banana(g:Batch,x:number,z:number,h:number) {
  const tip=vec(x+.19,h,z)
  g.stem(vec(x,-.05,z),tip,.19,.12,new Color(0x829544))
  for(let i=0;i<10;i++) {
    const a=i*2.4, s=.75+.15*Math.sin(i*3.8)
    const side=radial(a+Math.PI/2,1), rise=i*.13+.25
    const direction=radial(a,1.9*s)
    const rib=(t:number)=>tip.clone().addScaledVector(direction,t)
      .add(vec(0,Math.sin(t*2.6)*.48+t*rise-t*t*.99,0))
    const green=new Color([0x549b3c,0x3a8236,0x9fc43b,0x6eaf36][i%4])
    for(let k=0;k<6;k++) {
      const t=k/6, u=(k+1)/6
      const b=rib(t),e=rib(u)
      g.stem(b,e,.026-.02*t,.026-.02*u,new Color(0xc5cd57),3)
      for(const f of [-1,1]) {
        const outer=(v:number)=>rib(v+.05).addScaledVector(side,f*.36*Math.sin(v*3.09))
          .sub(vec(0,.12*Math.sin(v*3.09),0))
        quad(g,green,b,e,outer(u-.022),outer(t),f>0?1:.78)
      }
    }
  }
}

function lotus(g:Batch,p:V,size:number,flower:boolean,seed:number) {
  const c=new Color([0x4d983e,0xa2c74f,0x76b836,0x52984b][seed%4])
  const edge=(i:number)=>p.clone().add(radial(seed+i*.47,size*(1+.09*Math.sin(i*4)),.019+.008*(i%2)))
  for(let i=0;i<12;i++) g.face(p,edge(i+1),edge(i),c,i%2?1:.91)
  if (!flower) return
  const base=p.clone().add(vec(0,.06,0))
  g.stem(p,base,.016,.014,c)
  const tint=new Color(seed%3?0xff85a3:0xffded2)
  for(let i=0;i<14;i++) {
    const a=i*2.4, up=i<9?.57:.79, d=i<9?.61:.29
    const tip=base.clone().add(radial(a,size*d,up*size))
    const left=base.clone().add(radial(a-.58,size*.32,.24*size))
    const right=base.clone().add(radial(a+.58,size*.32,.24*size))
    quad(g,tint,base,left,tip,right,i<9?1:1.37)
  }
  g.stem(base,base.clone().add(vec(0,.56*size,0)),.085,.045,gold)
}

function bank(g:Batch,detail:Batch,random:()=>number) {
  const stone=[0xafa082,0x978875,0xb49877,0x917b66,0xcbb38c]
  for(let i=0;i<105;i++) {
    const a=i*tau/105
    const base=shore(a,1.018+(random()-.5)*.045,-.012)
    if (base.x>68 && Math.abs(base.z-34)<1.57) continue
    const r=.24+.38*random()
    g.clump(base,vec(r,.09+r*.35,r*.91),new Color(stone[i%5]),random)
    const higher=i%7===0 || Math.cos(a)<-.72
    const hue=new Color([0x528639,0x92b233,0x487733,0x98b434][i%4])
    if (higher) g.clump(shore(a,1.067),vec(.71,.37+.33*random(),.58),hue,random)
    if (random()<.29) continue
    for (let k=0;k<11;k++) {
      const heading=tau*random()
      const p=shore(a+(random()-.5)*.078,.962+.092*random(),.002)
      const h=.22+random()*(higher?1.17:.68)
      const dir=radial(heading,.36*h,h)
      const tip=p.clone().add(dir)
      const w=radial(heading+Math.PI/2,.045)
      const mid=p.clone().addScaledVector(dir,.5)
      mid.y+=h*.14
      quad(detail,hue,p.clone().add(w),p.clone().sub(w),mid.clone().sub(w),mid.clone().add(w))
      detail.face(mid.clone().add(w),mid.clone().sub(w),tip,hue,1.26)
      if (h>.67 && k%5===0) {
        const head=p.clone().add(radial(heading,.2,1.19*h))
        detail.stem(p,head,.016,.012,hue,3)
        detail.stem(head,head.clone().add(radial(heading,.04,.23)),.047,.035,new Color(0x9c5023),5)
      }
    }
  }
  for(const [a,n] of [[.47,10],[1.38,7],[2.22,12],[3.6,11],[4.85,7],[5.79,12]]) {
    for(let i=0;i<n;i++) {
      const pos=shore(a+(random()-.5)*.59,.64+random()*.25,.055+i*.0012)
      if (pos.x>67.53 && Math.abs(pos.z-34)<1.46) continue
      lotus(detail,pos,.16+.22*random(),i%4===0,i)
    }
  }
  palm(g,vec(52.7,0,30.22),5.7,random,false)
  palm(g,vec(51.39,0,37.31),6.86,random,false)
  palm(g,vec(54.01,0,39.32),4.72,random,false)
  banana(g,50.82,33.51,2.45)
  banana(g,52.05,35.1,1.64)
  banana(g,55.2,28.53,2.04)
}

function footbridge(g:Batch,d:Batch,random:()=>number) {
  for(let i=0;i<13;i++) {
    const x=68+i*3.6/13, w=.268, y=.102-.007*random()
    const z=32.81+.035*random(), end=35.19-.035*random()
    const hue=new Color([0xc67c3f,0xd18b4c,0xbc7342,0xd49357,0xd08746][i%5])
    quad(g,hue,vec(x,y,z),vec(x,y,end),vec(x+w,y,end),vec(x+w,y,z))
    for(const u of [x,x+w]) quad(g,wood,vec(u,0,z),vec(u,y,z),vec(u,y,end),vec(u,0,end))
    for(const v of [z,end]) {
      quad(g,bamboo,vec(x,0,v),vec(x,y,v),vec(x+w,y,v),vec(x+w,0,v))
      const nail=vec(x+.14,y+.003,v<34?33:35)
      d.clump(nail,vec(.021,.006,.02),wood,random)
    }
    for(let j=0;j<4;j++) {
      const offset=x+.035+random()*.2, t=33+random()*1.32
      d.face(vec(offset,y+.002,t),vec(offset+.013,y+.002,t+.19),vec(offset,y+.002,t+.63),j%2?bamboo:gold)
    }
  }
  for(const x of [68.18,70.98]) for(const z of [32.95,35.05]) {
    const h=x<69?.58:.4
    g.stem(vec(x,0,z),vec(x,h,z),.098,.088,wood,8)
    g.stem(vec(x,h,z),vec(x,h+.006,z),.088,0,bamboo,8)
    for(let k=0;k<3;k++) {
      const y=h-.15+k*.024
      d.stem(vec(x,y,z),vec(x,y+.019,z),.103,.103,gold,8)
    }
  }

  // Giỏ tre thắt miệng, đai đan và quai xách.
  const at=(h:number)=>vec(69.14,h,34.82)
  const profile=[[.1,.22],[.21,.33],[.43,.31],[.59,.18],[.64,.21]]
  for(let i=1;i<profile.length;i++) {
    const [y,r]=profile[i-1], [v,s]=profile[i]
    g.stem(at(y),at(v),r,s,bamboo,14)
    for(let j=0;j<4;j++) {
      const a=y+(v-y)*j/4, b=r+(s-r)*j/4+.008
      d.stem(at(a),at(a+.018),b,b+(s-r)*.018/(v-y),j%2===0?gold:wood,14)
    }
  }
  d.stem(at(.607),at(.609),.19,0,new Color(0x4b2b24),14)
  const handle=(a:number)=>at(.635+.32*Math.sin(a)).add(vec(.199*Math.cos(a),0,0))
  for(let i=0;i<10;i++) d.stem(handle(i*Math.PI/10),handle((i+1)*Math.PI/10),.021,.021,wood,5)
}

function spareRod() {
  const g=new Batch()
  // Cần tre tựa cọc, sợi cước và phao hai màu.
  const rod=(t:number)=>vec(69.36-3.84*t,.14+1.68*t-.59*t*t,33.12-1.34*t)
  for(let i=0;i<12;i++) {
    const t=i/12, r=.036-.023*t
    g.stem(rod(t),rod(t+1/12),r,r-.002,i<3?wood:bamboo)
    g.stem(rod(t),rod(t+.009),r*1.2,r*1.2,i<3?gold:wood)
  }
  const end=rod(1)
  const float=vec(end.x-.1,.04,end.z-.11)
  g.stem(end,float,.005,.004,white,3)
  g.stem(float,vec(float.x,.17,float.z),.05,.072,white,8)
  g.stem(vec(float.x,.17,float.z),vec(float.x,.34,float.z),.072,.011,new Color(0xff5127),8)
  return g.geometry()
}

function details() {
  const random=randomSequence(3675)
  const base=new Batch(), near=new Batch(), light=new Batch(), ring=new Batch(), fish=new Batch()
  water(base,random)
  bank(base,near,random)
  footbridge(base,near,random)
  for(let i=0;i<167;i++) {
    const p=shore(random()*tau,.86*Math.sqrt(random()),.044)
    const s=radial(1.57,.1+.32*random()), w=radial(0,.016+.028*random())
    quad(light,i%4===0?white:new Color(0x8bdac4),p.clone().add(s),p.clone().add(w),p.clone().sub(s),p.clone().sub(w))
  }
  for(let i=0;i<24;i++) {
    const a=tau*i/24,b=tau*(i+1)/24
    quad(ring,white,radial(a,1),radial(b,1),radial(b,.94),radial(a,.94))
  }
  const dark=new Color(0x0b5960)
  fish.clump(vec(0,0,0),vec(.36,.017,.119),dark,random)
  for(const s of [-1,1]) {
    fish.face(vec(-.15,0,0),vec(-.45,0,s*.145),vec(-.39,0,0),dark)
    fish.face(vec(.14,0,.06*s),vec(-.08,0,.177*s),vec(-.09,0,0),dark)
  }
  const rings=ring.geometry(), fade=new InstancedBufferAttribute(new Float32Array(50),1)
  rings.setAttribute('fade',fade)
  return {base:base.geometry(),near:near.geometry(),glints:light.geometry(),rings,fade,fish:fish.geometry(),pose:new Object3D()}
}

// Mỗi gợn nước tự nhạt dần khi lan rộng. Toàn bộ các vòng vẫn chỉ dùng một lượt vẽ.
const rippleFade:MeshLambertMaterial['onBeforeCompile']=shader=>{
  shader.vertexShader='attribute float fade; varying float opacityRing;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>','#include <begin_vertex>\nopacityRing=fade;')
  shader.fragmentShader='varying float opacityRing;\n'+shader.fragmentShader.replace(
    '#include <opaque_fragment>','diffuseColor.a*=opacityRing;\n#include <opaque_fragment>')
}

export function Pond() {
  const {base,near,glints,rings,fade,fish,pose}=useMemo(details,[])
  const rod=useMemo(spareRod,[])
  const fishing=useGame(s=>!!s.fishing)
  const low=useGame(s=>s.quality==='low')
  const root=useRef<Group>(null!), close=useRef<Group>(null!)
  const light=useRef<Mesh>(null!)
  const school=useRef<InstancedMesh>(null!), ripples=useRef<InstancedMesh>(null!)
  useFrame(({camera,scene})=>{
    const d=(camera.position.x-pond.x)**2+(camera.position.z-pond.z)**2
    root.current.visible=d<Math.min(low?65:92,scene.fog instanceof Fog?scene.fog.far+11:92)**2
    if (!root.current.visible) return
    close.current.visible=d<(low?28:44)**2
    if (!close.current.visible) return
    const t=weather.elapsed
    light.current.position.set(.132*Math.sin(t),0,.08*Math.cos(t*.61))
    const swimmers=school.current, waves=ripples.current
    swimmers.count=low?4:7
    for(let i=0;i<swimmers.count;i++) {
      const a=i*3.1+t*(.21+i*.008)
      const r=2.4+i*.47
      pose.position.set(pond.x+r*Math.cos(a),.054,pond.z+r*.62*Math.sin(a)+.55*Math.cos(i*2.4+t*.49))
      pose.rotation.y=Math.atan2(-.62*Math.cos(a),-Math.sin(a))+.14*Math.sin(6*t+i*4)
      pose.scale.setScalar(.64+.19*Math.sin(i*2))
      pose.updateMatrix()
      swimmers.setMatrixAt(i,pose.matrix)
    }
    swimmers.instanceMatrix.needsUpdate=true
    waves.count=(low?9:17)+Math.round(weather.rain*(low?9:33))
    for(let i=0;i<waves.count;i++) {
      const rain=i>=(low?9:17)
      const phase=(t*(rain?1.1:.49)+i*.713)%1
      const a=i*2.4,r=i===0?0:.19+.64*Math.abs(Math.sin(i*3.73))
      const x=i===0 && !fishing?65.42:pond.x+pond.rx*r*Math.cos(a), z=i===0 && !fishing?31.67:pond.z+pond.rz*r*Math.sin(a)
      pose.position.set(x,.049,z)
      pose.scale.setScalar((rain ? .28 : .61)*phase)
      fade.setX(i,1-smooth(.43,1,phase))
      pose.updateMatrix()
      waves.setMatrixAt(i,pose.matrix)
    }
    waves.instanceMatrix.needsUpdate=true
    fade.needsUpdate=true
  })
  return <group ref={root} position-y={villageY}>
    <mesh geometry={base} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <group ref={close}>
      <mesh geometry={rod} visible={!fishing}><meshLambertMaterial vertexColors side={DoubleSide}/></mesh>
      <mesh geometry={near} receiveShadow>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <mesh geometry={glints} ref={light}>
        <meshLambertMaterial vertexColors transparent opacity={.57} depthWrite={false} side={DoubleSide}/>
      </mesh>
      <instancedMesh ref={school} args={[fish,undefined,7]} frustumCulled={false}>
        <meshLambertMaterial vertexColors transparent opacity={.75} depthWrite={false} side={DoubleSide}/>
      </instancedMesh>
      <instancedMesh ref={ripples} args={[rings,undefined,50]} frustumCulled={false}>
        <meshLambertMaterial vertexColors transparent opacity={.7} depthWrite={false} side={DoubleSide} onBeforeCompile={rippleFade}/>
      </instancedMesh>
    </group>
  </group>
}
