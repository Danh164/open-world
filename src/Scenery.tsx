import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { TrimeshCollider } from '@react-three/rapier'
import { Color, DynamicDrawUsage, Fog, Frustum, InstancedBufferAttribute, Matrix4, Sphere, InstancedMesh, Object3D, Vector3 } from 'three'
import { Waypost } from './Structures'
import { KhmerTemple, Maitreya, VanLinh } from './Temples'
import { Paddies } from './Paddies'
import { Quarry } from './Quarry'
import { Summits } from './Summits'
import { Wetland } from './Wetland'
import { floodLevel } from './calendar'
import { useGame } from './game'
import { clearingAt, trailDistance } from './trails'
import { heightAt, khmer, lake, pathWidth, pathX, post, randomSequence, statue, tower } from './terrain'

// Một lưới va chạm tĩnh cho tất cả thân cây phụ ở ngoài đường mòn.
function makeForest() {
  const random = randomSequence(6601)
  const trees = []
  const vertices: number[] = [], indices: number[] = []
  for (let i = 0; i < 14100; i++) {
    const inner = i < 3400
    const x = inner ? -122 + random() * 244 : -317 + random()*634
    const z = inner ? -148 + random() * 245 : -337 + random()*625
    if (!inner && Math.abs(x)<118 && z>-145 && z<89) continue
    const h = heightAt(x,z)
    if ((inner && Math.abs(x - pathX(z)) < 8) || h < 0.6 || (Math.abs(x) < 28 && z > 0 && z < 60)
      || Math.hypot(x - tower.x - 3, z - tower.z) < 11) continue
    const scale = 0.82 + random() * 1.55
    const yaw = random() * 6
    const depth = 0.84 + random() * 0.48, tilt = (random() - 0.5) * 0.55, tone = Math.floor(random() * 7)
    if (clearingAt(x,z) || trailDistance(x,z)<4.7) continue
    trees.push({ x, z, h, scale, yaw, depth, tilt, tone })
    const start = vertices.length / 3
    for (let j = 0; j < 4; j++) {
      const angle = yaw + j * Math.PI * 0.5
      const u = x + Math.sin(angle) * scale * 0.15
      const v = z + Math.cos(angle) * scale * 0.15
      vertices.push(u, h - 1, v, u, h + scale * 1.7, v)
      const k = start + j * 2, m = start + ((j + 1) % 4) * 2
      indices.push(k, m, k + 1, m, m + 1, k + 1)
    }
  }
  return { trees, vertices: new Float32Array(vertices), indices: new Uint32Array(indices) }
}

const forest = makeForest()
export function ForestObstacles() {
  return <TrimeshCollider args={[forest.vertices, forest.indices]} />
}

// Hai bộ đệm dùng lại cho mọi cụm cây. Trình điều khiển chỉ nhận các thân và
// tán lọt vào vùng nhìn có đệm, các thân chìm trong sương được bỏ trước tán.
function treePool() {
  const colors = ['#599444', '#35744b', '#437936', '#306451', '#7b9b31', '#568939', '#97a938']
  const west = ['#23644c','#49733b','#277356','#3e6452','#598342','#318563','#7c9a3a']
  const east = ['#5e833b','#618338','#477540','#97ab3c','#6d913b','#3f7f44','#a8ae35']
  const m=new Object3D(), n=forest.trees.length
  const crowns=new Float32Array(16*n), trunks=new Float32Array(16*n), tones=new Float32Array(3*n)
  const color=new Color()
  const bins=new Map<number,{sphere:Sphere; ids:number[]}>()
  for (const [i,{x,z,h,scale,yaw,depth,tilt,tone}] of forest.trees.entries()) {
    const a=Math.floor(x/32),b=Math.floor(z/32),key=a*100+b
    let bin=bins.get(key)
    if (!bin) {
      bin={sphere:new Sphere(new Vector3(16+32*a,16,16+32*b),36),ids:[]}
      bins.set(key,bin)
    }
    bin.ids.push(i)
    m.position.set(x,h+scale*.43,z)
    m.scale.set(.15*scale,2.6*scale,.15*scale)
    m.rotation.set(0,yaw,0)
    m.updateMatrix()
    m.matrix.toArray(trunks,i*16)
    m.position.y+=scale*1.12
    m.scale.set(scale*1.23,scale*depth,scale)
    m.rotation.z=tilt
    m.updateMatrix()
    m.matrix.toArray(crowns,i*16)
    color.set((x < -125 ? west : x > 130 ? east : colors)[tone]).toArray(tones,i*3)
  }
  return {crowns,trunks,tones,bins:[...bins.values()]}
}

function Grove() {
  const canopy=useRef<InstancedMesh>(null!), stems=useRef<InstancedMesh>(null!)
  const {crowns,trunks,tones,bins}=useMemo(treePool,[])
  const cache=useMemo(()=>({
    center:new Vector3(Infinity,0,0), facing:new Vector3(), forward:new Vector3(), far:0, width:0,
    frustum:new Frustum(), projection:new Matrix4(), tree:new Sphere(new Vector3(),1),
  }),[])
  useLayoutEffect(()=>{
    canopy.current.instanceColor=new InstancedBufferAttribute(new Float32Array(tones.length),3)
    for (const a of [canopy.current.instanceColor,canopy.current.instanceMatrix,stems.current.instanceMatrix])
      a.setUsage(DynamicDrawUsage)
  },[tones])
  useFrame(({camera,scene})=>{
    const far=scene.fog instanceof Fog ? scene.fog.far : 204
    const eye=camera.position, width=camera.projectionMatrix.elements[0]
    camera.getWorldDirection(cache.forward)
    if (cache.center.distanceToSquared(eye)<5 && cache.facing.dot(cache.forward)>.999 &&
        Math.abs(cache.far-far)<2 && cache.width===width) return
    cache.center.copy(eye)
    cache.facing.copy(cache.forward)
    cache.far=far
    cache.width=width
    const {frustum,tree,projection}=cache
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    const leaves=canopy.current.instanceMatrix, bark=stems.current.instanceMatrix, tint=canopy.current.instanceColor!
    let count=0,wood=0
    for (const {sphere,ids} of bins) {
      if (eye.distanceToSquared(sphere.center)>(far+sphere.radius)**2 || !frustum.intersectsSphere(sphere)) continue
      for (const id of ids) {
        const offset=id*16
        tree.center.fromArray(crowns,offset+12)
        const d=eye.distanceToSquared(tree.center)
        if (d>(far+5)**2) continue
        tree.radius=6.5+.05*Math.sqrt(d)
        if (!frustum.intersectsSphere(tree)) continue
        const stem=d<(far*.86)**2
        for (let k=0;k<16;k++) {
          leaves.array[16*count+k]=crowns[offset+k]
          if (stem) bark.array[16*wood+k]=trunks[offset+k]
        }
        for (let k=0;k<3;k++) tint.array[3*count+k]=tones[3*id+k]
        count++
        if (stem) wood++
      }
    }
    canopy.current.count=count
    stems.current.count=wood
    for (const attr of [leaves,tint,bark]) {
      const n=attr===bark?wood:count
      if (!n) continue
      attr.clearUpdateRanges()
      attr.addUpdateRange(0,n*attr.itemSize)
      attr.needsUpdate=true
    }
  })
  return <>
    <instancedMesh args={[undefined,undefined,forest.trees.length]} ref={canopy} frustumCulled={false}>
      <icosahedronGeometry args={[1,0]}/>
      <meshLambertMaterial flatShading/>
    </instancedMesh>
    <instancedMesh args={[undefined,undefined,forest.trees.length]} ref={stems} frustumCulled={false}>
      <cylinderGeometry args={[.76,1,1,4,1,true]}/>
      <meshLambertMaterial color="#57432a"/>
    </instancedMesh>
  </>
}

function Lake() {
  const flood = useGame(s => s.season === 'flood')
  const ripples = useRef<InstancedMesh>(null!)
  useLayoutEffect(() => {
    const random = randomSequence(627)
    const o = new Object3D()
    o.rotation.x = -Math.PI / 2
    for (let i = 0; i < 370; i++) {
      const x = (random() - 0.5) * lake.rx * 2, z = (random() - 0.5) * lake.rz * 2
      o.position.set(x, 0.026, z)
      o.scale.set(0.12 + 2.8 * random(), 0.07 + 0.19 * random(), 1)
      o.updateMatrix()
      ripples.current.setMatrixAt(i, o.matrix)
    }
    ripples.current.instanceMatrix.needsUpdate = true
  }, [])
  useFrame(({ clock }) => { ripples.current.position.x = Math.sin(clock.elapsedTime * 0.5) * 0.38 })
  return <group position={[lake.x, flood ? floodLevel : 0, lake.z]}>
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[58, 70]} />
      <meshLambertMaterial color={flood ? '#2a98a8' : '#38b8b3'} />
    </mesh>
    <instancedMesh args={[undefined, undefined, 370]} ref={ripples} receiveShadow>
      <circleGeometry args={[1, 5]} />
      <meshLambertMaterial color="#b8f8e6" transparent opacity={0.64} depthWrite={false} />
    </instancedMesh>
  </group>
}

export const railing = Array.from({ length: 10 }, (_, i) => {
  const z = 36.5 - i * 2.16
  const x = pathX(z) - pathWidth(z) - 0.83
  return new Vector3(x, heightAt(x, z), z)
})

function Fence() {
  const beams = useRef<InstancedMesh>(null!)
  const pieces = useMemo(() => {
    const list: { a: Vector3; b: Vector3; r: number; c: string }[] = []
    const lift = (v: Vector3, h: number) => new Vector3(v.x, v.y + h, v.z)
    railing.forEach((v, i) => {
      list.push({ a: lift(v, -0.29), b: lift(v, 0.98 + 0.043 * Math.sin(i * 1.4)), r: 0.094, c: '#90522e' })
      for (const h of [0.34, 0.77]) {
        if (i) list.push({ a: lift(railing[i-1], h), b: lift(v, h), r: 0.055, c: '#b47c3b' })
        for (const u of [-0.065, 0.065]) list.push({ a: lift(v, h + u - 0.022), b: lift(v, h + u + 0.022), r: 0.108, c: '#dfb873' })
      }
    })
    return list
  }, [])
  useLayoutEffect(() => {
    const up = new Vector3(0,1,0), o = new Object3D()
    pieces.forEach(({ a,b,r,c }, i) => {
      o.position.addVectors(a,b).multiplyScalar(0.5)
      const dir = b.clone().sub(a)
      o.scale.set(r, dir.length(), r)
      o.quaternion.setFromUnitVectors(up, dir.normalize())
      o.updateMatrix()
      beams.current.setMatrixAt(i, o.matrix)
      beams.current.setColorAt(i, new Color(c))
    })
    beams.current.instanceMatrix.needsUpdate = true
    if (beams.current.instanceColor) beams.current.instanceColor.needsUpdate = true
  }, [pieces])
  return <instancedMesh ref={beams} args={[undefined, undefined, pieces.length]} receiveShadow castShadow>
    <cylinderGeometry args={[0.96,1,1,7]} />
    <meshLambertMaterial flatShading />
  </instancedMesh>
}

export function Scenery() {
  return <>
    <Grove/>
    <Paddies />
    <Wetland />
    <Quarry />
    <Summits />
    <Lake />
    <Fence />
    <group position={[13.9, 15.64, -30]}>
      {[-0.94, 0.94].map(x => <mesh key={x} position={[x, 0, 0]} castShadow>
        <boxGeometry args={[0.18, 1.1, 0.28]} />
        <meshLambertMaterial color="#713e25" />
      </mesh>)}
      {[-0.145, 0.145].map(z => <mesh key={z} position={[0, 0.55, z]} receiveShadow castShadow>
        <boxGeometry args={[2.42, 0.11, 0.27]} />
        <meshLambertMaterial color="#ae6c37" />
      </mesh>)}
    </group>
    <group position={[post.x, heightAt(post.x, post.z), post.z]} rotation-y={-0.36}>
      <Waypost />
    </group>
    <group position={[tower.x, tower.y, tower.z]}>
      <VanLinh />
    </group>
    <group position={[statue.x,statue.y,statue.z]} rotation-y={0.22}>
      <Maitreya />
    </group>
    <group position={[khmer.x,khmer.y,khmer.z]}>
      <KhmerTemple />
    </group>
  </>
}
