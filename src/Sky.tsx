import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending, BackSide, BufferGeometry, Color, DirectionalLight, DoubleSide,
  Float32BufferAttribute, Fog, Group, HemisphereLight, IcosahedronGeometry, Mesh,
  PCFSoftShadowMap, Points, PointsMaterial, Vector3,
} from 'three'
import { viewRange } from './performance'
import { calendar } from './calendar'
import { location, useGame } from './game'
import { randomSequence, smooth } from './terrain'

// Các màu vật liệu và ánh sáng dùng không gian tuyến tính của Three.js.
const palette = (night: string, amber: string, noon: string) =>
  [new Color(night), new Color(amber), new Color(noon)] as const
const colors = {
  haze: palette('#374e73', '#f2bb8f', '#c5e1d9'),
  far: palette('#273d64', '#c68470', '#9ac2ce'),
  mid: palette('#203355', '#935e62', '#68aab6'),
  near: palette('#132744', '#5b4657', '#4a9199'),
  cloudTop: palette('#2a4166', '#ffb770', '#fffcee'),
  cloudBase: palette('#172b4e', '#ae6072', '#ffdfbf'),
  fog: palette('#344e70', '#f9bb8a', '#9bdae4'),
  light: palette('#95c6ff', '#ffac66', '#fff2ce'),
  above: palette('#98baf2', '#ffddbd', '#fff9f3'),
  below: palette('#696aa8', '#d8a691', '#efd8bb'),
}

// Bình minh khoảng 6 giờ, hoàng hôn khoảng 18 giờ trong trò chơi.
function daylight() {
  const angle = (calendar.hour - 6) * Math.PI / 12
  const altitude = Math.sin(angle)
  return {
    altitude, east: Math.cos(angle),
    dawn: smooth(-.27, .025, altitude),
    day: smooth(.025, .50, altitude),
    mist: calendar.season === 'flood' ? 1 : 0,
  }
}
function tint(out: Color, stops: typeof colors.fog, dawn: number, day: number) {
  out.copy(stops[0]).lerp(stops[1], dawn).lerp(stops[2], day)
}

const skyVertex = `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
// Bầu trời vẽ trực tiếp trên màn hình, giữ bảng màu sRGB của cảnh ban đầu.
const skyFragment = `
uniform vec3 disc;
uniform vec3 phase;
varying vec3 vDirection;
void main() {
  float dawn = phase.x, day = phase.y, mist = phase.z;
  vec3 d = normalize(vDirection);
  float a = distance(d, disc);
  vec3 edge = mix(vec3(.35,.39,.55), vec3(1.,.71,.42), dawn);
  vec3 low = mix(vec3(.085,.17,.33), vec3(.96,.455,.34), dawn);
  vec3 high = mix(vec3(.013,.028,.114), vec3(.18,.20,.43), dawn);
  edge = mix(edge, vec3(1.,.905,.70), day);
  low = mix(low, vec3(.46,.814,.94), day);
  high = mix(high, vec3(.095,.452,.811), day);
  vec3 sky = mix(edge, low, smoothstep(-.055,.24,d.y));
  sky = mix(sky, high, smoothstep(.09,.68,d.y));
  sky = mix(sky, vec3(.58,.71,.78), .19 * mist * day);
  vec3 halo = mix(vec3(.05,.15,.28),vec3(.63,.198,.006),dawn);
  vec3 glow = mix(vec3(.36,.46,.57),vec3(.51,.255,-.125),dawn);
  sky += halo * exp(-a*3.) + glow * exp(-a*11.);
  float radius = mix(.031,.045,dawn) - .008*day;
  vec3 light = mix(vec3(.86,.96,1.), vec3(1.,.996,.8), dawn);
  sky = mix(sky, light + vec3(0.,.004,.185)*day, 1.-smoothstep(radius-.001,radius+.002,a));
  gl_FragColor = vec4(sky, 1.);
}`

// Một lưới chung cho ba lớp núi và mây. Mỗi đỉnh lưu chỉ số lớp và độ pha màu,
// đổi theo giờ bằng bảng màu gửi tới bộ đổ bóng.
const ridgeVertex = `
attribute vec2 layer;
uniform vec3 ridge[4];
uniform vec3 haze;
uniform vec3 cloudBase;
varying vec3 vTint;
void main() {
  vTint = mix(ridge[int(layer.x)], layer.x < 3. ? haze : cloudBase, layer.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`
const ridgeFragment = `
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint, 1.);
  #include <colorspace_fragment>
}`

function panorama(lite:boolean) {
  const random = randomSequence(61)
  const geometry = new BufferGeometry()
  const positions: number[] = [], layers: number[] = []
  for (let band = 0; band < 3; band++) {
    const n = 420, r = 330 - band * 47
    const point = (a: number, y: number, blend: number) => {
      positions.push(r * Math.sin(a), y, -r * Math.cos(a))
      layers.push(band, blend)
    }
    const ridge = (i: number) => {
      const a = i * Math.PI * 2 / n
      const h = 0.21 - 0.029 * band + 0.051 * Math.sin(a * 8 + band * 4)
        + 0.048 * Math.sin(a * 16 - band * 5) + 0.012 * Math.sin(a * 39 + band)
        + 0.004 * Math.cos(95 * a) + 0.004 * Math.sin(a * 146)
      return { a, h: h * r }
    }
    for (let i = 0; i < n; i++) {
      const a = ridge(i), b = ridge(i+1)
      const c = random() * 0.018 + 0.03
      point(a.a, a.h, c)
      point(a.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, b.h, c)
      point(a.a, a.h, c)
    }
  }
  const puff = new IcosahedronGeometry(1, lite?0:1).getAttribute('position')
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4
    const cx = 392 * Math.sin(a), cz = -392 * Math.cos(a)
    const base = 52 + random() * 131
    const cy = Math.cos(a) > 0.944 && Math.sin(a) < 0.08 ? base - 50 : base
    const width = 21 + random() * 38
    for (let j = 0; j < 9; j++) {
      const t = j / 4 - 1, dx = width * t, h = (1 - Math.abs(t)) * 0.68 + 0.26
      const ry = width * (0.15 + random() * 0.45) * h
      const rx = width * (0.27 + random() * 0.42)
      for (let k = 0; k < puff.count; k++) {
        const px = dx + puff.getX(k) * rx, pz = puff.getZ(k) * rx
        const y = Math.max(-4 - ry * 0.11, puff.getY(k) * ry + ry * 0.24)
        positions.push(cx + px * Math.cos(a) - pz * Math.sin(a), cy + y, cz + px * Math.sin(a) + pz * Math.cos(a))
        layers.push(3, 1 - smooth(-5, 13, y))
      }
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('layer', new Float32BufferAttribute(layers, 2))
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
    group.current.visible = calendar.hour > 5.75 && calendar.hour < 18.25
    if (!group.current.visible) return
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

function stars() {
  const random = randomSequence(947)
  const xyz: number[] = [], rgb: number[] = []
  for (let i = 0; i < 1850; i++) {
    const y = .16 + random() * .84, a = random() * 2 * Math.PI
    const r = 488 * Math.sqrt(1 - y*y)
    xyz.push(r*Math.sin(a), 488*y, r*Math.cos(a))
    const v = .08 + .85 * random() ** 3
    rgb.push(v, v, Math.min(1,v*1.35))
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  return geometry
}

export function Sky() {
  const group = useRef<Group>(null!)
  const lights = useRef<Points<BufferGeometry, PointsMaterial>>(null!)
  const lite=useGame(s=>s.quality!=='high')
  const hills=useMemo(()=>panorama(lite),[lite])
  const starField=useMemo(stars,[])
  const sky = useMemo(() => ({
    disc: {value:new Vector3()}, phase: {value:new Vector3()},
  }), [])
  const layers = useMemo(() => ({
    ridge: {value:[new Color(), new Color(), new Color(), new Color()]},
    haze: {value:new Color()}, cloudBase: {value:new Color()},
  }), [])

  useFrame(({ camera }) => {
    group.current.position.copy(camera.position)
    const { altitude, east, day, dawn, mist } = daylight()
    // Chuyển giữa hai thiên thể sau các lớp núi, chỉ cần vẽ một quầng sáng.
    const moonX = .225 + .2*east, sunX = -.25*east
    const moonY = .113 - .285*altitude
    const sunY = .235 + .18*altitude + .13*altitude*altitude
    sky.disc.value.set(moonX+(sunX-moonX)*dawn, moonY+(sunY-moonY)*dawn, -1).normalize()
    sky.phase.value.set(dawn, day, mist)
    const [far, mid, near, top] = layers.ridge.value
    tint(layers.haze.value, colors.haze, dawn, day)
    tint(layers.cloudBase.value, colors.cloudBase, dawn, day)
    tint(top, colors.cloudTop, dawn, day)
    tint(far, colors.far, dawn, day)
    tint(mid, colors.mid, dawn, day)
    tint(near, colors.near, dawn, day)
    if (mist) {
      far.lerp(layers.haze.value,.25)
      mid.lerp(layers.haze.value,.14)
      near.lerp(layers.haze.value,.08)
    }
    lights.current.visible = altitude < -.08
    lights.current.material.opacity = (1-smooth(-.38,-.08,altitude)) * (.9 - .23*mist)
  })
  return <>
    <group ref={group}>
      <mesh renderOrder={9}>
        <sphereGeometry args={[540, 32, 16]} />
        <shaderMaterial uniforms={sky} vertexShader={skyVertex} fragmentShader={skyFragment} side={BackSide} depthWrite={false} />
      </mesh>
      <mesh geometry={hills} renderOrder={8}>
        <shaderMaterial uniforms={layers} vertexShader={ridgeVertex} fragmentShader={ridgeFragment} side={DoubleSide} />
      </mesh>
      <points ref={lights} geometry={starField}>
        <pointsMaterial size={1.55} sizeAttenuation={false} vertexColors fog={false}
          transparent blending={AdditiveBlending} depthWrite={false} />
      </points>
    </group>
    <Swallows />
  </>
}

export function Sun() {
  const light = useRef<DirectionalLight>(null!)
  const ambient = useRef<HemisphereLight>(null!)
  const quality = useGame(s => s.quality)
  const size = quality === 'high' ? 2048 : 512
  const gl = useThree(s => s.gl)
  useLayoutEffect(() => {
    gl.shadowMap.enabled = quality !== 'low'
    gl.shadowMap.type = PCFSoftShadowMap
    const shadow = light.current.shadow
    shadow.map?.dispose()
    shadow.map = null
    shadow.mapSize.set(size, size)
  }, [gl, quality, size])
  useFrame(({ scene }) => {
    const { altitude, east, dawn, day, mist } = daylight()
    const sun = light.current, sky = ambient.current
    const x = Math.round(location.x), z = Math.round(location.z - 5)
    const y = Math.round(location.y)
    sun.position.set(x - 37*east, y + 17 + 20*Math.abs(altitude), z - 16)
    sun.target.position.set(x, y, z)
    sun.target.updateMatrixWorld()
    tint(sun.color, colors.light, dawn, day)
    tint(sky.color, colors.above, dawn, day)
    tint(sky.groundColor, colors.below, dawn, day)
    sun.intensity = (.87 + .89*dawn + .7*day) * (1-.13*mist)
    sky.intensity = 1.12 + .28*dawn + .49*day
    if (scene.fog instanceof Fog) {
      tint(scene.fog.color, colors.fog, dawn, day)
      scene.fog.far = viewRange(quality,159 + 22*dawn + 22*day - 24*mist)
    }
  })
  return <>
    <hemisphereLight ref={ambient} args={['#fff9f3', '#efd8bb', 1.89]} />
    <directionalLight ref={light} color="#fff2ce" intensity={2.46} castShadow={quality !== 'low'}
      shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}
      shadow-camera-near={1} shadow-camera-far={85} shadow-bias={-0.00032} shadow-normalBias={0.018} />
  </>
}
