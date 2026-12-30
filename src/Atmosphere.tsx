import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Fog,
  InstancedBufferAttribute, InstancedBufferGeometry, LineSegments, Mesh, Points, ShaderMaterial,
} from 'three'
import { calendar, floodLevel } from './calendar'
import { useGame } from './game'
import { floorAt, randomSequence, smooth } from './terrain'
import { weather } from './weather'

// Mỗi giọt là một đoạn thẳng. Cả hai đầu đi qua rìa khối mưa cùng lúc,
// tránh kéo vệt dài ngang khung hình khi người chơi lái xe.
const rainVertex = `
  attribute vec2 drop;
  uniform float time, strength;
  varying float alpha;
  void main() {
    float seed = drop.x, tip = drop.y;
    vec3 wind = vec3(1.75 + .45*sin(.7*time), -11. - 5.*seed, .7);
    vec3 span = vec3(32., 22., 32.);
    vec3 p = position + vec3(1.75, wind.y, .7) * time;
    p.x -= .64*cos(.7*time);
    vec3 rel = mod(p-cameraPosition + .5*span,span)-.5*span;
    float r = length(rel);
    float fade = smoothstep(.9,3.5,r) * (1.-smoothstep(10.,16.,r));
    alpha = strength * fade * (.22 + .36*seed) * mix(.07,1.,tip);
    rel += wind * (.012 + seed*.012) * tip;
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * rel, 1.);
  }`
const rainFragment = `
  varying float alpha;
  void main() {
    gl_FragColor = vec4(.81,.92,1.,alpha);
  }`

function rainGeometry() {
  const positions = [], attributes = []
  const rand = randomSequence(648)
  for (let i=0; i<5300; i++) {
    const x=rand()*32, y=rand()*22, z=rand()*32, seed=rand()
    positions.push(x,y,z,x,y,z)
    attributes.push(seed,0,seed,1)
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('drop',new Float32BufferAttribute(attributes,2))
  return g
}

// Mỗi ô chỉ đo độ cao một lần khi vào vùng nhìn. Giữ tọa độ thế giới của
// các cụm sương và hạt sáng để chúng không trôi theo máy quay.
function patch(n: number, step: number, mist: boolean) {
  const g = mist ? new InstancedBufferGeometry() : new BufferGeometry()
  const p = mist ? new InstancedBufferAttribute(new Float32Array(n*n*4),4)
    : new BufferAttribute(new Float32Array(n*n*4),4)
  g.setAttribute('anchor',p)
  if (g instanceof InstancedBufferGeometry) {
    g.instanceCount = n*n
    g.setAttribute('position',new Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0],3))
    g.setIndex([0,1,2,2,3,0])
  } else {
    g.setDrawRange(0,n*n)
  }
  let prevX = NaN, prevZ = NaN, prevWater = NaN
  function move(x: number,z: number) {
    const cx = Math.floor(x/step), cz = Math.floor(z/step)
    const water = calendar.season==='flood' ? floodLevel : 0
    if (prevX===cx && prevZ===cz && prevWater===water) return
    const half = (n-1)/2
    for (let j=cz-half; j<=cz+half; j++) {
      for (let i=cx-half; i<=cx+half; i++) {
        if (water===prevWater && Math.abs(i-prevX)<=half && Math.abs(j-prevZ)<=half) continue
        const index = ((j%n+n)%n)*n + ((i%n+n)%n)
        const rand = randomSequence(Math.imul(i,73856093)^Math.imul(j,19349663))
        const a = (i+rand())*step, b = (j+rand())*step
        const ground = floorAt(a,b)
        p.setXYZW(index,a,Math.max(ground,water),b,rand())
      }
    }
    prevX=cx
    prevZ=cz
    prevWater=water
    p.needsUpdate=true
  }
  return {geometry:g,move}
}

const mistVertex = `
  attribute vec4 anchor;
  uniform float time, density;
  varying vec2 vPlane;
  varying float alpha;
  void main() {
    float phase = anchor.w * 42.;
    vec3 center = anchor.xyz + vec3(3.*sin(time*.13+phase),1.1+.55*sin(time*.23+phase),0.);
    vec4 pos = viewMatrix * vec4(center,1.);
    float d = length(pos.xyz);
    alpha = .36 * density * smoothstep(9.,19.,-pos.z) * (1.-smoothstep(29.,47.,d));
    if (alpha < .001) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }
    vPlane = position.xy;
    pos.xy += position.xy*vec2(8.+7.*anchor.w,1.7+2.*anchor.w);
    gl_Position = projectionMatrix * pos;
  }`
const mistFragment = `
  uniform vec3 tint;
  varying vec2 vPlane;
  varying float alpha;
  void main() {
    float falloff = max(0.,1.-dot(vPlane,vPlane));
    gl_FragColor = vec4(tint,alpha*falloff*falloff);
    #include <colorspace_fragment>
  }`

// Dùng chung một tập điểm cho giọt bắn và đom đóm.
const moteVertex = `
  attribute vec4 anchor;
  uniform float time, strength, pixels, splash;
  varying float alpha;
  void main() {
    vec3 center = anchor.xyz;
    float k = anchor.w, t = time + 103.*k;
    float size;
    if (splash > .5) {
      float age = fract(t*(.84+.25*k))*4.;
      float a = min(1.,age);
      center.y += .035 + .46*a*(1.-a);
      alpha = max(0.,1.-age)*.75;
      size = .07 + .11*a;
    } else {
      center += vec3(sin(t*.68),1.35+.78*cos(t*.93),cos(t*.55));
      alpha = pow(.5+.5*sin(t*(1.7+k)),3.);
      size = .19;
    }
    vec4 pos = viewMatrix*vec4(center,1.);
    float d = length(pos.xyz);
    alpha *= strength*smoothstep(1.,3.,d)*(1.-smoothstep(9.,16.,d));
    gl_PointSize = clamp(pixels*size/max(1.,-pos.z),2.,22.);
    gl_Position = projectionMatrix*pos;
  }`
const moteFragment = `
  uniform float splash;
  varying float alpha;
  void main() {
    vec2 p = gl_PointCoord*2.-1.;
    if (splash > .5) {
      p.x=abs(p.x)-.48;
      p.y+=p.x*.8;
      gl_FragColor=vec4(.85,.95,1.,alpha*(1.-smoothstep(.06,.4,length(p))));
    } else {
      float r=length(p);
      gl_FragColor=vec4(1.,.92,.41,alpha*(1.-smoothstep(.05,.28,r)+.28*(1.-smoothstep(.1,1.,r))));
    }
  }`

export function Atmosphere() {
  const rain = useRef<LineSegments<BufferGeometry, ShaderMaterial>>(null!)
  const mist = useRef<Mesh<BufferGeometry, ShaderMaterial>>(null!)
  const motes = useRef<Points<BufferGeometry, ShaderMaterial>>(null!)
  const quality=useGame(s=>s.quality)
  const drops=useMemo(rainGeometry,[])
  const layers=useMemo(()=>patch(11,10,true),[])
  const particles=useMemo(()=>patch(19,2,false),[])
  const uniforms=useMemo(()=>{
    const time={value:0}
    return {
      rain:{time,strength:{value:0}},
      mist:{time,density:{value:0},tint:{value:new Color()}},
      motes:{time,strength:{value:0},pixels:{value:0},splash:{value:0}},
    }
  },[])
  useFrame(({camera,scene,gl})=>{
    const { x,z }=camera.position
    const light=smooth(-.17,.1,Math.sin((calendar.hour-6)*Math.PI/12))
    rain.current.visible=weather.rain>0
    if (rain.current.visible) {
      const u=rain.current.material.uniforms
      u.time.value=weather.elapsed
      drops.setDrawRange(0,2*(quality==='high'?5300:quality==='medium'?3500:2000))
      u.strength.value=weather.rain*(.48+.52*light)
    }
    mist.current.visible=weather.fog>0
    if (mist.current.visible) {
      const u=mist.current.material.uniforms
      u.time.value=weather.elapsed
      layers.move(x,z)
      u.density.value=weather.fog
      if (scene.fog instanceof Fog) u.tint.value.copy(scene.fog.color).multiplyScalar(1.14)
    }
    const splash=weather.rain>0
    const strength=splash ? weather.rain*(.44+.56*light) : (1-light)*(1-.65*weather.fog)
    motes.current.visible=strength>0 && (!splash || quality!=='low')
    if (motes.current.visible) {
      const u=motes.current.material.uniforms
      u.time.value=weather.elapsed
      particles.move(x,z)
      u.strength.value=strength
      u.splash.value=splash ? 1 : 0
      u.pixels.value=gl.domElement.height*camera.projectionMatrix.elements[5]*.5
    }
  })
  return <>
    <mesh name="Sương thấp" ref={mist} geometry={layers.geometry} frustumCulled={false} renderOrder={2}>
      <shaderMaterial uniforms={uniforms.mist} vertexShader={mistVertex} fragmentShader={mistFragment}
        transparent depthWrite={false} side={DoubleSide} forceSinglePass/>
    </mesh>
    <points name="Đom đóm và giọt bắn" ref={motes} geometry={particles.geometry} frustumCulled={false} renderOrder={3}>
      <shaderMaterial uniforms={uniforms.motes} vertexShader={moteVertex} fragmentShader={moteFragment}
        transparent depthWrite={false}/>
    </points>
    <lineSegments name="Mưa rào" ref={rain} geometry={drops} frustumCulled={false} renderOrder={4}>
      <shaderMaterial uniforms={uniforms.rain} vertexShader={rainVertex} fragmentShader={rainFragment}
        transparent depthWrite={false}/>
    </lineSegments>
  </>
}
