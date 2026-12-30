import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box3, Fog, Sphere, Vector3, BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, MeshLambertMaterial } from 'three'
import { RigidBody, TrimeshCollider } from '@react-three/rapier'
import { bounds, heightAt, inField, onDeck, pathWidth, pathX, quarryDistance, randomSequence, smooth } from './terrain'
import { farIndices } from './terrainLod'
import { useGame } from './game'
import { trailDistance } from './trails'
import { weather } from './weather'

// Mặt đường ẩm hắt lại màu trời rõ hơn khi nhìn là là sát đất.
// Tính góc nhìn tại đỉnh để không phải vẽ lại cảnh phản chiếu.
function trailMaterial() {
  const material = new MeshLambertMaterial({ vertexColors:true,flatShading:true })
  const sky = { value:new Color() }
  const wet = { value:0 }
  material.onBeforeCompile = shader => {
    shader.uniforms.reflectedSky = sky
    shader.uniforms.wetness = wet
    shader.vertexShader = `attribute float pool;
      varying float vSheen;
      uniform float wetness;
    ` + shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      float angle = abs(dot(normalize(-mvPosition.xyz), normalize(transformedNormal)));
      vSheen = wetness * pool * (.06 + .62 * (1. - angle) * (1. - angle));
    `)
    shader.fragmentShader = `uniform vec3 reflectedSky;
      varying float vSheen;
    ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
      outgoingLight = mix(outgoingLight, reflectedSky, vSheen);
      #include <opaque_fragment>
    `)
  }
  return { material, sky, wet }
}

// Lưới dày hơn ở đường mòn cũ. Các ô hiển thị và bộ va chạm dùng chung đỉnh.
function landscape() {
  const random = randomSequence(287)
  const positions: number[] = [], colors: number[] = [], pools: number[] = []
  const grass = new Color('#9bb644'), moss = new Color('#567d3b')
  const light = new Color('#c6cb53'), stone = new Color('#888a70')
  const sand = new Color('#e3b074'), dust = new Color('#efc68e'), mud = new Color('#b78153')
  const shore = new Color('#e3ce86'), cliff = new Color('#9b8c7c')
  const edge = new Color('#b6a450'), wild = new Color('#739648'), gold = new Color('#cabe57')
  const rows: number[] = []
  for (let z = bounds.north; z <= bounds.south; z += (z < -70 || z >= 70 ? 2 : 1)) rows.push(z)
  const c = new Color(), tint = new Color()
  let stride = 0
  for (const z of rows) {
    const cx = pathX(z), w = pathWidth(z)
    const left = cx - w - random() * 0.32, right = cx + w + random() * 0.32
    const line: number[] = []
    for (let k = bounds.west; k < -60; k += 2) line.push(k)
    for (let k = 32; k > 0; k--) line.push(left + (-60 - left) * (k / 32) ** 1.18)
    const first = line.length
    line.push(left, left + 0.38, left + 0.88, cx - 0.66, cx + 0.19, cx + 0.95, right - 0.74, right - 0.3, right)
    for (let k = 1; k <= 32; k++) line.push(right + (60 - right) * (k / 32) ** 1.18)
    for (let k = 62; k <= bounds.east; k += 2) line.push(k)
    stride = line.length
    for (let k = 0; k < stride; k++) {
      const inside = k > 0 && k < stride - 1
      const center = k >= first && k <= first + 8 && z >= -57 && z <= 104
      const x = line[k] + (inside ? (random() - 0.5) * (center ? 0.11 : 0.32) : 0)
      const pz = z + (inside && z > bounds.north && z < bounds.south ? (random() - 0.5) * 0.4 : 0)
      const h = heightAt(x, pz)
      positions.push(x, h, pz)
      const slope = Math.hypot(h - heightAt(x + 1, pz), h - heightAt(x, pz + 1))
      const region = Math.sin(x*0.041 + pz*0.019) + 0.75*Math.cos(pz*0.053)
      c.copy(grass)
        .lerp(light, 0.28 + 0.25 * Math.cos(pz * 0.54 + x * 0.52))
        .lerp(region > 0 ? gold : wild, Math.abs(region)*0.23)
        .lerp(moss, Math.min(1,smooth(0.1, 1.25, slope) + Math.min(0.25, Math.abs(x) / 160)))
        .lerp(stone, smooth(0.72, 1.4, slope))
      if (h < 1) c.lerp(shore, smooth(1.1, 0, h))
      if (pz > 75 && x < -8 && quarryDistance(x,pz)<1.42) c.lerp(cliff,smooth(0.24,0.92,slope))
      let dirt = 0
      if (center) {
        const dist = Math.abs(k - first - 4)
        dirt = smooth(4, 2, dist)
        c.copy(sand).lerp(dust, random() * 0.72).lerp(mud, random() * 0.12 + 0.31 * smooth(1, 4, dist))
        if (dist === 4) c.lerp(edge, 0.57 + random() * 0.38)
        if (dist < 3) c.lerp(dust, 0.22)
      } else if (!onDeck(x,pz) && h > 0) {
        const d = trailDistance(x,pz)
        if (d<3.7) {
          tint.copy(sand).lerp(dust, random()*0.68).lerp(mud,0.18*smooth(0,3,d))
          dirt = smooth(inField(x,pz) ? 3.15 : 3.6,1.42,d)
          c.lerp(tint,dirt)
        }
      }
      // Chỉ cho nước đọng từng mảng trên những đoạn đường ít dốc.
      if (x>46 && x<130 && pz>26 && pz<80) {
        const lane=smooth(5.7,2.8,Math.abs(pz-58))
        const square=smooth(12,9,Math.abs(x-88))*smooth(33,38,pz)*smooth(58,53,pz)
        dirt=Math.max(dirt,lane,square)
        c.lerp(tint.copy(sand).lerp(mud,.28+.15*Math.cos(pz+x)),Math.max(lane,square))
      }
      const patch = dirt ? smooth(-.15,.85,Math.sin(1.3*x+.62*pz)+.75*Math.cos(1.78*pz-.8*x)) : 0
      pools.push(Math.round(255*dirt*patch*smooth(.36,.08,slope)))
      c.multiplyScalar(0.91 + random() * 0.16)
      colors.push(c.r, c.g, c.b)
    }
  }
  const vertices = new Float32Array(positions)
  const indices = new Uint32Array(6*(rows.length-1)*(stride-1))
  const grid = new BufferGeometry()
  grid.setAttribute('position',new BufferAttribute(vertices,3))
  grid.setAttribute('color',new Float32BufferAttribute(colors,3))
  grid.setAttribute('pool',new BufferAttribute(new Uint8Array(pools),1,true))
  const chunks: {geometry:BufferGeometry; full:number; far:number}[] = []
  let cursor = 0
  for (let row=1; row<rows.length; row+=40) {
    for (let col=1; col<stride; col+=40) {
      const first = cursor
      for (let j=row; j<Math.min(rows.length,row+40); j++) {
        for (let i=col; i<Math.min(stride,col+40); i++) {
          const k = j * stride + i
          indices.set(random()<0.5
            ? [k-1-stride,k-1,k, k-1-stride,k,k-stride]
            : [k-1-stride,k-1,k-stride, k-stride,k-1,k],cursor)
          cursor+=6
        }
      }
      const g = new BufferGeometry()
      const full=cursor-first
      const far=farIndices(row-1,col-1,Math.min(rows.length-row,40),Math.min(stride-col,40),stride)
      const both=new Uint32Array(full+far.length)
      both.set(indices.subarray(first,cursor))
      both.set(far,full)
      g.setIndex(new BufferAttribute(both,1))
      g.setDrawRange(0,full)
      chunks.push({geometry:g,full,far:far.length})
    }
  }
  grid.setIndex(new BufferAttribute(indices,1))
  grid.computeVertexNormals()
  for (const {geometry:chunk} of chunks) {
    for (const key of ['position','color','normal','pool']) chunk.setAttribute(key,grid.getAttribute(key))
    // Tính giới hạn riêng từ các đỉnh thực sự thuộc ô.
    const box = new Box3()
    const p = new Vector3()
    for (const k of chunk.index!.array) box.expandByPoint(p.fromArray(vertices,k*3))
    chunk.boundingBox=box
    chunk.boundingSphere = box.getBoundingSphere(new Sphere())
  }
  return { chunks, vertices, indices, ...trailMaterial() }
}

export function Ground() {
  const { chunks, vertices, indices, material, sky, wet } = useMemo(landscape, [])
  const group = useRef<Group>(null!)
  const quality=useGame(s=>s.quality)
  const threshold=quality==='high'?122:quality==='medium'?69:49
  useFrame(({ camera,scene }) => {
    const damp = weather.wet
    material.color.setRGB(1-.36*damp,1-.31*damp,1-.23*damp)
    wet.value = damp
    if (scene.fog instanceof Fog) sky.value.copy(scene.fog.color)
    const far=scene.fog instanceof Fog ? scene.fog.far : 211
    group.current.children.forEach((mesh,i)=>{
      const chunk=chunks[i], g=chunk.geometry
      const distance=g.boundingBox!.distanceToPoint(camera.position)
      mesh.visible=distance<far+4
      if (!mesh.visible) return
      const coarse=distance>threshold+(g.drawRange.start===0?5:0)
      g.setDrawRange(coarse?chunk.full:0, coarse?chunk.far:chunk.full)
    })
  })
  return <>
    <group ref={group}>
      {chunks.map(({geometry:g}) => <mesh key={g.uuid} geometry={g} material={material} receiveShadow />)}
    </group>
    <RigidBody type="fixed" colliders={false}>
      <TrimeshCollider args={[vertices, indices]} />
    </RigidBody>
  </>
}
