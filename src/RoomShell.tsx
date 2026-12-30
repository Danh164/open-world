import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { houseNight } from './Farmhouse'
import { weather } from './weather'
import { BoxGeometry, BufferAttribute, DoubleSide, MeshBasicMaterial } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Part } from './Traveler'
import { randomSequence } from './terrain'

const palettes = {
  honey: {
    boards: ['#e5a864', '#dc9954', '#e3a05c', '#eeaf6b', '#e9a661'],
    wall: ['#ffd89a', '#fed293', '#ffdfa5'], panel: '#ad6038', trim: '#18766b', slat: '#47aa91',
  },
  jade: {
    boards: ['#b87651', '#bf8059', '#c1855f', '#c98a61', '#b97a59'],
    wall: ['#a6d7bf', '#b2deca', '#acdbc6'], panel: '#215958', trim: '#207e78', slat: '#6cc2a9',
  },
  lotus: {
    boards: ['#e6aa83', '#efb78a', '#e5a17c', '#e8ab84', '#e9af87'],
    wall: ['#ffcfbc', '#ffd7c8', '#ffd1c2'], panel: '#993f4c', trim: '#a93654', slat: '#e57376',
  },
}
type Theme = keyof typeof palettes
type Palette = typeof palettes[Theme]
const sides = [-1, 1]
const dark = '#532d29', teak = '#8d4b30', edge = '#ce7841', gold = '#ffbe54', cream = '#ffe1a0'

// Mỗi khung cảnh là các lớp màu phẳng. Hệ tọa độ trong khung chạy từ 0 đến 1.
function landscape(art: Part, x: number, y: number, w: number, h: number, side: number) {
  const print = side === 0
  const at = (u: number, v: number, layer: number): [number, number, number] =>
    [x + (u - .5) * w * (side || 1), y + (v - .5) * h, (print ? -2.93 : -3.006) + .003 * layer]
  function bar(c: string, i: number, u: number, v: number, a: number, b: number) {
    art.quad(c, at(u,v,i), at(a,v,i), at(a,b,i), at(u,b,i))
  }
  function hill(c: string, i: number, levels: number[]) {
    const n = levels.length - 1
    for (let j = 0; j < n; j++) {
      art.quad(c, at(j/n,0,i), at((j+1)/n,0,i), at((j+1)/n,levels[j+1],i), at(j/n,levels[j],i))
    }
  }

  bar(print ? '#ffb06a' : '#8ddedc', 0, 0, 0, 1, 1)
  bar(print ? '#ffd18b' : '#c7f2df', 1, 0, 0, 1, .74)
  if (side !== 1) art.oval('#fff8ce', at(.32,.73,2), [.102*w,.102*w,.002], 20)
  for (const u of [.11, .72]) {
    const v = .81 - .19*u
    bar('#fff8de', 3, u, v, u+.22, v+.022)
    bar('#fff8de', 3, u+.08, v+.022, u+.155, v+.05)
  }
  hill(print ? '#be6151' : '#6dbdb1', 4, [.47,.63,.53,.43,.51,.69,.53,.5,.61])
  hill(print ? '#6f4856' : '#2a8e80', 5, [.39,.54,.41,.36,.46,.36,.51,.49,.35])
  hill(print ? '#284652' : '#567c43', 6, [.32,.27,.29,.36,.32,.33,.28,.38,.46])
  bar(print ? '#49a19b' : '#f5c94d', 7, 0, 0, 1, .28)
  bar(print ? '#297580' : '#b3cb54', 8, 0, 0, 1, .125)
  for (let j = 0; j < 5; j++) {
    const v = .23 - .042*j
    bar(cream, 9, .24 + .03*(j%2), v, .4-.015*j, v+.017)
  }
  if (print) {
    // Xuồng nhỏ dưới chân núi.
    art.quad(dark, at(.5,.24,10), at(.56,.17,10), at(.765,.17,10), at(.83,.24,10))
    bar('#ee6946', 10, .632, .24, .687, .336)
    art.quad(cream, at(.594,.334,11), at(.72,.334,11), at(.65,.429,11), at(.65,.429,11))
    art.rod(dark, at(.62,.31,12), at(.744,.095,12), .011)
    return
  }
  // Thốt nốt ngoài đồng, nhìn từ hai cửa sổ.
  for (const [u,v,r] of [[.82,.716,.163],[.65,side > 0 ? .474 : .54,.105]]) {
    const c = '#18584e'
    art.quad(c, at(u-.062,.055,10), at(u-.027,.055,10), at(u+.008,v,10), at(u-.013,v,10))
    const point = (a: number, d: number) => at(u+r*d*Math.cos(a), v+r*d*Math.sin(a), 11)
    for (let j = 0; j < 9; j++) {
      const a = j * 2*Math.PI / 9
      art.quad(j%2 ? c : '#307c55', at(u,v,11), point(a-.38,.71), point(a,1), point(a+.38,.71))
    }
  }
}

function floor(body: Part, light: Part, p: Palette, enclosed: boolean) {
  const random = randomSequence(133)
  body.box(dark, [0,-.24,0], [9.32,.4,6.2])
  for (let row = 0; row < 24; row++) {
    const z = -2.875 + row*.25
    let left = -4.5
    while (left < 4.5) {
      const right = Math.min(4.5, left + (left === -4.5 ? .6 + random()*1.8 : 2.45))
      const x = (left+right)*.5, w = right-left
      const plank = p.boards[Math.floor(random()*p.boards.length)]
      if (w > .012) body.box(plank, [x,-.039,z], [w-.012,.078,.239])
      if (w > .52) {
        const v = z + .15*random() - .075
        const a = x - w*.33, b = x + w*.29
        body.quad(p.boards[row%5], [a,.0007,v], [x,.0007,v+.01], [b,.0007,v], [x,.0007,v-.009])
      }
      left = right
    }
  }
  // Vệt nắng trên sàn bị ngắt ở các thanh ngang và dọc của cửa sổ.
  for (const s of sides) {
    for (const i of [-.84, .025]) {
      for (const [a,b] of [[-1.68,-.91],[-.84,.67]]) {
        const u = 2.72*s+i
        const hit = (x: number,z: number): [number,number,number] => [x+(z+3)*.212,.002,z]
        light.quad('#ffe693', hit(u,a), hit(u,b), hit(u+.81,b), hit(u+.81,a))
      }
    }
  }
  if (enclosed) return
  // Mặt cắt phía trước và hai bậc xuống sân.
  body.box(teak,[0,-.207,3.09],[9.39,.32,.19])
  body.box(edge,[0,-.025,3.071],[9.38,.091,.15])
  body.box(dark,[0,-.389,3.097],[9.44,.076,.19])
  for (const s of sides) {
    body.box(p.panel,[s*2.79,.067,3.063],[3.73,.116,.153])
    body.box(teak,[s*2.79,.125,3.063],[3.74,.037,.184])
    for (const x of [1,2.73,4.53]) {
      body.box(dark,[s*x,-.158,3.113],[.2,.477,.19])
      body.box(edge,[s*x,.114,3.113],[.239,.091,.226])
      body.box(gold,[s*x,-.132,3.213],[.064,.064,.02])
    }
  }
  for (let i = 0; i < 2; i++) {
    const z = 3.154 + i*.227, y = -.105 - i*.18, w = 1.81 + i*.186
    body.box(teak, [0,y-.09,z], [w,.189,.25])
    body.box('#e59549', [0,y,z], [w+.05,.05,.265])
  }
}

// Làm tối mép ván sát chân tường. Độ trong của bóng và vệt nắng nằm cùng bộ đệm màu.
function shadeFloor(light: Part) {
  const sun = light.vertexCount
  for (const s of sides) {
    light.quad(dark, [4.5*s,.002,3], [4.5*s,.002,-3], [4.27*s,.002,-2.77], [4.27*s,.002,2.77])
    light.quad(dark, [-4.5,.002,3*s], [4.5,.002,3*s], [4.27,.002,2.77*s], [-4.27,.002,2.77*s])
  }
  const g = light.geometry()
  const c = g.getAttribute('color'), pos = g.getAttribute('position')
  const rgba = new BufferAttribute(new Float32Array(c.count*4),4)
  for (let i = 0; i < c.count; i++) {
    const edge = Math.abs(pos.getX(i)) >= 4.5 || Math.abs(pos.getZ(i)) >= 3
    rgba.setXYZW(i, c.getX(i), c.getY(i), c.getZ(i), i < sun ? .26 : edge ? .47 : 0)
  }
  return g.setAttribute('color',rgba)
}

function shutter(body: Part, art: Part, p: Palette, x: number, s: number, cutaway=false) {
  body.box(dark,[x,1.8,-3.055],[1.98,1.68,.09])
  landscape(art,x,1.8,1.76,1.51,s)
  body.box(teak,[x,1.8,-2.939],[.044,1.53,.05])
  body.box(teak,[x,2.09,-2.937],[1.82,.056,.051])
  for (const k of sides) {
    const u = x + 1.136*k
    body.box(teak,[x+.927*k,1.8,-2.977],[.103,1.69,.18])
    body.box(p.trim,[u,1.8,-2.983],[.39,1.58,.084])
    for (let j = 0; j < 10; j++) {
      body.add(p.slat,new BoxGeometry(.306,.079,.048).rotateX(-.42),[u,1.207+.128*j,-2.928])
    }
    for (const v of [1.07,2.53]) body.box(gold,[u,v,-2.932],[.32,.033,.038])
  }
  body.box(teak,[x,2.609,-2.956],[2.055,.122,.177])
  body.box(cream,[x,2.678,-2.946],[2.14,.041,.224])
  body.box(teak,[x,1,-2.934],[2.092,.118,cutaway ? .29 : .194])
  body.box(edge,[x,1.061,-2.917],[2.16,.052,cutaway ? .31 : .194])
}

function painting(body: Part, print: Part) {
  body.box(dark,[0,1.917,-3.031],[1.94,1.463,.094])
  body.box(gold,[0,1.917,-2.981],[1.833,1.36,.042])
  body.box(cream,[0,1.917,-2.958],[1.775,1.307,.041])
  landscape(print,0,1.917,1.62,1.16,0)
}

// Dựng mọi vách theo hướng nhìn từ trong phòng, sau đó xoay vào vị trí.
function frame(body: Part, p: Palette, level: number, wall: 'cutaway'|'back'|'front'|'side') {
  const width = wall === 'side' ? 6 : 9
  body.box(teak,[0,1.48,-3.13],[width+.28,3,.15])
  for (let i = 0; i < width*4; i++) {
    const x = -width/2+.125+i*.25
    body.box(p.wall[(i*7+Math.floor(i/5))%3],[x,1.847,-3.042],[.247,2.226,.043])
    body.box(p.panel,[x,.43,-3.031],[.243,.826,.083])
  }
  body.box(dark,[0,.079,-2.989],[width+.1,.158,.158])
  body.box(teak,[0,.859,-2.994],[width+.24,.096,.135])
  body.box(edge,[0,.912,-2.997],[width+.24,.033,.15])
  for (const s of sides) {
    for (const x of (wall === 'side' ? [1.52] : [1.211,4.536])) {
      body.box(teak,[x*s,1.45,-2.996],[.151,3,.212])
      for (const y of [.16,.86,2.787]) {
        body.box(dark,[x*s,y,-2.986],[.207,.137,.251])
        body.box(gold,[x*s,y+.067,-2.986],[.214,.029,.26])
      }
    }
    if (wall === 'cutaway') {
      // Vát chéo vách bên để thấy được đồ vật đặt sát tường.
      const u = s*4.559
      body.box(p.panel,[u,.085,0],[.134,.17,6.101])
      body.box(teak,[u,.187,0],[.182,.049,6.176])
      for (let j = 0; j < 7; j++) {
        const z = -2.99+j*.243, h = 3-j*.4
        for (const face of sides) {
          const x = u + face*.061
          const a = face < 0 ? z : z+.243, b = face < 0 ? z+.243 : z
          body.quad(p.wall[j%3], [x,0,a], [x,0,b], [x,face < 0 ? h-.4 : h,b], [x,face < 0 ? h : h-.4,a])
        }
      }
      const angle = Math.atan2(.4,.243)
      body.add(teak,new BoxGeometry(.196,.145,3.29).rotateX(angle),[u,1.6,-2.14])
      body.add(edge,new BoxGeometry(.181,.045,3.29).rotateX(angle),[u,1.65,-2.068])
    }
    if (level >= 2 && (wall === 'back' || wall === 'cutaway')) {
      const x = s*1.202
      const z = wall === 'cutaway' ? -2.715 : -2.948
      body.rod(dark,[x,2.814,z],[x,2.467,z],.014)
      if (wall === 'cutaway') body.box(teak,[x,2.834,-2.801],[.1,.101,.354])
      body.oval('#d93e28',[x,2.419,z],[.172,.213,wall === 'cutaway' ? .153 : .118],10)
      for (const y of [2.218,2.618]) body.box(gold,[x,y,z],[.183,.048,.145])
      body.rod('#ed5427',[x,2.226,z],[x,2.018,z],.024)
    }
  }
  body.box(dark,[0,2.956,-3.01],[width+.43,.22,.295])
  body.box(edge,[0,3.053,-3.013],[width+.47,.067,.318])
  body.box(level > 1 ? gold : edge,[0,2.837,-3],[width+.42,.04,.304])
  if (level === 3) {
    const n = wall === 'side' ? 8 : 12
    for (let i = -n; i <= n; i++) {
      body.add(i%2 ? p.slat : gold, new BoxGeometry(.095,.095,.034).rotateZ(Math.PI/4), [i*.366,2.935,-2.85])
    }
  }
}

function door(body: Part, p: Palette) {
  // Hai cánh cửa gỗ, nẹp nổi, ô lấy sáng và tay nắm bằng đồng.
  body.box(dark,[0,1.33,-2.954],[2.05,2.66,.122])
  body.box(teak,[0,2.606,-2.885],[2.24,.124,.102])
  body.box(gold,[0,2.674,-2.887],[2.32,.029,.12])
  body.box(cream,[0,2.377,-2.898],[1.84,.242,.049])
  for (let j=-7;j<=7;j++) body.box(teak,[j*.12,2.377,-2.854],[.047,.252,.051])
  for (const s of sides) {
    body.box(teak,[s*.97,1.26,-2.879],[.114,2.53,.073])
    body.box(edge,[s*.973,1.265,-2.838],[.036,2.538,.019])
    body.box(p.trim,[s*.46,1.125,-2.913],[.889,2.222,.113])
    for (let i=0;i<3;i++) {
      const y=.412+i*.714
      body.box(dark,[s*.465,y,-2.852],[.712,.598,.024])
      body.box(p.slat,[s*.465,y,-2.839],[.667,.554,.019])
      body.box(p.trim,[s*.465,y,-2.827],[.603,.498,.013])
    }
    body.box(dark,[s*.096,1.083,-2.83],[.086,.231,.024])
    body.oval(gold,[s*.096,1.125,-2.82],[.045,.045,.026])
  }
}

function ceiling(body: Part, bulb: Part, p: Palette) {
  body.box(dark,[0,3.09,0],[9.28,.112,6.23])
  for (let i=-12;i<12;i++) {
    body.box(i%3===0?'#c67e49':'#ba7547',[0,3.033,i*.25+.125],[9.2,.047,.244])
  }
  for (const s of sides) {
    for (const x of [1.211,3.9]) {
      body.box(teak,[x*s,2.962,0],[.18,.16,6.02])
      body.box(edge,[x*s,2.878,0],[.11,.018,6.02])
    }
    body.box(dark,[0,2.947,s*1.69],[9.16,.143,.114])
  }
  // Đèn áp trần bọc nan tre. Mặt đèn dùng chung vật liệu tự sáng với tranh.
  body.rod(teak,[0,3.016,0],[0,2.952,0],.552,12)
  body.rod(gold,[0,2.951,0],[0,2.919,0],.49,12)
  bulb.rod('#ffedb0',[0,2.918,0],[0,2.832,0],.448,12)
  for (let i=0;i<12;i++) {
    const a=i*Math.PI/6
    body.rod(teak,[.49*Math.cos(a),2.917,.49*Math.sin(a)],[0,2.828,0],.013,5)
    body.add(p.trim,new BoxGeometry(.14,.02,.14).rotateY(Math.PI/4-a),[.66*Math.cos(a),3.008,.66*Math.sin(a)])
  }
  body.rod(teak,[0,2.864,0],[0,2.816,0],.096,12)
}

function buildRoom(p: Palette, level: number, enclosed: boolean) {
  const body = new Part(), art = new Part(), light = new Part(), print = new Part()
  floor(body,light,p,enclosed)
  frame(body,p,level,enclosed?'back':'cutaway')
  for (const s of sides) shutter(body,art,p,s*2.72,s,!enclosed)
  painting(body,print)
  if (!enclosed) return { shell:body.geometry(), view:art.geometry(), picture:print.geometry(), sun:shadeFloor(light) }

  ceiling(body,print,p)
  const front=new Part(), view=new Part()
  frame(front,p,level,'front')
  door(front,p)
  for (const s of sides) shutter(front,view,p,s*2.72,-s)
  const solid=[body.geometry(),front.geometry().rotateY(Math.PI)]
  const views=[art.geometry(),view.geometry().rotateY(Math.PI)]
  for (const s of sides) {
    const side=new Part(), outside=new Part()
    frame(side,p,level,'side')
    shutter(side,outside,p,0,s)
    const angle=-s*Math.PI/2
    solid.push(side.geometry().rotateY(angle).translate(s*1.5,0,0))
    views.push(outside.geometry().rotateY(angle).translate(s*1.5,0,0))
  }
  return { shell:mergeGeometries(solid), view:mergeGeometries(views), picture:print.geometry(), sun:shadeFloor(light) }
}

export function RoomShell({ level, theme, enclosed }: { level:number; theme:Theme; enclosed:boolean }) {
  const sky=useRef<MeshBasicMaterial>(null!)
  const rays=useRef<MeshBasicMaterial>(null!)
  useFrame(()=>{
    const night=houseNight()
    sky.current.color.setRGB(1-night*.96,1-night*.89,1-night*.68)
    rays.current.opacity=.1+.9*(1-night)*(1-weather.rain)
  })
  const room=useMemo(()=>buildRoom(palettes[theme],level,enclosed),[level,theme,enclosed])
  useEffect(() => () => Object.values(room).forEach(geometry => geometry.dispose()), [room])
  return <group name="Nhà gỗ">
    <mesh geometry={room.shell} receiveShadow><meshLambertMaterial vertexColors/></mesh>
    <mesh geometry={room.picture}><meshBasicMaterial vertexColors side={DoubleSide}/></mesh>
    <mesh geometry={room.view}><meshBasicMaterial ref={sky} vertexColors side={DoubleSide}/></mesh>
    <mesh geometry={room.sun}>
      <meshBasicMaterial ref={rays} vertexColors transparent side={DoubleSide} forceSinglePass depthWrite={false}/>
    </mesh>
  </group>
}
