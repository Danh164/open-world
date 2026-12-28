import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { RigidBody, TrimeshCollider } from '@react-three/rapier'
import { bounds, heightAt, pathWidth, pathX, randomSequence, smooth, waterDistance } from './terrain'

// Đường mòn và mặt đất dùng chung lưới hiển thị và va chạm.
function landscape() {
  const random = randomSequence(287)
  const positions: number[] = [], index: number[] = [], colors: number[] = []
  const grass = new Color('#9bb644'), moss = new Color('#567d3b')
  const light = new Color('#c6cb53'), stone = new Color('#888a70')
  const sand = new Color('#e3b074'), dust = new Color('#efc68e'), mud = new Color('#b78153')
  const shore = new Color('#e3ce86')
  const edge = new Color('#b6a450')
  const rows: number[] = []
  let stride = 0
  for (let z = bounds.north; z <= bounds.south; z += (z < -70 || z >= 70 ? 2 : 1)) {
    rows.push(z)
  }
  for (const z of rows) {
    const cx = pathX(z), w = pathWidth(z)
    const left = cx - w - random() * 0.32, right = cx + w + random() * 0.32
    const line: number[] = []
    for (let k = 56; k > 0; k--) line.push(left + (bounds.west - left) * (k / 56) ** 1.18)
    line.push(left, left + 0.38, left + 0.88, cx - 0.66, cx + 0.19, cx + 0.95, right - 0.74, right - 0.3, right)
    for (let k = 1; k <= 56; k++) line.push(right + (bounds.east - right) * (k / 56) ** 1.18)
    stride = line.length
    for (let k = 0; k < stride; k++) {
      const inside = k > 0 && k < stride - 1
      const x = line[k] + (inside ? (random() - 0.5) * (k >= 56 && k <= 64 ? 0.14 : 0.54) : 0)
      const pz = z + (inside && z > bounds.north && z < bounds.south ? (random() - 0.5) * 0.4 : 0)
      const h = heightAt(x, pz)
      positions.push(x, h, pz)
      const slope = Math.hypot(h - heightAt(x + 1, pz), h - heightAt(x, pz + 1))
      const c = grass.clone()
        .lerp(light, 0.28 + 0.25 * Math.cos(pz * 0.54 + x * 0.52))
        .lerp(moss, smooth(0.1, 1.25, slope) + Math.min(0.25, Math.abs(x) / 160))
        .lerp(stone, smooth(0.98, 1.75, slope))
      if (h < 1 && waterDistance(x, pz) < 1.6) c.lerp(shore, smooth(1.1, 0, h))
      if (k >= 56 && k <= 64 && z > -65) {
        const dist = Math.abs(k - 60)
        c.copy(sand).lerp(dust, random() * 0.72).lerp(mud, random() * 0.12 + 0.31 * smooth(1, 4, dist))
        if (dist === 4) c.lerp(edge, 0.57 + random() * 0.38)
        if (dist < 3) c.lerp(dust, 0.22)
      }
      c.multiplyScalar(0.91 + random() * 0.16)
      colors.push(c.r, c.g, c.b)
      const i = positions.length / 3 - 1
      if (z !== bounds.north && k > 0) {
        if (random() < 0.5) index.push(i - 1 - stride, i - 1, i, i - 1 - stride, i, i - stride)
        else index.push(i - 1 - stride, i - 1, i - stride, i - stride, i - 1, i)
      }
    }
  }
  const vertices = new Float32Array(positions), indices = new Uint32Array(index)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(new BufferAttribute(indices, 1))
  geometry.computeVertexNormals()
  return { geometry, vertices, indices }
}

export function Ground() {
  const { geometry, vertices, indices } = useMemo(landscape, [])
  return <>
    <mesh geometry={geometry} receiveShadow>
      <meshLambertMaterial vertexColors flatShading />
    </mesh>
    <RigidBody type="fixed" colliders={false}>
      <TrimeshCollider args={[vertices, indices]} />
    </RigidBody>
  </>
}
