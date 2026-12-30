import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Color, Fog, DoubleSide, Group, SRGBColorSpace, Vector3 as V } from 'three'
import { Batch, palm } from './Flora'
import { heightAt, peaks, randomSequence } from './terrain'
import { places, trailDistance } from './trails'

// Màu và hình khối riêng giúp nhận biết từng đỉnh trong bản đồ cách điệu.
const styles = [
  { marker:[-211.6,-66.6], rock:'#786358', leaf:'#36846a', accent:'#ddb04c' },
  { marker:[-155,206], rock:'#8c735a', leaf:'#ee702d', accent:'#f6a040' },
  { marker:[-243,80], rock:'#927869', leaf:'#de7296', accent:'#ffbfbb' },
  { marker:[17.7,232], rock:'#878372', leaf:'#528f36', accent:'#acc72f' },
  { marker:[222,151], rock:'#736453', leaf:'#687d36', accent:'#e3b144' },
  { marker:[192.3,-161.4], rock:'#966745', leaf:'#438958', accent:'#ffc72d' },
]
const stone = new Color('#5c5042'), bark = new Color('#66402a')
const markers = styles.map((style,i)=>{
  const p=peaks[i+1], a=places[i+1].approach
  const [x,z]=style.marker
  return { ...style, p,x,z,y:heightAt(x,z), angle:Math.atan2(a.x-x,a.z-z) }
})

function landscape(m:typeof markers[number],index:number) {
  const g=new Batch()
  const rand=randomSequence(85+index*239)
  const obstacles:{x:number;z:number;r:number;h:number}[]=[]
  const {p,angle}=m
  const rock=new Color(m.rock)
  const local=(x:number,z:number)=>{
    const X=m.x+x*Math.cos(angle)+z*Math.sin(angle), Z=m.z+z*Math.cos(angle)-x*Math.sin(angle)
    return new V(X,heightAt(X,Z),Z)
  }
  const origin=local(0,0)
  function lift(a:V,y:number) { return a.clone().add(new V(0,y,0)) }
  function stoneAt(a:V,r:number,h:number,y=0) {
    g.clump(lift(a,y),new V(r,h,r*.87),rock.clone().multiplyScalar(.66+rand()*.64),rand,true)
  }
  // Biển gỗ đặt trên bệ đá.
  stoneAt(origin,1.95,1.15,-.09)
  for (const dx of [-1.12,1.12]) {
    const q=local(dx,0)
    q.y=m.y
    g.stem(lift(q,.14),lift(q,2.47),.124,.107,bark,7)
    g.stem(lift(q,2.45),lift(q,2.59),.125,.045,new Color('#e7a446'),8)
  }
  obstacles.push({x:m.x,z:m.z,r:1.48,h:2.52})
  if (p.id==='dai') {
    for (let i=0;i<9;i++) {
      const q=local(2.5+Math.sin(i*.65)*1.8,-3-i*2.5)
      if (trailDistance(q.x,q.z)<4) continue
      const h=2.1+Math.sin(i*.91)*1.15
      stoneAt(q,2.5,h)
      stoneAt(q,1.72,h*.61,h*.6)
      obstacles.push({x:q.x,z:q.z,r:2.1,h:h*1.2})
    }
  } else if(p.id==='ket') {
    const foot=local(2.7,-3)
    stoneAt(foot,3.4,4.3,-.5)
    stoneAt(foot,3.1,1.7,3.1)
    stoneAt(foot,2.36,1.42,4.6)
    const ledge=lift(foot,4.4)
    g.stem(ledge,ledge.clone().add(new V(-2.8,-.8,3.6)),1.51,.15,rock,6)
    obstacles.push({x:foot.x,z:foot.z,r:2.95,h:5.8})
  } else if(p.id==='nguho') {
    for(let i=0;i<5;i++) {
      const q=local(2.4+i*1.77,-1-Math.sin(i)*1.3)
      stoneAt(q,1.15,.65)
      g.stem(lift(q,.52),lift(q,.56),.66,.66,new Color('#48c6b6'),9)
      obstacles.push({x:q.x,z:q.z,r:.96,h:.61})
    }
  }
  for (let j=0;j<65;j++) {
    const a=j*2.4, d=rand()**1.5*16+2
    const q=local(Math.cos(a)*d,Math.sin(a)*d)
    if(trailDistance(q.x,q.z)<4 || Math.hypot(q.x-p.x,q.z-p.z)<4.5) continue
    if (j%5===0 && d>4) {
      const h=3.6+rand()*2.1
      if (p.id==='nuoc') palm(g,q,h,rand,true)
      else {
        const fork=lift(q,h*.46)
        g.stem(lift(q,-.55),fork,.27,.135,bark)
        for(let i=0;i<7;i++) {
          const dx=Math.cos(i*2.4)*1.45,dz=Math.sin(i*2.4)*1.45
          const tip=lift(fork,h*.18+i*.17).add(new V(dx,0,dz))
          g.stem(fork,tip,.114,.06,bark,5)
          g.clump(tip,new V(1.8,1.3,1.72),new Color(i===6?m.accent:m.leaf).multiplyScalar(.62+i*.1),rand,true)
          for(let k=0;k<4;k++) {
            const twig=tip.clone().add(new V(rand()*3-1.5,rand()*.65,rand()*3-1.5))
            g.clump(twig,new V(.68,.76,.71),new Color(rand()<.16?m.accent:m.leaf),rand)
          }
        }
      }
      obstacles.push({x:q.x,z:q.z,r:.25,h})
    } else {
      const scale=.27+rand()*.66
      g.clump(q,new V(scale*1.26,scale,scale),
        j%4===1?stone:new Color(j%4===2?m.leaf:'#668438'),rand)
    }
  }
  return { geometry:g.geometry(),obstacles }
}
const builds=markers.map(landscape)
export const summitObstacles = builds.flatMap(b=>b.obstacles)

function plaque(p:typeof peaks[number]) {
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=320
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#4c2c1a'
  ctx.fillRect(0,0,768,320)
  ctx.fillStyle='#214236'
  ctx.fillRect(9,9,750,302)
  ctx.strokeStyle='#f9c878'
  ctx.lineWidth=4
  ctx.strokeRect(22,22,724,276)
  ctx.fillStyle='#ffd275'
  ctx.beginPath()
  ctx.moveTo(324,89)
  for (const [x,y] of [[373,41],[398,73],[418,56],[446,89],[414,72],[396,83],[373,59]]) ctx.lineTo(x,y)
  ctx.fill()
  ctx.textAlign='center'
  ctx.font='bold 61px Georgia,serif'
  ctx.fillStyle='#ffedbd'
  ctx.fillText(p.name,384,176,673)
  ctx.font='bold 38px sans-serif'
  ctx.fillStyle='#f4bf70'
  ctx.fillText(p.alias,384,249,650)
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

function Summit({ index }: { index:number }) {
  const { x,y,z,p,angle }=markers[index]
  const map=useMemo(()=>plaque(p),[p])
  useEffect(()=>()=>map.dispose(),[map])
  const ref=useRef<Group>(null!)
  useFrame(({camera,scene})=>{
    ref.current.visible=(camera.position.x-x)**2+(camera.position.z-z)**2<(scene.fog instanceof Fog ? scene.fog.far+8 : 205)**2
  })
  return <group ref={ref}>
    <mesh geometry={builds[index].geometry} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <mesh position={[x,y+1.8,z]} rotation-y={angle} castShadow>
      <boxGeometry args={[3.24,1.35,.21]}/>
      <meshBasicMaterial map={map}/>
    </mesh>
  </group>
}

export function Summits() {
  return <>{markers.map((m,index)=><Summit key={m.p.id} index={index} />)}</>
}
