import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BackSide, BufferGeometry, Color, DoubleSide, Float32BufferAttribute,
  Group, IcosahedronGeometry, Mesh,
} from 'three'
import { randomSequence, smooth } from './terrain'

const skyVertex = `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
const skyFragment = `
varying vec3 vDirection;
void main() {
  vec3 d = normalize(vDirection);
  float a = distance(d, normalize(vec3(-.216, .357, -1.)));
  vec3 sky = mix(vec3(1., .905, .70), vec3(.46,.814,.94), smoothstep(-.055,.24,d.y));
  sky = mix(sky, vec3(.095,.452,.811), smoothstep(.09,.68,d.y));
  sky += vec3(.63,.198,.006)*exp(-a*3.);
  sky += vec3(.51,.255,-.125)*exp(-a*11.);
  sky = mix(sky, vec3(1.,1.,.985), 1.-smoothstep(.036,.039,a));
  gl_FragColor = vec4(sky, 1.);
}`

function panorama() {
  const random = randomSequence(61)
  const geometry = new BufferGeometry()
  const positions: number[] = [], colors: number[] = []
  const point = (a: number, y: number, radius: number, color: Color) => {
    positions.push(radius * Math.sin(a), y, -radius * Math.cos(a))
    colors.push(color.r, color.g, color.b)
  }
  const peaks = ['#9ac2ce', '#68aab6', '#4a9199']
  for (let band = 0; band < 3; band++) {
    const shade = new Color(peaks[band]), haze = new Color('#c5e1d9')
    const n = 420, r = 330 - band * 47
    const ridge = (i: number) => {
      const a = i * Math.PI * 2 / n
      const h = 0.21 - 0.029 * band + 0.051 * Math.sin(a * 8 + band * 4)
        + 0.048 * Math.sin(a * 16 - band * 5) + 0.012 * Math.sin(a * 39 + band)
        + 0.004 * Math.cos(95 * a) + 0.004 * Math.sin(a * 146)
      return { a, h: h * r }
    }
    for (let i = 0; i < n; i++) {
      const a = ridge(i), b = ridge(i+1)
      const c = shade.clone().lerp(haze, random() * 0.018 + 0.03)
      point(a.a, a.h, r, c)
      point(a.a, -24, r, haze)
      point(b.a, -24, r, haze)
      point(b.a, -24, r, haze)
      point(b.a, b.h, r, c)
      point(a.a, a.h, r, c)
    }
  }
  const puff = new IcosahedronGeometry(1, 1).getAttribute('position')
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4
    const cx = 392 * Math.sin(a), cz = -392 * Math.cos(a)
    const base = 52 + random() * 131
    const cy = Math.cos(a) > 0.944 && Math.sin(a) < 0.08 ? base - 50 : base
    const width = 21 + random() * 38
    const warm = new Color('#fffcee'), cool = new Color('#ffdfbf')
    for (let j = 0; j < 9; j++) {
      const t = j / 4 - 1, dx = width * t, h = (1 - Math.abs(t)) * 0.68 + 0.26
      const ry = width * (0.15 + random() * 0.45) * h
      const rx = width * (0.27 + random() * 0.42)
      for (let k = 0; k < puff.count; k++) {
        const px = dx + puff.getX(k) * rx, pz = puff.getZ(k) * rx
        const y = Math.max(-4 - ry * 0.11, puff.getY(k) * ry + ry * 0.24)
        const c = cool.clone().lerp(warm, smooth(-5, 13, y))
        positions.push(cx + px * Math.cos(a) - pz * Math.sin(a), cy + y, cz + px * Math.sin(a) + pz * Math.cos(a))
        colors.push(c.r, c.g, c.b)
      }
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return geometry
}

function Swallows() {
  const group = useRef<Group>(null!)
  const wings = useMemo(() => {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute([
      0,0,0, .48,.26,0, .27,.04,-.22, 0,0,0, .27,.04,-.22, 0,-.12,-.14,
      .48,.26,0, .27,.04,-.22, 1.05,.05,.33,
      0,0,0, -.48,.26,0, -.27,.04,-.22, 0,0,0, -.27,.04,-.22, 0,-.12,-.14,
      -.48,.26,0, -.27,.04,-.22, -1.05,.05,.33,
    ], 3))
    return g
  }, [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current.position.x = 8 + 36 * Math.sin(t * 0.055)
    for (let i = 0; i < group.current.children.length; i++) {
      const bird = group.current.children[i] as Mesh
      bird.rotation.z = Math.sin(i + t * 0.73) * 0.34
      bird.scale.y = 0.7 + Math.sin(i * 2 + t * 4.6)
    }
  })
  return <group ref={group} position={[0, 31, -36]}>
    {[[0,0,0],[3.3,1,1],[7.2,1,-2],[-4,-1,-5],[5,-1.3,3],[10,2.9,-4]].map(([x,y,z],i) =>
      <mesh key={i} position={[x,y,z]} geometry={wings} scale-x={i % 2 ? 0.68 : 0.87}>
        <meshBasicMaterial color="#254453" side={DoubleSide} />
      </mesh>)}
  </group>
}

export function Sky() {
  const group = useRef<Group>(null!)
  const hills = useMemo(panorama, [])
  useFrame(({ camera }) => { group.current.position.copy(camera.position) })
  return <>
    <group ref={group}>
      <mesh renderOrder={-2}>
        <sphereGeometry args={[540, 32, 16]} />
        <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
      </mesh>
      <mesh geometry={hills} renderOrder={-1}>
        <meshBasicMaterial vertexColors side={DoubleSide} fog={false} />
      </mesh>
    </group>
    <Swallows />
  </>
}
