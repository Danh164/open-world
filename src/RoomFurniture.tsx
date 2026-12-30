import { BufferAttribute, CircleGeometry, IcosahedronGeometry, type BufferGeometry } from 'three'
import { Part } from './Traveler'

type Point = [number, number, number]
const sides = [-1, 1], tau = 2 * Math.PI
const teak = '#984526', edge = '#653323', honey = '#cd7436', shade = '#431f1d'
const gold = '#ffbe55', cream = '#fff0cc', indigo = '#214461', jade = '#167f79', red = '#ca4936'

// Gỗ, đệm và men gốm đều dùng các tiết diện tô màu trong cùng lưới.
function feet(p: Part, x: number, z: number, h: number, w = .1) {
  for (const a of sides) for (const b of sides) {
    p.box(edge,[a*x,h/2,b*z],[w*.83,h,w*.83])
    p.box(teak,[a*x,h*.72,b*z],[w,h*.56,w])
    p.box(honey,[a*x,.063,b*z],[w*.95,.036,w*.95])
  }
}

function cushion(p: Part, color: string, [x,y,z]: Point, w: number, h: number, d: number) {
  p.loft(color,[
    [y,w*.44,d*.44,z,x], [y+h*.28,w/2,d/2,z,x],
    [y+h*.7,w/2,d/2,z,x], [y+h,w*.43,d*.43,z,x],
  ],16,.3)
}

function ceramic(p: Part, color: string, [x,y,z]: Point, profile: [number,number][]) {
  p.loft(color,profile.map(([h,r])=>[y+h,r,r,z,x]),12)
}

// Hoa văn hình thoi dệt trên mặt vải, theo thứ tự lớp từ nền đến chỉ nổi.
function diamond(p: Part, color: string, x: number, y: number, z: number, w: number, d: number) {
  p.quad(color,[x-w,y,z],[x,y,z+d],[x+w,y,z],[x,y,z-d])
}

function rug(p: Part) {
  p.box('#94382c',[0,.006,0],[2.78,.006,1.94])
  const stripe = (c:string,x:number,z:number,w:number,d:number,y=.01) =>
    p.quad(c,[x-w,y,z+d],[x+w,y,z+d],[x+w,y,z-d],[x-w,y,z-d])
  stripe(red,0,0,1.154,.721)
  for (const s of sides) {
    for (let i=-16; i<=16; i++) stripe(i%3 ? '#ffce81' : cream,1.43*s,i*.057,.058,.019)
    stripe(gold,1.339*s,0,.018,.965)
    stripe(gold,0,.91*s,1.32,.017)
    stripe(indigo,1.205*s,0,.051,.86)
    stripe(indigo,0,.769*s,1.154,.048)
    for (let i=-7;i<=7;i++) diamond(p,cream,.155*i,.012,.769*s,.053,.045)
    for (let i=-5;i<=5;i++) diamond(p,gold,1.205*s,.012,.15*i,.041,.053)
    for (const j of sides) diamond(p,'#f99746',.82*s,.012,.51*j,.19,.106)
  }
  for (const i of [-1,0,1]) {
    const x=i*.77, k=i===0 ? 1 : .68
    diamond(p,'#a73329',x,.011,0,.51*k,.68*k)
    diamond(p,gold,x,.012,0,.465*k,.63*k)
    diamond(p,indigo,x,.013,0,.376*k,.49*k)
    diamond(p,'#44a197',x,.014,0,.29*k,.37*k)
    diamond(p,cream,x,.015,0,.13*k,.17*k)
  }
}

function bed(p: Part) {
  feet(p,.864,1.09,.43,.144)
  p.box(teak,[0,.34,0],[1.9,.225,2.34])
  p.box(honey,[0,.42,0],[1.94,.055,2.37])
  p.box(edge,[0,.68,-1.122],[1.87,.86,.114])
  p.box(teak,[0,.83,-1.055],[1.69,.43,.038])
  for (let i=-6; i<=6; i++) p.box(honey,[i*.121,.865,-1.029],[.077,.318,.021])
  p.box(honey,[0,1.114,-1.115],[1.944,.074,.148])
  cushion(p,'#ffe7ad',[0,.433,.029],1.878,.216,2.125)
  for (const s of sides) {
    p.box(teak,[s*.889,.746,-1.109],[.115,.945,.153])
    p.oval(honey,[s*.889,1.233,-1.109],[.079,.071,.08])
    cushion(p,cream,[s*.425,.633,-.75],.805,.186,.434)
    p.box('#efaf63',[s*.666,.82,-.75],[.04,.006,.358])
  }
  cushion(p,indigo,[0,.568,.315],1.966,.131,1.591)
  cushion(p,jade,[0,.624,.323],1.93,.092,1.5)
  cushion(p,'#62b2a4',[0,.696,-.383],1.935,.064,.187)
  for (const z of [-.174,.83]) {
    p.box('#acd8bb',[0,.717,z],[1.735,.006,.033])
    p.box(gold,[0,.718,z+.06],[1.735,.006,.019])
  }
  for (let i=-2; i<=2; i++) {
    const z=i%2 ? .522 : .24
    diamond(p,indigo,i*.321,.719,z,.203,.291)
    diamond(p,'#77cab4',i*.321,.72,z,.149,.211)
    diamond(p,cream,i*.321,.721,z,.063,.097)
  }
  // Vạt chăn buông ở cuối giường.
  p.box(indigo,[0,.481,1.119],[1.894,.371,.076])
  p.box('#59b6ad',[0,.39,1.158],[1.886,.036,.009])
  for (let i=-11;i<=11;i++) p.box(gold,[i*.078,.302,1.142],[.024,.112,.026])
}

function wardrobe(p: Part) {
  feet(p,.608,.359,.213,.135)
  p.box(edge,[0,1.092,0],[1.321,1.967,.818])
  p.box(teak,[0,.226,0],[1.396,.145,.877])
  p.box(honey,[0,.29,0],[1.419,.043,.889])
  p.box(teak,[0,2.05,0],[1.41,.108,.882])
  p.box(honey,[0,2.126,0],[1.465,.071,.924])
  for (const s of sides) {
    const x=s*.309
    p.box(teak,[s*.661,1.146,0],[.048,1.619,.697])
    p.box('#b15a2a',[x,1.145,.42],[.59,1.61,.045])
    p.box(edge,[x,.554,.448],[.494,.325,.018])
    p.box(teak,[x,.554,.459],[.434,.268,.018])
    p.box(edge,[x,1.34,.448],[.49,1.087,.018])
    for (let i=0;i<12;i++) p.box(i%2 ? honey : '#c0652d',[x,.864+i*.087,.46],[.456,.066,.033])
    p.box(shade,[s*.054,1.052,.457],[.063,.254,.038])
    p.box(gold,[s*.054,1.052,.481],[.031,.172,.018])
    p.box(honey,[s*.649,1.145,.417],[.044,1.63,.047])
  }
}

const covers = [indigo,red,'#e49736',jade,'#7a3943','#579b96']
function stack(p: Part, x: number, y: number, z: number) {
  for (let i=0;i<3;i++) {
    const w=.423-.038*i
    p.box(covers[i],[x+i*.026,y+i*.082+.041,z],[w,.082,.313])
    p.box(cream,[x+i*.026,y+i*.082+.041,z+.158],[w-.052,.047,.006])
  }
}

function shelf(p: Part) {
  p.box(shade,[0,.781,-.192],[1.342,1.472,.055])
  for (const s of sides) p.box(teak,[s*.671,.78,0],[.075,1.56,.422])
  for (const y of [.104,.581,1.048,1.524]) {
    p.box(teak,[0,y,0],[1.45,.073,.447])
    p.box(honey,[0,y+.023,.223],[1.45,.028,.018])
  }
  for (const [x,y,n] of [[-.547,.142,5],[.072,.618,5],[-.55,1.085,7]]) {
    for (let i=0;i<n;i++) {
      const h=.268+((i*7+n)%5)*.029, c=covers[(i+n)%6]
      p.box(c,[x+i*.117,y+h/2,.023],[.106,h,.274])
      p.box(i%2 ? cream : gold,[x+i*.117,y+h-.063,.161],[.095,.032,.006])
    }
  }
  stack(p,.322,.142,.011)
  for (const [x,y] of [[-.29,.618],[.415,1.085]]) {
    ceramic(p,cream,[x,y,0],[[0,.092],[.14,.147],[.245,.062],[.309,.077]])
    ceramic(p,jade,[x,y,0],[[.096,.138],[.142,.151],[.175,.126]])
    ceramic(p,indigo,[x,y,0],[[.302,.079],[.334,.083]])
  }
}

function bench(p: Part) {
  feet(p,.831,.344,.382,.12)
  p.box(teak,[0,.359,0],[1.871,.159,.845])
  p.box(honey,[0,.376,.429],[1.84,.039,.018])
  p.box(edge,[0,.682,-.364],[1.817,.532,.108])
  for (let i=-7;i<=7;i++) p.box(teak,[i*.11,.807,-.307],[.083,.242,.023])
  p.box(honey,[0,.972,-.364],[1.907,.079,.147])
  cushion(p,'#719043',[0,.425,.055],1.672,.161,.721)
  cushion(p,'#9fbf60',[0,.551,-.195],1.66,.314,.224)
  for (const s of sides) {
    p.box(edge,[s*.872,.567,.344],[.093,.32,.106])
    p.box(honey,[s*.872,.741,0],[.16,.067,.861])
    cushion(p,s===1 ? '#f18a43' : '#ffd081',[s*.566,.575,.008],.372,.337,.227)
    p.oval(red,[s*.566,.736,.122],[.044,.033,.014])
  }
}

function tea(p: Part) {
  feet(p,.575,.334,.362)
  p.box(edge,[0,.322,0],[1.244,.103,.776])
  p.box(teak,[0,.407,0],[1.417,.091,.902])
  p.box(honey,[0,.459,0],[1.451,.025,.935])
  p.box(teak,[0,.473,0],[1.356,.009,.848])
  p.box(edge,[0,.494,0],[.966,.033,.656])
  p.box('#d39346',[0,.514,0],[.915,.018,.605])
  const glaze='#92dbbf'
  ceramic(p,glaze,[0,.523,-.069],[[0,.115],[.105,.168],[.191,.124],[.207,.072]])
  ceramic(p,jade,[0,.523,-.069],[[.192,.104],[.232,.048]])
  p.oval(gold,[0,.766,-.069],[.036,.026,.036])
  p.rod(glaze,[.108,.592,-.069],[.258,.723,-.069],.036)
  for (let i=0;i<7;i++) {
    const at=(a:number): Point=>[-.117-.111*Math.sin(a),.635+.072*Math.cos(a),-.069]
    p.rod(jade,at(i*Math.PI/7),at((i+1)*Math.PI/7),.018)
  }
  for (const x of [-.308,0,.308]) {
    const pos:Point=[x,.523,.166]
    ceramic(p,cream,pos,[[0,.089],[.022,.109],[.029,.08]])
    ceramic(p,glaze,pos,[[.022,.047],[.106,.077]])
    ceramic(p,'#9c4923',pos,[[.106,.059],[.11,.06]])
  }
}

function stool(p: Part) {
  feet(p,.126,.126,.392,.071)
  for (const s of sides) {
    p.box(teak,[s*.126,.151,0],[.033,.033,.265])
    p.box(teak,[0,.151,s*.126],[.265,.033,.033])
  }
  ceramic(p,teak,[0,0,0],[[.355,.196],[.394,.228],[.437,.228]])
  ceramic(p,honey,[0,0,0],[[.437,.227],[.452,.212]])
  ceramic(p,'#e6ac56',[0,0,0],[[.452,.176],[.456,.176]])
}

function plant(p: Part) {
  ceramic(p,cream,[0,0,0],[[0,.18],[.092,.222],[.4,.265],[.495,.247]])
  ceramic(p,indigo,[0,0,0],[[.089,.225],[.136,.233]])
  ceramic(p,jade,[0,0,0],[[.301,.258],[.358,.264]])
  ceramic(p,indigo,[0,0,0],[[.474,.278],[.529,.278]])
  ceramic(p,shade,[0,0,0],[[.529,.235],[.531,.235]])
  // Lá gấp theo gân giữa, mọc xoắn ốc để tán vẫn rõ khi nhìn từ trên.
  for (let i=0;i<14;i++) {
    const a=i*2.4, c=Math.cos(a), s=Math.sin(a)
    const point=(r:number,h:number,w=0):Point=>[r*c-w*s,h,r*s+w*c]
    const r=.483-i*.018, y=.758+i*.042, w=.113-i*.003
    const stem=point(r*.29,y-.177), mid=point(r*.78,y), tip=point(r,y-.156+i*.019)
    p.rod('#477c36',point(.056,.525),stem,.014)
    for (const side of sides) {
      const tint=side>0 ? ['#519248','#8fba43','#42954d'] : ['#196648','#5e972e','#278051']
      const left=point(r*.52,y-.056,w*side), right=point(r*.83,y-.044,w*.92*side)
      if (side>0) p.quad(tint[i%3],stem,left,right,mid)
      else p.quad(tint[i%3],stem,mid,right,left)
      if (side>0) p.quad(tint[i%3],mid,right,tip,mid)
      else p.quad(tint[i%3],mid,tip,right,mid)
    }
  }
}

function flower(p: Part) {
  ceramic(p,'#39a5a0',[0,0,0],[[0,.106],[.162,.143],[.304,.059],[.356,.07]])
  ceramic(p,cream,[0,0,0],[[.132,.139],[.16,.146],[.185,.133]])
  ceramic(p,indigo,[0,0,0],[[.345,.078],[.373,.078]])
  for (let i=0;i<7;i++) {
    const a=i*tau/6, r=i===6 ? 0 : .144, y=i===6 ? .713 : .574+.067*(i%2)
    const x=r*Math.cos(a), z=r*Math.sin(a)
    p.rod('#398343',[0,.326,0],[x,y,z],.008,5)
    p.oval('#6ba53e',[x,y-.128,z],[.083,.028,.048],5)
    for (let j=0;j<5;j++) {
      const b=j*tau/5
      p.add(['#ff6782','#ed5930','#ffa733'][i%3],new IcosahedronGeometry(.042),
        [x+.043*Math.cos(b),y,z+.043*Math.sin(b)])
    }
    p.oval('#ffda62',[x,y+.037,z],[.032,.029,.032],5)
  }
}

function lamp(p: Part) {
  ceramic(p,edge,[0,0,0],[[0,.203],[.069,.203],[.118,.106]])
  ceramic(p,teak,[0,0,0],[[.113,.094],[.241,.05],[.848,.035],[.949,.109]])
  ceramic(p,gold,[0,0,0],[[.814,.058],[.87,.058]])
  ceramic(p,red,[0,0,0],[[.916,.12],[1.08,.229],[1.364,.229],[1.512,.12]])
  ceramic(p,'#ff942f',[0,0,0],[[.993,.179],[1.109,.238],[1.339,.238],[1.455,.176]])
  ceramic(p,'#ffe084',[0,0,0],[[1.086,.231],[1.159,.241],[1.282,.241],[1.367,.231]])
  for (let i=0;i<8;i++) {
    const a=tau*(i+.5)/8, pt=(r:number,y:number):Point=>[r*Math.cos(a),y,r*Math.sin(a)]
    p.rod('#cb4b24',pt(.122,.92),pt(.24,1.095),.012)
    p.rod('#cb4b24',pt(.24,1.095),pt(.24,1.343),.012)
    p.rod('#cb4b24',pt(.24,1.343),pt(.122,1.514),.012)
    if (i%2) p.rod(red,pt(.134,.954),pt(.134,.727),.017)
  }
  ceramic(p,teak,[0,0,0],[[1.494,.144],[1.551,.144],[1.574,.083]])
  p.oval(gold,[0,1.598,0],[.046,.055,.046])
}

function desk(p: Part) {
  feet(p,.829,.342,.756,.126)
  p.box(edge,[0,.666,0],[1.755,.18,.747])
  for (const s of sides) {
    p.box(teak,[s*.414,.664,.381],[.788,.144,.043])
    p.rod(gold,[s*.414,.664,.396],[s*.414,.664,.441],.033)
    p.box(teak,[s*.829,.192,0],[.073,.076,.702])
  }
  p.box(teak,[0,.778,0],[1.928,.086,.936])
  p.box(honey,[0,.781,.469],[1.917,.025,.005])
  p.box('#ae5b30',[0,.821,0],[1.845,.014,.846])
  stack(p,-.612,.828,-.134)
  // Sổ tay mở, bút gác chéo trên trang.
  p.box(indigo,[0,.845,.115],[.643,.032,.477])
  for (const s of sides) {
    p.box(cream,[s*.153,.873,.115],[.296,.029,.424])
    for (let i=0;i<5;i++) p.box('#ae8762',[s*.15,.889,-.039+i*.054],[.17+.025*(i%3),.004,.01])
  }
  p.rod(red,[.108,.905,.25],[.311,.905,-.044],.011)
  const pot:Point=[.672,.828,-.172]
  ceramic(p,jade,pot,[[0,.087],[.194,.098]])
  ceramic(p,gold,pot,[[.163,.098],[.186,.101]])
  for (let i=-1;i<=1;i++) p.rod(covers[i+1],[.672,.954,-.172],[.672+i*.107,1.18-.041*i,-.147],.016)
}

function radio(p: Part) {
  feet(p,.371,.14,.224,.081)
  p.box(edge,[0,.296,0],[.857,.326,.376])
  p.box(teak,[0,.303,.194],[.768,.253,.03])
  p.box(honey,[0,.482,0],[.951,.067,.456])
  for (const s of sides) {
    p.rod(gold,[s*.165,.3,.205],[s*.165,.3,.235],.026)
    p.box(shade,[s*.252,1.038,0],[.044,.131,.059])
  }
  p.box(edge,[0,1.113,0],[.541,.049,.059])
  p.box(teak,[0,.772,0],[.826,.513,.342])
  p.box('#f4b362',[0,.772,.17],[.766,.436,.034])
  p.box(shade,[-.142,.772,.196],[.417,.349,.026])
  for (let i=0;i<9;i++) p.box('#ce8349',[-.142,.615+.039*i,.212],[.413,.017,.008])
  p.box(edge,[.216,.854,.196],[.241,.132,.022])
  p.box('#a9e1c3',[.216,.854,.208],[.211,.081,.006])
  p.box(red,[.258,.854,.214],[.019,.083,.005])
  for (const x of [.144,.284]) {
    p.rod(shade,[x,.679,.19],[x,.679,.226],.054,10)
    p.rod(cream,[x,.679,.226],[x,.679,.234],.037,10)
  }
}

function contact(w: number, d: number, round: boolean) {
  const g = new CircleGeometry(1,24), pos = g.getAttribute('position')
  const colors = new Float32Array(pos.count*4)
  colors[3] = .52
  const profile=(v:number)=>round ? v : Math.sign(v)*Math.abs(v)**.32
  for (let i=1;i<pos.count;i++) {
    const a=tau*(i-.5)/24
    pos.setXYZ(i,w*profile(Math.cos(a)),0,-d*profile(Math.sin(a)))
  }
  g.setAttribute('color',new BufferAttribute(colors,4))
  return g
}

const builders: Record<string,(p:Part)=>void> = {bed,wardrobe,shelf,bench,tea,stool,plant,flower,lamp,desk,rug,radio}
const models = new Map<string,{body:BufferGeometry;shadow?:CircleGeometry}>()

// Lưới tĩnh dùng chung cho cả đồ đã đặt và đồ đang kéo trên sàn.
export function RoomFurniture({kind}:{kind:string}) {
  let model = models.get(kind)
  if (!model) {
    const p = new Part()
    builders[kind](p)
    const body = p.geometry()
    body.computeBoundingBox()
    const {x,z} = body.boundingBox!.max
    const round = ['plant','flower','lamp','stool'].includes(kind)
    const radius = kind==='plant' ? .36 : x
    model = {body,shadow:kind==='rug' ? undefined : contact(radius,round ? radius : z,round)}
    models.set(kind,model)
  }
  return <>
    <mesh geometry={model.body}>
      <meshLambertMaterial vertexColors />
    </mesh>
    {model.shadow && <mesh geometry={model.shadow} position-y={.019} raycast={()=>{}}>
      <meshBasicMaterial vertexColors transparent depthWrite={false} />
    </mesh>}
  </>
}
