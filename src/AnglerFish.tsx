import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferAttribute, DoubleSide, type Mesh } from 'three'
import { Part } from './Traveler'

type Point = [number,number,number]

// Vẽ theo mm, lấy môi trên làm gốc để miệng luôn bám vào lưỡi câu.
// Mỗi lát cắt gồm khoảng cách từ môi, lưng, bụng và bề ngang một bên.
const ribs=[
  [0,3,-4,6],[15,13,-19,17],[42,37,-40,33],[74,59,-56,45],
  [113,82,-72,54],[152,98,-82,60],[190,106,-86,62],[228,104,-85,60],
  [265,96,-79,55],[301,86,-69,49],[335,72,-56,40],[367,55,-43,31],
  [397,41,-33,24],[426,33,-27,18],[450,32,-25,15],[469,37,-29,9],
]
const bands=['#fdedd2','#ffebbf','#ecdcb5','#eec982','#dcaf60','#b29b57','#73825d','#476b5d','#264f47','#193e3d']

function fishShape() {
  const fish=new Part()
  // Tia vây xòe từ gốc tới mép. Xen dải màu sẫm giữa các nếp vây.
  function fin(a:Point,b:Point,edge:Point[],colors:string[]) {
    const root=(i:number):Point=>{
      const t=i/(edge.length-1)
      return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]
    }
    for(let i=1;i<edge.length;i++) {
      fish.quad(colors[(i-1)%colors.length],root(i-1),edge[i-1],edge[i],root(i))
    }
  }
  const copper=['#9f4f27','#e27c32','#ffb551','#c65d25','#ff9642','#f2ac56']
  fin([-444,27,0],[-444,-23,0],[
    [-526,65,0],[-585,94,0],[-610,96,0],[-602,78,0],[-581,49,0],
    [-562,19,0],[-555,4,0],[-562,-15,0],[-584,-45,0],[-602,-71,0],
    [-609,-86,0],[-584,-83,0],[-528,-58,0],
  ],copper)
  fin([-147,87,0],[-377,38,0],[
    [-213,157,0],[-224,144,0],[-242,150,0],[-253,138,0],[-273,143,0],[-285,130,0],
    [-302,132,0],[-315,120,0],[-331,124,0],[-354,113,0],[-391,88,0],[-408,72,0],[-379,65,0],
  ],['#36574a','#69865e','#8a995b','#47644f'])
  fin([-299,-55,0],[-386,-28,0],[
    [-350,-105,0],[-369,-99,0],[-382,-87,0],[-403,-65,0],[-413,-57,0],[-392,-55,0],
  ],copper)
  for(const side of [-1,1]) {
    const surface=(i:number,j:number,lift=0):Point=>{
      const [x,top,bottom,width]=ribs[i]
      const a=(j/bands.length-.5)*Math.PI
      return [-x,(top+bottom+(top-bottom)*Math.sin(a))*.5,side*(width*Math.cos(a)+lift)]
    }
    for(let i=1;i<ribs.length;i++) {
      for(let j=0;j<bands.length;j++) {
        const color=i<=4 && j>4 ? bands[j-1] : bands[j]
        fish.quad(color,surface(i-1,j),surface(i,j),surface(i,j+1),surface(i-1,j+1))
      }
      if(i<5) continue
      // Đường bên và vảy bắt sáng nằm sát mặt cắt thân cá.
      fish.quad('#875e32',surface(i-1,5,1),surface(i,5,1),surface(i,5.16,1),surface(i-1,5.16,1))
      for(let j=3;j<=7;j++) {
        const [x,y,z]=surface(i,j+.45,1.1)
        const w=1+Math.min(9,ribs[i][3]*.17)
        const h=w*.58
        const tint=j>5?'#b0b074':(i+j)%3?'#ffe4a3':'#fff8cf'
        fish.quad(tint,[x+w,y+h,z],[x,y,z+side],[x-w,y+h,z],[x,y-h,z+side])
      }
    }
    if (side===1) {
      for(const end of [0,ribs.length-1]) {
        for(let j=0;j<bands.length;j++) {
          const a=surface(end,j),b=surface(end,j+1)
          fish.quad(end===0?'#815438':bands[j],a,b,[b[0],b[1],-b[2]],[a[0],a[1],-a[2]])
        }
      }
    }
    // Nắp mang, hàm và mắt có các vòng màu nổi ở cả hai bên.
    const cheek:Point[]=[[-91,47,42*side],[-112,27,54*side],[-119,-5,55*side],
      [-109,-31,49*side],[-86,-55,30*side]]
    for(let i=1;i<cheek.length;i++) fish.rod('#6c5435',cheek[i-1],cheek[i],3.4,5)
    fish.rod('#6e4a35',[0,-1,6*side],[-28,-13,26*side],2.2,5)
    fish.oval('#9b713a',[-58,20,36*side],[22,21,8],10)
    fish.oval('#ffe197',[-58,20,40*side],[17,17,7],10)
    fish.oval('#132f2e',[-56,20,44*side],[12,13,6],10)
    fish.oval('#fffeec',[-51,25,49*side],[4,4,2],6)
    fin([-193,-67,25*side],[-242,-68,23*side],[
      [-263,-111,48*side],[-280,-112,46*side],[-281,-103,43*side],[-275,-92,42*side],[-265,-87,36*side],
    ],copper)
    fin([-124,-8,52*side],[-140,-36,51*side],[
      [-188,-19,91*side],[-231,-39,104*side],[-234,-47,102*side],
      [-218,-58,95*side],[-197,-62,86*side],[-168,-58,72*side],
    ],copper)
  }
  const body=fish.geometry()
  const pos=body.getAttribute('position')
  // Hai thành phần lệch pha tạo sóng chạy dọc thân. Khớp miệng cố định,
  // biên độ lớn dần về đuôi. GPU chỉ trộn hai tư thế trên cùng một lưới.
  body.morphTargetsRelative=true
  body.morphAttributes.position=[0,Math.PI/2].map(phase=>{
    const delta=new Float32Array(pos.count*3)
    for(let i=0;i<pos.count;i++) {
      const u=-pos.getX(i)/610
      const wave=phase-u*3.7
      const z=pos.getZ(i)
      const fin=Math.max(0,Math.abs(z)-63)
      delta[3*i]=z*u*u*Math.cos(wave)*.24
      delta[3*i+1]=fin*.38*Math.sin(phase)+u*u*8*Math.sin(wave+.6)
      delta[3*i+2]=u*u*92*Math.sin(wave)+Math.sign(z)*fin*.3*Math.cos(phase)
    }
    return new BufferAttribute(delta,3)
  })
  return body
}

export function AnglerFish({size=1}:{size?:number}) {
  const body=useMemo(fishShape,[])
  const fish=useRef<Mesh>(null!)
  useEffect(()=>()=>body.dispose(),[body])
  useFrame(({clock})=>{
    const t=clock.elapsedTime
    const beat=t*21+Math.sin(t*3)*1.5
    const strength=.64+.32*Math.sin(5*t)
    const pose=fish.current.morphTargetInfluences!
    pose[0]=Math.sin(beat)*strength
    pose[1]=Math.cos(beat)*strength
  })
  return <group scale={size*.001}>
    <mesh ref={fish} args={[body]} castShadow>
      <meshStandardMaterial vertexColors side={DoubleSide} roughness={.38} metalness={.12}/>
    </mesh>
  </group>
}
