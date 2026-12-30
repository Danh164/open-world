import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending, BackSide, BufferGeometry, Color, DirectionalLight, DoubleSide,
  Float32BufferAttribute, Fog, Group, HemisphereLight, IcosahedronGeometry, InstancedMesh,
  Object3D, PCFSoftShadowMap, Points, PointsMaterial, Vector2, Vector3, Vector4,
} from 'three'
import { viewRange } from './performance'
import { calendar } from './calendar'
import { location, useGame } from './game'
import { randomSequence, smooth } from './terrain'
import { weather } from './weather'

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
  mist: palette('#526481', '#ffe0bf', '#dbebe4'),
  rain: palette('#253b54', '#a3949a', '#8ba8b7'),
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
  return out
}

// Sương trong cảnh và chân trời cùng sắc độ, kể cả khi chuyển mùa.
const shade = new Color()
function horizon(out: Color, dawn: number, day: number) {
  tint(out, colors.fog, dawn, day)
    .lerp(tint(shade, colors.mist, dawn, day), weather.fog)
    .lerp(tint(shade, colors.rain, dawn, day), weather.rain)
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
uniform vec3 veil;
uniform vec2 cover;
varying vec3 vDirection;
void main() {
  float dawn = phase.x, day = phase.y, mist = phase.z;
  float fog = cover.x, rain = cover.y;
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
  float zenith = smoothstep(.08,.75,d.y);
  sky = mix(sky, veil, fog * (.98 - .52 * zenith));
  sky = mix(sky, veil * (1.08 - .64 * zenith), .96 * rain);
  vec3 halo = mix(vec3(.05,.15,.28),vec3(.63,.198,.006),dawn);
  vec3 glow = mix(vec3(.36,.46,.57),vec3(.51,.255,-.125),dawn);
  float clarity = (1. - .64 * fog) * (1. - .96 * rain);
  sky += clarity * (halo * exp(-a*3.) + glow * exp(-a*11.));
  float radius = mix(.031,.045,dawn) - .008*day;
  vec3 light = mix(vec3(.86,.96,1.), vec3(1.,.996,.8), dawn);
  float core = 1.-smoothstep(radius-.001,radius+.002,a);
  if (core > 0. && dawn < 1.) {
    vec2 m = (d.xy - disc.xy) / radius;
    float sea = 1. - smoothstep(.21,.32, length(m - vec2(-.34,.24)));
    sea += 1. - smoothstep(.12,.19, length(m - vec2(.39,-.19)));
    light -= vec3(.13,.08,.035) * (1. - dawn) * (sea + .6 * dot(m,m));
  }
  sky = mix(sky, light + vec3(0.,.004,.185)*day, core * (1. - rain) * (1. - .42 * fog));
  gl_FragColor = vec4(sky, 1.);
}`

// Một lưới chung cho ba lớp núi và hai tầng mây. Hai cặp cos, sin cho phép
// mây trôi với vận tốc khác nhau mà không phải cập nhật đỉnh từ CPU.
const ridgeVertex = `
attribute vec3 layer;
uniform vec3 ridge[4];
uniform vec3 haze;
uniform vec3 cloudBase;
uniform vec3 disc;
uniform vec3 backlight;
uniform vec4 wind;
uniform vec2 cover;
varying vec3 vTint;
void main() {
  vec3 p = position;
  if (layer.x > 2.5) {
    vec2 spin = layer.z > .5 ? wind.xy : wind.zw;
    p.xz = mat2(spin.x, spin.y, -spin.y, spin.x) * p.xz;
    p.y -= 18. * cover.y;
    vTint = mix(ridge[3], cloudBase, layer.y);
  } else {
    vTint = mix(ridge[int(layer.x)], haze, layer.y);
    // Mặt núi đón ánh sáng đổi phía từ sáng sang chiều.
    vTint *= 1. + disc.x * layer.z * (1. - layer.y) * (1. - cover.x);
  }
  float rim = smoothstep(.86, 1., dot(normalize(p), disc));
  vTint += backlight * (rim * rim) * (1. - .65 * layer.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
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
    const point = (a: number, y: number, blend: number, slope = 0) => {
      positions.push(r * Math.sin(a), y, -r * Math.cos(a))
      layers.push(band, blend, slope)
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
      const slope = Math.max(-.55, Math.min(.55, (a.h - b.h) / (r * .05)))
      point(a.a, a.h, c, slope)
      point(a.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, -24, 1)
      point(b.a, b.h, c, slope)
      point(a.a, a.h, c, slope)
    }
  }
  const puff = new IcosahedronGeometry(1, lite?0:1).rotateX(.51).rotateY(.4).getAttribute('position')
  for (let i = 0; i < 38; i++) {
    const a = i * 2.4
    const cx = 392 * Math.sin(a), cz = -392 * Math.cos(a)
    const base = 52 + random() * 131
    const cy = Math.cos(a) > 0.944 && Math.sin(a) < 0.08 ? base - 50 : base
    const width = 21 + random() * 38
    // Các cụm tròn ở giữa và một vệt mỏng tách ra theo gió.
    for (let j = 0; j < 9; j++) {
      const tail = j === 8
      const t = tail ? 1.45 : j / 3.5 - 1
      const dx = width * t, h = (1 - Math.abs(t)) * 0.75 + 0.26
      const ry = width * (0.23 + random() * 0.25) * (tail ? .1 : h)
      const rx = width * (0.31 + random() * 0.35)
      for (let k = 0; k < puff.count; k++) {
        const px = dx + puff.getX(k) * rx, pz = puff.getZ(k) * rx * (tail ? .23 : .72)
        const y = Math.max(-4 - ry * 0.11, puff.getY(k) * ry + ry * 0.24) - (tail ? 8 : 0)
        positions.push(cx + px * Math.cos(a) - pz * Math.sin(a), cy + y, cz + px * Math.sin(a) + pz * Math.cos(a))
        layers.push(3, 1 - smooth(-6, 11, y), cy > 133 ? 1 : 0)
      }
    }
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('layer', new Float32BufferAttribute(layers, 3))
  return geometry
}

const formation = [[0,0,0],[3.3,1,1],[7.2,1,-2],[-4,-1,-5],[5,-1.3,3],[10,2.9,-4]]
function Swallows() {
  const flock = useRef<InstancedMesh>(null!)
  const bird = useMemo(() => new Object3D(), [])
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
  useFrame(() => {
    const mesh = flock.current
    mesh.visible = calendar.hour > 5.75 && calendar.hour < 18.25 && weather.rain < .9
    if (!mesh.visible) return
    const t = weather.elapsed
    mesh.position.x = 8 + 36 * Math.sin(t * 0.055)
    mesh.position.y = 31 + 1.5 * Math.sin(t * .32) + weather.rain * 25
    for (let i = 0; i < formation.length; i++) {
      const [x,y,z] = formation[i]
      bird.position.set(x, y + .48 * Math.sin(i + t * 1.2), z)
      bird.rotation.z = Math.sin(i + t * 0.73) * 0.34
      bird.scale.set(i % 2 ? .68 : .87, .85 + .81 * Math.sin(i * 2 + t * 4.6), 1)
      bird.updateMatrix()
      mesh.setMatrixAt(i, bird.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={flock} args={[wings, undefined, formation.length]} position={[0,31,-36]}>
    <meshBasicMaterial color="#254453" side={DoubleSide} />
  </instancedMesh>
}

function stars() {
  const random = randomSequence(947)
  const xyz: number[] = [], rgb: number[] = []
  for (let i = 0; i < 1850; i++) {
    const y = .16 + random() * .84, a = random() * 2 * Math.PI
    const r = 488 * Math.sqrt(1 - y*y)
    xyz.push(r*Math.sin(a), 488*y, r*Math.cos(a))
    const v = .08 + .85 * random() ** 3
    rgb.push(v, v, i % 4 ? Math.min(1,v*1.35) : v*.64)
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
    veil: {value:new Color()}, cover: {value:new Vector2()},
  }), [])
  const layers = useMemo(() => ({
    ridge: {value:[new Color(), new Color(), new Color(), new Color()]},
    haze: {value:new Color()}, cloudBase: {value:new Color()},
    wind: {value:new Vector4()}, backlight: {value:new Color()},
    cover:sky.cover, disc:sky.disc,
  }), [sky])

  useFrame(({ camera }) => {
    group.current.position.copy(camera.position)
    const { altitude, east, day, dawn, mist } = daylight()
    const { rain, fog, elapsed } = weather
    // Chuyển giữa hai thiên thể sau các lớp núi, chỉ cần vẽ một quầng sáng.
    const moonX = .225 + .2*east, sunX = -.25*east
    const moonY = .113 - .285*altitude
    const sunY = .235 + .18*altitude + .13*altitude*altitude
    sky.disc.value.set(moonX+(sunX-moonX)*dawn, moonY+(sunY-moonY)*dawn, -1).normalize()
    sky.phase.value.set(dawn, day, mist)
    sky.cover.value.set(fog, rain)
    const veil = sky.veil.value
    horizon(veil, dawn, day)
    const slow = elapsed * .0027, fast = elapsed * .0056
    layers.wind.value.set(Math.cos(slow), Math.sin(slow), Math.cos(fast), Math.sin(fast))
    tint(layers.backlight.value, colors.light, dawn, day)
      .multiplyScalar((.085 + .38 * dawn - .23 * day) * (1 - rain) * (1 - .7 * fog))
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
    const fade = 1 - (1 - fog) * (1 - .54*rain)
    far.lerp(veil, .96 * fade)
    mid.lerp(veil, .88 * fade)
    near.lerp(veil, .75 * fade)
    layers.haze.value.lerp(veil, fade)
    top.lerp(veil, .85 * fade).multiplyScalar(1 - .38 * rain)
    layers.cloudBase.value.lerp(veil, fade).multiplyScalar(1 - .55 * rain)
    veil.convertLinearToSRGB()
    lights.current.visible = altitude < -.08 && rain < 1
    lights.current.rotation.y = elapsed * .001
    lights.current.material.opacity = (1-smooth(-.38,-.08,altitude)) * (.9 - .23*mist) * (1-rain) * (1-.86*fog)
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

const coolSky = new Color('#c5deee')
const coolGround = new Color('#a8bbc3')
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
    const { fog, rain } = weather
    const sun = light.current, sky = ambient.current
    const x = Math.round(location.x), z = Math.round(location.z - 5)
    const y = Math.round(location.y)
    sun.position.set(x - 37*east, y + 17 + 20*Math.abs(altitude), z - 16)
    sun.target.position.set(x, y, z)
    sun.target.updateMatrixWorld()
    tint(sun.color, colors.light, dawn, day)
    tint(sky.color, colors.above, dawn, day).lerp(coolSky, rain * dawn * .84)
    tint(sky.groundColor, colors.below, dawn, day).lerp(coolGround, rain * dawn * .67)
    // Khi mây phủ, giảm nắng trực tiếp và tăng phần ánh sáng tán xạ.
    sun.intensity = (.87 + .89*dawn + .7*day) * (1-.13*mist) * (1-.41*fog) * (1-.7*rain)
    sky.intensity = (1.12 + .28*dawn + .49*day) * (1+.14*fog+.14*rain)
    if (scene.fog instanceof Fog) {
      horizon(scene.fog.color, dawn, day)
      scene.fog.near = 11 - 8 * fog - 2 * rain
      const range = 159 + 22*dawn + 22*day - 24*mist
      scene.fog.far = Math.max(49, viewRange(quality, range * (1 - .64*fog) * (1 - .23*rain)))
    }
  })
  return <>
    <hemisphereLight ref={ambient} args={['#fff9f3', '#efd8bb', 1.89]} />
    <directionalLight ref={light} color="#fff2ce" intensity={2.46} castShadow={quality !== 'low'}
      shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20}
      shadow-camera-near={1} shadow-camera-far={85} shadow-bias={-0.00032} shadow-normalBias={0.018} />
  </>
}
