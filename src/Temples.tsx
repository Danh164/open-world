import { useMemo } from 'react'
import { Detailed } from '@react-three/drei'
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Vector3 } from 'three'
import { Pagoda } from './Structures'

type P = [number, number, number]
const tau = Math.PI * 2
const gold = '#ffc94b', amber = '#de871d', light = '#ffe5a0'
const scarlet = '#a32720', dark = '#59241d', jade = '#156655'
const ivory = '#fff8e3', silk = '#f1e4ce', shadow = '#d2b899'
const sides = [-1, 1]

// Các công trình là diễn giải mỹ thuật cho trò chơi. Mỗi mức chi tiết dùng một lưới.
class Stonework {
  positions: number[] = []
  colors: number[] = []
  tint = new Color()
  far: boolean
  constructor(far: boolean) { this.far = far }

  face(hex: string, ...points: P[]) {
    const { r, g, b } = this.tint.set(hex)
    for (let i = 2; i < points.length; ++i) {
      this.positions.push(...points[0], ...points[i - 1], ...points[i])
      this.colors.push(r,g,b, r,g,b, r,g,b)
    }
  }

  link(hex: string, a: P[], b: P[]) {
    a.forEach((p, i) => {
      const j = (i + 1) % a.length
      this.face(hex, p, a[j], b[j], b[i])
    })
  }

  box(hex: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    const rim = (t: number): P[] => [[x-w/2,t,z-d/2],[x-w/2,t,z+d/2],[x+w/2,t,z+d/2],[x+w/2,t,z-d/2]]
    const a = rim(y-h/2), b = rim(y+h/2)
    this.link(hex, a, b)
    this.face(hex, ...a)
    this.face(hex, ...b)
  }

  rod(hex: string, a: P, b: P, r: number, end = r, n = 6) {
    const axis = new Vector3(...b).sub(new Vector3(...a)).normalize()
    const u = new Vector3(0, 0, 1)
    if (Math.abs(axis.z) > .92) u.set(1,0,0)
    u.cross(axis).normalize()
    const v = new Vector3().crossVectors(u, axis)
    const count = this.far ? Math.max(4, Math.ceil(n * .6)) : n
    const ring = (p: P, radius: number) => Array.from({ length: count }, (_, i) => {
      const t = tau*i/count
      return new Vector3(...p).addScaledVector(u, radius*Math.cos(t)).addScaledVector(v, radius*Math.sin(t)).toArray()
    })
    const start = ring(a,r), finish = ring(b,end)
    this.link(hex, start, finish)
    if (n > 6) {
      this.face(hex,...start)
      this.face(hex,...finish)
    }
  }

  oval(hex: string, x: number, y: number, z: number, rx: number, ry: number, rz: number, n = 10, angle = 0) {
    const count = this.far ? Math.max(5, Math.ceil(n * .55)) : n
    const rings = Math.ceil(count / 2)
    let prev: P[] = []
    for (let i = 0; i <= rings; i++) {
      const a = Math.PI*(i/rings - .5)
      const rim = Array.from({ length: count }, (_, j): P => {
        const b = tau*j/count, u = rx*Math.cos(a)*Math.cos(b), v = ry*Math.sin(a)
        return [x+u*Math.cos(angle)-v*Math.sin(angle), y+u*Math.sin(angle)+v*Math.cos(angle), z+rz*Math.cos(a)*Math.sin(b)]
      })
      if (i) this.link(hex, prev, rim)
      prev = rim
    }
  }

  build() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions,3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors,3))
    g.computeVertexNormals()
    return g
  }
}

function Monument({ create }: { create: (m: Stonework) => void }) {
  const geometry = useMemo(() => [false, true].map(far => {
    const m = new Stonework(far)
    create(m)
    return m.build()
  }), [create])
  return <Detailed distances={[0, 61]} hysteresis={0.1}>
    {geometry.map(g => <mesh geometry={g} key={g.uuid} castShadow receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide} />
    </mesh>)}
  </Detailed>
}

function pinnacle(m: Stonework, x: number, y: number, z: number, scale: number) {
  const outline = [[0,.29],[.22,.42],[.31,.23],[.67,.18],[.74,.26],[.86,.11],[1.02,.15],[1.8,.008]]
  outline.slice(1).forEach(([h,r], i) => {
    const [h0, r0] = outline[i]
    m.rod(i%2 ? amber : gold, [x,y+h0*scale,z],[x,y+h*scale,z], r0*scale,r*scale,8)
  })
}

// Hai tháp nhỏ đặt ngoài hành lang của tòa tháp chính.
function towers(m: Stonework) {
  m.box('#b09879', 2.57,-.58,0, 17.63,1.63,3)
  m.box('#f6d696', 2.57,.25,0, 17.73,.17,3.14)
  for (const x of [-5.15,10.43]) {
    m.box('#f1c989', x,.22,0, 2.82,.58,2.82)
    m.box('#ca8c4f', x,.56,0, 2.66,.19,2.66)
    for (let i=0; i<3; i++) {
      const y = .65 + 1.7*i, s = 1-i*.12
      m.box('#fff2ca', x,y+.8,0, 1.73*s,1.67,1.73*s)
      m.box(scarlet, x,y+.08,0, 1.96*s,.18,1.96*s)
      for (let k=0; k<4; k++) {
        const c = Math.round(Math.cos(k*tau/4)), d = Math.round(Math.sin(k*tau/4))
        const at = (u:number, h:number, r:number): P => [x+s*(u*c+r*d), y+h, s*(r*c-u*d)]
        m.rod(scarlet, at(.86,0,.86), at(.86,1.33,.86), .102*s)
        m.face(dark, at(-.3,.18,.88), at(.3,.18,.88), at(.3,.81,.88), at(0,1.02,.88), at(-.3,.81,.88))
        const tile = (t:number, v:number, f=0): P =>
          at(v*t*1.45, 1.29 + .68*(1-t)**2 + .24*t*t*v**4 + f, 1.45*t)
        const count = m.far ? 4 : 8
        for (let j=0;j<count;j++) {
          const a=j*2/count-1, b=(j+1)*2/count-1
          const hue = j%2 ? '#b83e23' : '#e46420'
          m.face(hue, tile(0,a),tile(.42,a),tile(.42,b))
          m.face(hue, tile(.42,a),tile(1,a),tile(1,b),tile(.42,b))
          m.face(gold, tile(1,a),tile(1,b),tile(1,b,-.12),tile(1,a,-.12))
        }
        m.rod(gold,tile(0,1),tile(.42,1),.065)
        m.rod(gold,tile(.42,1),tile(1,1),.062)
        m.rod(gold,tile(1,1),tile(1.02,1,.33),.086,.006)
      }
    }
    pinnacle(m,x,5.95,0,.81)
  }
}

export function VanLinh() {
  return <group><Pagoda /><Monument create={towers} /></group>
}

// Mái dốc nhiều lớp, diềm uốn và hoa văn cánh sen trên hai đầu hồi.
function khmerRoof(m: Stonework, w: number, d: number, y: number, rise: number, main: boolean) {
  const apex = y + rise
  for (const sign of sides) {
    const slope = (u: number,z: number, h=0): P =>
      [w*u*sign,y+rise*(1-u)**1.32+.23*u**5+h,z]
    const tiles = m.far ? 9 : 25
    for (let j=0; j<tiles; j++) {
      const a = d*(2*j/tiles-1), b = d*(2*(j+1)/tiles-1)
      const tint = j%2 ? '#e34b18' : '#f46c1d'
      for (let k=0; k<5; k++) {
        const u=k/5, v=(k+1)/5
        m.face(tint,slope(u,a),slope(v,a),slope(v,b),slope(u,b))
      }
    }
    m.box(gold,sign*w,y+.19,0,.17,.18,d*2+.1)
    m.box(scarlet,sign*(w-.16),y,0,.34,.26,d*2)
    m.box(gold,sign*(w-.18),y-.14,0,.4,.07,d*2)
    for (const end of sides) {
      const z=d*end
      const at = (u:number,h=0): P => slope(u,z,h)
      for (let i=0;i<8;i++) {
        const a=i/8, b=(i+1)/8
        m.face(main ? scarlet : '#952a16',at(a),at(b),[w*b*sign,y-.12,z],[w*a*sign,y-.12,z])
        m.rod(gold,at(a,.075),at(b,.075),.125)
        if (!m.far) {
          m.rod(amber,at(a,-.18),at(b,-.18),.068)
          const p = at(b,.09)
          m.rod(light,p,[p[0]+sign*.15,p[1]+.27,z],.079,.004)
        }
      }
      const tip: P = [sign*(w+.21),y+.71,z]
      m.rod(amber,at(1),tip,.18,.13)
      m.rod(gold,tip,[sign*(w+.18),y+1.18,z+.08*end],.15,.02)
    }
  }
  m.rod(amber,[0,apex,-d],[0,apex,d],.175)
  for (const end of sides) {
    const z = d*end
    m.box(gold,0,y+.02,z,w*2,.18,.18)
    if (!m.far) {
      const at = (x:number,h:number): P => [x, y+h, z+end*.027]
      const steps = main ? 12 : 16
      for (let k=-steps+1;k<steps;k++) {
        const x = w*k/steps
        m.face(amber,at(x-.13,.155),at(x,.253),at(x+.13,.155),at(x,.085))
      }
    }
    m.rod(gold,[0,apex,z],[0,apex+.72,z+end*.32],.18,.095)
    m.rod(light,[0,apex+.72,z+end*.32],[0,apex+1.17,z+end*.29],.106,.015)
    if (main) {
      const center = y + rise*.29
      const front = (x:number,h:number,depth=.035): P => [x,center+h,z+depth*end]
      const count = m.far ? 10 : 18
      for (let i=0; i<count; i++) {
        const a=tau*i/count
        const on = (b:number,r:number): P => front(Math.sin(b)*r,Math.cos(b)*r)
        const petal = Math.cos(a) > 0 ? 1.06 : .85
        m.face(gold,on(a-.17,.31),on(a,petal),on(a+.17,.31))
      }
      m.rod(gold,front(0,0),front(0,0,.13),.47,.42,16)
      m.rod(jade,front(0,0,.135),front(0,0,.18),.34,.32,16)
      m.rod(light,front(0,0,.19),front(0,0,.26),.21,.17,10)
      for (const s of sides) {
        for (let k=0;k<5;k++) {
          const x = s*(1.03+k*.44), dy = -.48 + k*.04
          m.face(gold,front(x-.22,dy),front(x,dy+.96-.14*k),front(x+.22,dy),front(x,dy-.2))
        }
      }
    }
  }
}

function hall(m: Stonework) {
  m.box('#b06034',0,-.55,0,13.1,2.27,7.74)
  m.box('#efb256',0,.48,0,13.22,.26,7.86)
  m.box('#ffe2a3',0,.73,0,13.28,.26,7.94)
  m.box('#ffe09b',0,2.77,0,9.6,3.84,5.12)
  for (let i=0;i<5;i++) {
    const h = .83-.158*i
    m.box('#d4a66e',0,h/2-.08,4.08+.286*i,3.44,h+.16,.3)
    m.box('#ffe1a6',0,h-.029,4.08+.286*i,3.48,.06,.33)
  }
  for (const s of sides) {
    m.rod(amber,[s*1.75,1.18,3.89],[s*1.75,.51,5.15],.134)
    m.rod(gold,[s*1.75,.51,5.15],[s*1.75,.96,5.21],.18,.113)
    m.rod(gold,[s*1.75,.96,5.21],[s*1.75,1.3,5.1],.12,.008)
    for (const x of [-5.86,-3.85,-1.86,1.86,3.85,5.86]) {
      const z = s*3.49
      m.box(amber,x,1.07,z,.56,.43,.56)
      m.rod('#fbe7ab',[x,1.22,z],[x,4.44,z],.212,.176,8)
      m.rod(gold,[x,1.28,z],[x,1.56,z],.31,.2,8)
      m.rod(gold,[x,4.01,z],[x,4.57,z],.2,.44,8)
      m.box(scarlet,x,4.54,z,.86,.14,.86)
      if (!m.far) {
        for (const h of [1.61,3.92,4.33]) m.rod(amber,[x,h,z],[x,h+.085,z],.238,.24,8)
        for (const d of sides) {
          m.rod(gold,[x,3.83,z],[x+.59*d,4.54,z],.083,.045)
        }
      }
    }
    for (const x of [-2.84,0,2.84]) {
      const z=s*2.64, r=x ? .58 : .96, h=x ? 2.48 : 2.84
      m.box(amber,x,.86+h/2,z,r*2+.25,h,.17)
      m.box(dark,x,.77+h/2,z+s*.1,r*2,h-.2,.14)
      m.box(scarlet,x,.74+h/2,z+s*.19,r*1.75,h-.38,.11)
      m.box(gold,x,.86+h/2,z+s*.26,.074,h-.34,.09)
      for (const sign of sides) {
        m.rod(gold,[x+sign*(r+.16),.86+h,z],[x,1.56+h,z],.094)
        m.face(gold,[x,1.5+h,z],[x+sign*(r+.08),.86+h,z],[x,.86+h,z])
        const at = (u:number,v:number): P => [x+sign*r*(.46+u),v,z+s*.263]
        if (!m.far) {
          m.face(amber,at(-.21,2.07),at(0,2.69),at(.21,2.07),at(0,1.45))
          m.rod(light,at(0,2.07),[x+sign*r*.46,2.07,z+s*.32],.07,.044)
        }
      }
    }
    for (const z of [-1.62,0,1.62]) {
      m.box(scarlet,s*4.84,2.58,z,.22,2.14,.92)
      m.box(gold,s*4.91,2.58,z,.2,2.35,.11)
      m.rod('#ffdf91',[s*5.86,.86,z],[s*5.86,4.64,z],.21,.18,8)
    }
  }
  m.box(jade,0,4.66,0,12.28,.33,7.58)
  m.box(gold,0,4.88,0,12.42,.14,7.64)
  khmerRoof(m,7.27,4.36,4.99,2.22,false)
  khmerRoof(m,5.93,4.61,5.86,2.56,false)
  khmerRoof(m,4.91,4.81,6.78,3.28,true)
  pinnacle(m,0,10.09,0,1.51)
}

export function KhmerTemple() { return <Monument create={hall} /> }

// Tòa sen hai lớp, mỗi cánh được nổi gân ở chính giữa.
function lotus(m: Stonework) {
  const profile: [number, number, string][] = [
    [-.8,4.39,shadow],[.12,4.5,'#c6a478'],[.25,4.56,'#efdcb8'],[.36,4.27,silk],
    [.47,4.27,'#bd925a'],[.67,3.84,silk],[1.5,3.51,'#edd3bd'],[1.68,3.81,ivory],[1.83,3.75,silk],
  ]
  for (let i=1; i<profile.length;i++) {
    const [y,r] = profile[i-1], [yy,rr,c] = profile[i]
    m.rod(c,[0,y,0],[0,yy,0],r,rr,32)
  }
  const count = m.far ? 16 : 26
  for (let j=0;j<count;j++) {
    for (let i=0;i<2;i++) {
      const a = tau*(j+i/2)/count
      const p = (u:number, y:number, r:number): P => [
        Math.sin(a + u*tau/count)*r, y, Math.cos(a + u*tau/count)*r,
      ]
      const low = i ? p(0,.57,4.37) : p(0,.6,3.92)
      const high = i ? p(0,1.14,3.86) : p(0,1.71,4)
      const mid = i ? p(0,.81,4.51) : p(0,1.19,4.19)
      for (const s of sides) {
        const end = i ? p(s*.66,.69,4.17) : p(s*.55,1.21,3.88)
        m.face(i ? '#e2bea5' : silk,low,end,mid)
        m.face(i ? '#f2d2b6' : ivory,high,mid,end)
      }
    }
  }
}

function maitreya(m: Stonework) {
  lotus(m)
  // Ép nếp áo vòng qua vai và đầu gối.
  m.oval(silk,0,4.4,-.43,2.61,2.55,1.93,20)
  m.oval(ivory,0,5.03,.19,1.91,1.56,1.21,18)
  m.oval(ivory,0,4.05,.58,2.16,1.89,1.64,22)
  m.oval(ivory,0,6.09,-.13,1.29,.93,1.06,16)
  for (const s of sides) {
    m.oval(silk,s*1.54,2.54,.45,2.07,1.05,1.87,18,-s*.1)
    m.oval('#ebdbc4',s*1.99,5.23,-.14,.91,1.42,1.02,14,s*.49)
    m.oval(silk,s*2.55,4.26,.37,.8,1.32,1.14,14,s*.3)
    m.oval('#e3d0b4',s*2.49,3.77,.93,.78,.76,.86,14)
    m.oval(ivory,s*1.78,5.28,.83,.38,1.44,.54,12,s*.22)
    m.oval(ivory,s*2.52,3.67,1.46,.59,.49,.64,14)
    m.oval(silk,s*2.54,3.56,1.77,.45,.21,.25,10,-s*.15)
    for (let i=0; i<4; i++) {
      m.oval(ivory,s*(2.23+i*.184),3.38+.046*Math.sin(i),1.88-.07*Math.abs(1-i),.135,.34,.2,8,-s*.2)
    }
    m.oval(ivory,s*2.11,3.64,1.81,.17,.36,.17,8,-s*.71)
  }
  m.oval('#e3d4b8',0,2.39,1.83,2.57,.57,.75,18)
  m.oval(ivory,-.19,2.74,2.1,1.65,.4,.55,14,.09)
  if (!m.far) {
    for (let i=0;i<3;i++) {
      for (let k=0;k<12;k++) {
        const fold = (t:number): P => [2.26*t,2.03+.145*i+.32*t*t,2.48-.28*t*t+.057*i]
        m.rod(silk,fold(k/6-1),fold((k+1)/6-1),.087)
      }
    }
  }

  // Chuỗi hạt nằm theo đường cong của vạt áo.
  for (let i=-11;i<=11;i++) {
    const a=i*Math.PI/22, x=1.49*Math.sin(a), c=Math.cos(a)
    m.oval(i%4 ? '#c9995f' : '#f0ba6a',x,6.22-1.88*c,.68+1.55*c,.151,.151,.151,8)
  }
  m.oval(amber,0,4.03,2.28,.19,.21,.18)
  m.rod('#dba457',[0,3.89,2.28],[0,3.43,2.19],.063,.195,8)

  // Khuôn mặt tròn, mi khép, nụ cười và dái tai dài.
  m.oval(ivory,0,7.39,-.12,1.36,1.38,1.28,26)
  m.oval(ivory,0,6.87,.08,1.28,.95,1.18,22)
  m.oval(ivory,0,6.31,.52,.85,.48,.65,16)
  for (const s of sides) {
    m.oval(ivory,s*.76,6.89,.79,.465,.434,.37,14)
    m.oval(ivory,s*1.32,6.96,-.035,.368,.76,.305,14,-s*.19)
    m.oval(shadow,s*1.42,7.02,.173,.17,.46,.12,10,-s*.24)
    m.oval(ivory,s*1.29,6.48,.072,.3,.42,.285,12)
    const eye = (t:number, h:number): P => [s*(.528+t*.272),7.256+h+.087*(1-t*t),1.078-.124*t-.034*t*t-.048*h]
    for (let i=0;i<6;i++) {
      const a=i/3-1, b=(i+1)/3-1
      m.rod('#917558',eye(a,0),eye(b,0),.036,.033)
      m.rod('#c1a584',eye(a,.22),eye(b,.22),.052,.047)
    }
  }
  m.oval(ivory,0,7.1,1.097,.213,.398,.228,12)
  m.oval(ivory,0,6.975,1.217,.284,.195,.191,14)
  for (let i=0;i<12;i++) {
    const arc = (t:number,h:number): P => [.614*t,6.56+.214*t*t+h,1.224-.104*t*t]
    const a=i/6-1, b=(i+1)/6-1
    m.rod('#9a745d',arc(a,0),arc(b,0),.062,.062)
    m.rod('#f1dac1',arc(a,-.08),arc(b,-.08),.059,.059)
  }
}

export function Maitreya() { return <Monument create={maitreya} /> }
