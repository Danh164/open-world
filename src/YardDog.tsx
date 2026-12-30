import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BoxGeometry, Group, InstancedMesh, MathUtils, Mesh, Object3D, Vector3 } from 'three'
import { Part } from './Traveler'
import { choreMotion } from './chores'
import { location, useGame } from './game'
import { villageY } from './village'
import { weather } from './weather'

const { damp, lerp, smoothstep }=MathUtils
const homeX=94, homeZ=89.45
const bowlX=-.64, bowlZ=1.85
const jade='#237d76', teal='#145558', wood='#804129', gold='#ffbe48', ivory='#fff3cf'
const fur='#f19839', amber='#c66a27', dark='#382328'

function shelter() {
  const h=new Part(), meal=new Part()
  h.box(wood,[0,.062,0],[1.74,.124,1.5])
  h.box('#e1a762',[0,.131,0],[1.72,.044,1.5])
  h.box('#653a2a',[0,.64,-.667],[1.66,.99,.105])
  h.oval('#e25135',[0,.18,.13],[.66,.1,.53],12)
  h.oval('#ffa848',[0,.222,.138],[.615,.066,.487],12)
  for (const s of [-1,1]) {
    for(let i=0;i<6;i++) {
      h.box(i%2?'#eca657':'#f3b566',[.80*s,.225+.16*i,0],[.105,.157,1.376])
      h.box(i%2?jade:'#318980',[.646*s,.225+.16*i,.678],[.392,.157,.108])
    }
    h.box(wood,[.804*s,.622,.698],[.105,1.019,.123])
    h.box(ivory,[.457*s,.588,.729],[.081,.884,.093])
    // Mái ngói hai dốc và viền gỗ trước cửa.
    for(let i=0;i<9;i++) {
      h.add(i%2?'#c44727':'#dc552f',new BoxGeometry(1.154,.113,.21).rotateZ(-s*.52),
        [.5*s,1.348,-.815+i*.204])
    }
    h.add(wood,new BoxGeometry(1.204,.128,.086).rotateZ(-s*.52),[.495*s,1.338,.933])
    h.add('#f7cb78',new BoxGeometry(1.198,.053,.033).rotateZ(-s*.52),[.495*s,1.346,.98])
    for (let i=0;i<5;i++) {
      const x=.086+i*.172, y=.591-.571*x
      h.box(jade,[x*s,1.027+y/2,.67],[.173,y,.112])
    }
    for (let i=0;i<3;i++) {
      const a=i*.54
      h.rod(ivory,[s*.448*Math.cos(a),.924+.14*Math.sin(a),.73],
        [s*.448*Math.cos(a+.54),.924+.14*Math.sin(a+.54),.73],.041)
    }
  }
  h.rod('#ed7640',[0,1.64,-.951],[0,1.64,.987],.072,8)
  h.rod(wood,[0,1.29,.745],[0,1.29,.816],.195,10)
  h.rod(gold,[0,1.29,.815],[0,1.29,.834],.171,10)
  h.oval(teal,[0,1.258,.84],[.079,.057,.013])
  for(const x of [-.089,-.031,.031,.089])
    h.oval(teal,[x,1.39-.55*Math.abs(x),.84],[.026,.034,.013])
  // Bát men xanh và cơm. Phần cơm tách riêng để bát trống khi cún chưa ăn.
  h.loft(jade,[[.01,.256,.256,bowlZ,bowlX],[.138,.211,.211,bowlZ,bowlX]],14)
  h.loft(ivory,[[.11,.225,.225,bowlZ,bowlX],[.147,.219,.219,bowlZ,bowlX]],14)
  h.rod('#3b362c',[bowlX,.147,bowlZ],[bowlX,.15,bowlZ],.183,14)
  meal.oval('#fff7ce',[bowlX,.141,bowlZ],[.176,.066,.176])
  for(let k=0;k<8;k++) meal.oval(k%2?'#c56d25':'#ea8e36',
    [bowlX+.114*Math.cos(k*2.4),.189,bowlZ+.117*Math.sin(k*2.4)],[.034,.026,.037],5)
  return {house:h.geometry(),food:meal.geometry()}
}

function puppy() {
  const body=new Part(), head=new Part(), tail=new Part(), leg=new Part(), ball=new Part()
  body.oval(fur,[0,0,0],[.183,.178,.347],12)
  body.oval(ivory,[0,-.054,.126],[.165,.145,.218],10)
  body.oval(fur,[0,.08,.215],[.167,.167,.163])
  // Khăn tam giác có đường viền và vòng cổ đính thẻ.
  body.loft(jade,[[-.129,.012,.011,.347],[.066,.171,.126,.243],[.127,.174,.143,.21]],10)
  body.loft('#e34b33',[[.117,.178,.147,.218],[.164,.173,.144,.219]],12)
  body.rod(gold,[0,.078,.369],[0,.078,.39],.047,9)
  body.rod(wood,[0,.082,.386],[0,.082,.393],.02,6)
  head.loft(fur,[[-.126,.106,.096,.135],[-.053,.211,.178,.126],
    [.085,.204,.175,.115],[.165,.15,.136,.099],[.188,.092,.093,.096]],12,.83)
  for(const s of [-1,1]) {
    // Tai vàng, vành sẫm, lòng tai hồng. Gò má trắng và điểm sáng trong mắt.
    head.loft(amber,[[.068,.095,.078,.066,s*.142],[.17,.076,.056,.057,s*.17],
      [.264,.018,.016,.027,s*.205]],7,.75)
    head.loft('#fb9e78',[[.123,.052,.013,.127,s*.16],[.224,.008,.006,.079,s*.197]],6)
    head.oval(ivory,[s*.107,-.043,.221],[.089,.077,.074])
    head.oval('#ffbf85',[s*.147,-.024,.268],[.032,.018,.017])
    head.oval(dark,[s*.093,.026,.287],[.032,.04,.022],10)
    head.oval('#fffdf2',[s*.085,.041,.306],[.011,.012,.007],6)
    head.oval('#ffe199',[s*.108,.092,.268],[.034,.015,.016])
  }
  head.oval(dark,[0,-.088,.298],[.068,.044,.057])
  head.oval('#f97876',[0,-.119,.342],[.039,.047,.023])
  head.oval(ivory,[0,-.051,.291],[.103,.069,.081],10)
  head.loft(dark,[[-.062,.015,.018,.365],[-.025,.056,.034,.357],[-.004,.042,.026,.354]],8)
  head.oval('#906354',[-.014,-.019,.387],[.016,.006,.003])
  tail.rod(fur,[0,0,0],[0,.107,-.132],.064)
  tail.oval(fur,[0,.189,-.134],[.075,.127,.082])
  tail.rod(ivory,[0,.251,-.143],[0,.294,-.028],.065)
  tail.oval(ivory,[0,.281,-.023],[.063,.057,.079])
  leg.loft(fur,[[-.256,.045,.043],[-.126,.062,.071],[-.061,.081,.089],[.032,.079,.087]],8)
  leg.loft(ivory,[[-.29,.062,.065],[-.21,.052,.054]],8)
  leg.loft(ivory,[[-.329,.059,.071,.024],[-.309,.072,.088,.024],[-.269,.056,.062,.022]],8)
  ball.oval('#ff7624',[0,0,0],[.108,.108,.108],12)
  ball.rod(ivory,[0,-.018,0],[0,.018,0],.109,12)
  return {body:body.geometry(),head:head.geometry(),tail:tail.geometry(),leg:leg.geometry(),ball:ball.geometry()}
}

function Dog() {
  const rig=useMemo(puppy,[])
  const root=useRef<Group>(null!), body=useRef<Group>(null!)
  const head=useRef<Mesh>(null!), tail=useRef<Mesh>(null!)
  const ball=useRef<Mesh>(null!), legs=useRef<InstancedMesh>(null!)
  const pose=useMemo(()=>new Object3D(),[])
  const state=useMemo(()=>({phase:0,dip:0,pace:0,point:new Vector3(),
    start:useGame.getState().chore?.action.type==='adopt'?.16:1.72}),[])
  useFrame(({camera},delta)=>{
    const game=useGame.getState()
    if (game.room || game.panel) return
    const dog=root.current
    dog.visible=Math.hypot(camera.position.x-homeX,camera.position.z-homeZ)<32
    if (!dog.visible) return
    const t=weather.elapsed, dt=Math.min(.08,delta)
    const act=game.chore?.action.type, p=choreMotion.progress
    const pet=act==='pet', meal=act==='treat', play=act==='play'
    const playerX=location.x-homeX, playerZ=location.z-homeZ
    const near=Math.hypot(playerX,playerZ-1.8)<4.2
    const {position,rotation}=dog
    let x=.34, z=1.84, look=0, pitch=0, rate=1
    if (act==='adopt') {
      z=.16+1.65*smoothstep(p,.04,.77)
      x=0
      rate=3
    } else if (meal) {
      x=-1.025
      z=1.49
      look=.82
      pitch=smoothstep(p,.31,.51)*(1.04+.145*Math.sin(t*21))*(1-smoothstep(p,.8,1))
      rate=3.9
    } else if (pet) {
      x=0
      z=1.74
      pitch=-.12+.125*Math.sin(6*Math.PI*p)
      rate=3.6
    } else if (play) {
      // Chạy vòng qua góc rào, sau đó quay về trước mặt người chơi.
      const out=smoothstep(p,.255,.618), back=smoothstep(p,.665,.971)
      x=.75+.49*out+1.01*out**5-1.91*back
      z=1.86+3.54*out-1.68*back
      pitch=1.23*smoothstep(p,.548,.615)*(1-smoothstep(p,.66,.72))
      look=p<.665?1.07:-2.78
      rate=5.4
    } else if (near) {
      // Chừa lối khi người chơi đi ngang, sau đó quay lại đón chủ.
      x=playerX>.45?-.12:.52
      z=playerZ>2.4?1.72:2.29
      look=Math.atan2(playerX-x,playerZ-z)
      pitch=-.175
    } else {
      x=-.267+.87*Math.sin(t*.69)
      z=2.55+.34*Math.sin(t*1.38)
      pitch=.76*Math.max(0,Math.cos(t*1.38))**8
      look=rotation.y
    }
    const dx=x-position.x, dz=z-position.z, d=Math.hypot(dx,dz)
    const travel=Math.min(rate*dt,d*(1-Math.exp(-dt*17)))
    if (d>.001) {
      position.x+=dx*travel/d
      position.z+=dz*travel/d
    }
    // Đi vòng ngoài miệng bát, chừa chỗ cho cả hai chân trước lúc quay đầu.
    const bx=position.x-bowlX, bz=position.z-bowlZ
    const radius=Math.hypot(bx,bz)
    if (radius<.455 && radius>.001) {
      position.x=bowlX+bx*.455/radius
      position.z=bowlZ+bz*.455/radius
    }
    position.y=.162*(1-smoothstep(position.z,.58,1))
    const facing=d>.17?Math.atan2(dx,dz):look
    const yaw=facing-rotation.y
    rotation.y+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*(1-Math.exp(-dt*15))
    const speed=dt?travel/dt:0
    state.pace=damp(state.pace,Math.min(speed*1.8,1),16,dt)
    state.phase+=Math.min(27,5+speed*9)*dt
    state.dip=damp(state.dip,pitch,18,dt)
    const {phase,pace,dip}=state
    const bob=.021*Math.abs(Math.sin(phase))*pace
    body.current.position.y=.371+bob+.007*Math.sin(t*3.8)
    body.current.rotation.x=.153*Math.max(0,dip)
    head.current.rotation.set(dip,.134*Math.sin(t*2.3),.124*Math.sin(t*3.3)*(1-pace),'YXZ')
    const excited=near ? .65+.014*(game.farm.dog?.bond ?? 0) : .39
    tail.current.rotation.y=Math.sin(t*(near?18:9))*excited
    tail.current.rotation.x=.124*Math.sin(t*6.7)-.15*dip
    for (let i=0;i<4;i++) {
      const front=i<2?1:-1, side=i%2?1:-1
      const stroke=Math.cos(phase)*front*side*pace
      const lift=Math.max(0,Math.sin(phase)*front*side)*pace
      pose.position.set(.105*side,.329+.071*lift,.217*front+.066*stroke)
      pose.rotation.x=-.36*stroke
      pose.updateMatrix()
      legs.current.setMatrixAt(i,pose.matrix)
    }
    legs.current.instanceMatrix.needsUpdate=true
    ball.current.visible=play && p>=.25
    if (ball.current.visible) {
      // Ném, nảy trên sân, lăn chậm dần rồi khớp vào hàm cún.
      const u=MathUtils.clamp((p-.25)/.227,0,1)
      const hop=MathUtils.clamp((p-.477)/.101,0,1)
      const k=.80*u+.14*hop+.06*smoothstep(p,.578,.61)
      const h=1.2-1.092*u+4.21*u*(1-u)+.95*hop*(1-hop)
      ball.current.position.set(lerp(.36,2.4,k),h,lerp(2.6,5.5,k))
      if (p>.609) {
        state.point.set(0,-.113,.393)
        head.current.localToWorld(state.point)
        root.current.parent!.worldToLocal(state.point)
        ball.current.position.lerp(state.point,smoothstep(p,.609,.66))
      }
      ball.current.rotation.x=22*k
    }
  })
  return <>
    <group ref={root} name="Cún vàng" position={[0,0,state.start]}>
      <group ref={body}>
        <mesh geometry={rig.body}><meshLambertMaterial vertexColors/></mesh>
        <mesh ref={head} geometry={rig.head} position={[0,.196,.216]}><meshLambertMaterial vertexColors/></mesh>
        <mesh ref={tail} geometry={rig.tail} position={[0,.052,-.263]}><meshLambertMaterial vertexColors/></mesh>
      </group>
      <instancedMesh ref={legs} args={[rig.leg,undefined,4]} frustumCulled={false}>
        <meshLambertMaterial vertexColors/>
      </instancedMesh>
      <mesh rotation-x={-Math.PI/2} position-y={.012} scale={[.233,.427,1]}>
        <circleGeometry args={[1,14]}/><meshBasicMaterial color="#6a351c" transparent opacity={.31} depthWrite={false}/>
      </mesh>
    </group>
    <mesh ref={ball} geometry={rig.ball} visible={false}><meshLambertMaterial vertexColors/></mesh>
  </>
}

export function YardDog() {
  const {house,food}=useMemo(shelter,[])
  const adopted=useGame(s=>!!s.farm.dog)
  const root=useRef<Group>(null!), bowl=useRef<Mesh>(null!)
  useFrame(({camera})=>{
    root.current.visible=Math.hypot(camera.position.x-homeX,camera.position.z-homeZ)<57
    const {chore,farm}=useGame.getState()
    bowl.current.visible=chore?.action.type==='treat'?choreMotion.progress>.31:!!farm.dog?.fed
  })
  return <group ref={root} position={[homeX,villageY,homeZ]} name="Nhà cún">
    <mesh geometry={house} receiveShadow><meshLambertMaterial vertexColors/></mesh>
    <mesh ref={bowl} geometry={food}><meshLambertMaterial vertexColors/></mesh>
    {adopted && <Dog/>}
  </group>
}
