import { bridgeX, goal, khmer, pathX, peaks, start, statue, tower } from './terrain.ts'
import { farmPlaces, farmSites, inFarm } from './homestead.ts'
import { allSites } from './harvest.ts'
import { inVillage, marketEntry } from './village.ts'

export type Point = { x: number; z: number }
export type Place = Point & {
  id: string
  name: string
  alias: string
  kind: 'peak' | 'temple' | 'water' | 'field' | 'forest' | 'view' | 'market' | 'garden' | 'farm'
  approach: Point
  look?: Point
}
export const distance = (a: Point,b: Point) => Math.hypot(a.x-b.x, a.z-b.z)
const at = (x:number,z:number) => ({ x,z })
const footholds = [
  at(3,-43), at(-193,-53), at(-134,201), at(-223,76), at(15,210), at(201,146), at(207,-141),
]
export const places: Place[] = [
  ...peaks.map((peak,i) => ({ ...peak, kind: 'peak' as const, approach:footholds[i] })),
  { ...goal, id:'view', name:'Điểm ngắm cảnh', alias:'Đường lên núi Cấm', kind:'view', approach:start },
  { id:'vanlinh', name:'Chùa Vạn Linh', alias:'Núi Cấm', kind:'temple', x:-14, z:-57, approach:at(1,-48), look:tower },
  { id:'dilac', name:'Tượng Phật Di Lặc', alias:'Núi Cấm', kind:'temple', x:statue.x,z:-50, approach:at(-19,-51), look:statue },
  { id:'tapa', name:'Hồ Tà Pạ', alias:'Bờ hồ', kind:'water', x:-61,z:141, approach:at(-58,146), look:at(-107,138) },
  { id:'khmer', name:'Chùa Khmer', alias:'Gần hồ Tà Pạ', kind:'temple', x:khmer.x,z:147, approach:at(-36,159), look:khmer },
  { id:'rice', name:'Đồng lúa', alias:'Hàng thốt nốt', kind:'field', x:84,z:147, approach:at(62,147) },
  { id:'trasu', name:'Rừng tràm Trà Sư', alias:'Cầu gỗ', kind:'forest', x:bridgeX(-4),z:-4, approach:at(bridgeX(9),9) },
  { id:'market', name:'Chợ quê', alias:'Đường làng · 05:00–18:00', kind:'market', x:88,z:45, approach:marketEntry },
]
export const placeById = Object.fromEntries([...places,...allSites,...farmPlaces].map(p => [p.id,p])) as Record<string, Place>
export const deck = Array.from({ length:73 }, (_,i) => at(bridgeX(-76+i*2),-76+i*2))
const road = (...points: [number, number][]) => points.map(([x,z]) => at(x,z))
// Các nhánh gặp nhau tại đúng một nút chung. Đường lên núi Cấm giữ đường cong cũ.
export const trails: Point[][] = [
  Array.from({ length:162 }, (_,i) => at(pathX(i-57),i-57)),
  road([-10,-57],[-14,-57],[-19,-51],[-32,-50],[-46,-48],[-57,-39],[-72,-34],[-91,-43],[-112,-43],
    [-126,-54],[-141,-62],[-162,-63],[-180,-55],[-193,-53],[-209,-60]),
  road([5,-39],[21,-51],[24,-69],[46,-79],[74,-78],[95,-89],[113,-116],[143,-126],[162,-144],[193,-155]),
  road([-209,-60],[-219,-40],[-216,-13],[-232,5],[-232,34],[-243,53],[-238,76]),
  road([-238,76],[-223,76],[-197,69],[-169,74],[-154,89],[-135,89],[-119,81],[-86,75],[-65,88],[-42,91],[-13,104]),
  road([-238,76],[-230,102],[-200,116],[-194,140],[-178,168],[-175,183],[-151,201]),
  road([-151,201],[-134,201],[-110,186],[-79,181],[-60,166],[-58,146],[-61,141]),
  road([-58,146],[-39,147],[-23,147],[-9,147],[20,147],[84,147],[152,147],[166,140],[185,140],[201,146],[218,146]),
  road([-13,104],[-9,119],[-12,135],[-9,147],[-17,164],[-10,181],[7,192],[15,210],[20,226]),
  road([20,226],[43,217],[74,221],[104,202],[128,201],[155,185],[166,165],[166,140]),
  road([193,-155],[207,-141],[214,-117],[205,-93],[deck[0].x,-76]),
  deck,
  road([deck[72].x,68],[193,83],[178,88],[164,108],[166,140]),
  road([8,62],[31,71],[49,58],[75.5,58],[88,58],[99,58],[128,58],[142,76],[152,87],[178,88]),
  road([88,58],[88,45],[88,39.45],[88,38]),
  road([75.5,58],[74,62],[74,74],[74,83],[74,96],[79,96],[89,96],[99,96]),
  road([89,96],[89,90.8]),
  road([88,45],[84,44.5],[75.5,44.5],[75.5,34],[71.3,34]),
  road([75.5,44.5],[75.5,58]),
  road([88,45],[92,44.5],[99,44.5],[105.3,44.5],[105.3,41],[111,38],[117.6,41]),
  road([99,44.5],[99,58]),
  road([104.4,34.9],[111,38],[117.6,34]),
  road([111,38],[111,35.1]),
  road([-209,-60],[-197,-83],[-185,-116],[-169,-148],[-144,-161],[-118,-161],[-89,-174],[-53,-158],
    [-24,-162],[11,-143],[47,-152],[86,-138],[113,-116]),
  road([-39,147],[-36,159],[-17,164]),
]

// Đồ thị đường đi dùng chung cho bản đồ, chỉ hướng và bố trí cây.
type Node = Point & { links: Map<Node,number> }
const graph = new Map<string,Node>()
const buckets = new Map<number, [Point,Point][]>()
function node(p:Point) {
  const key = p.x.toFixed(3) + '/' + p.z.toFixed(3)
  let n = graph.get(key)
  if (!n) {
    n = { ...p, links:new Map() }
    graph.set(key,n)
  }
  return n
}
for (const line of trails) {
  let prev = node(line[0])
  for (let i=1;i<line.length;i++) {
    const a = line[i-1], b = line[i]
    const count = Math.ceil(distance(a,b)/3)
    for (let k=1;k<=count;k++) {
      const n = node(at(a.x+(b.x-a.x)*k/count,a.z+(b.z-a.z)*k/count))
      const length = distance(prev,n)
      prev.links.set(n,length)
      n.links.set(prev,length)
      prev = n
    }
    for (let x=Math.floor((Math.min(a.x,b.x)-10)/12);x<=Math.floor((Math.max(a.x,b.x)+10)/12);x++) {
      for (let z=Math.floor((Math.min(a.z,b.z)-10)/12);z<=Math.floor((Math.max(a.z,b.z)+10)/12);z++) {
        const index = x*100+z
        const bucket = buckets.get(index) ?? []
        bucket.push([a,b])
        buckets.set(index,bucket)
      }
    }
  }
}

export function trailDistance(x:number,z:number) {
  let best = 100
  const segments = buckets.get(Math.floor(x/12)*100 + Math.floor(z/12))
  if (!segments) return 10
  for (const [a,b] of segments) {
    const dx = b.x-a.x, dz = b.z-a.z
    const t = Math.min(1,Math.max(0, ((x-a.x)*dx + (z-a.z)*dz)/(dx*dx+dz*dz)))
    best = Math.min(best,(x-a.x-t*dx)**2+(z-a.z-t*dz)**2)
  }
  return Math.sqrt(best)
}

function nearest(point:Point) {
  let closest = Infinity, result!: Node
  for (const n of graph.values()) {
    const d = distance(point,n)
    if (d < closest) { closest = d; result = n }
  }
  return result
}

export function routeTo(from: Point, to: Point): Point[] {
  const root = nearest(from), end = nearest(to)
  const scores = new Map<Node,number>([[root,0]])
  const incoming = new Map<Node,Node>()
  const todo = new Set([root])
  while (todo.size) {
    let best!: Node, min = Infinity
    for (const n of todo) {
      const cost = scores.get(n)! + distance(n,end)
      if (cost < min) { best = n; min = cost }
    }
    if (best === end) {
      const path: Point[] = [to]
      for (let n: Node|undefined = end; n; n = incoming.get(n)) path.push(at(n.x,n.z))
      return path.reverse()
    }
    todo.delete(best)
    for (const [n,weight] of best.links) {
      const d = scores.get(best)! + weight
      if (d >= (scores.get(n) ?? Infinity)) continue
      scores.set(n,d)
      incoming.set(n,best)
      todo.add(n)
    }
  }
  return []
}

export function areaAt(p:Point) {
  if (inFarm(p.x,p.z)) return farmSites.home
  if (inVillage(p.x,p.z)) {
    if (p.x<=76 && p.z<=44) return placeById['garden-fish']
    if (p.x>=99 && p.z<=45) return placeById['garden-stove']
    return placeById.market
  }
  if (p.x>15 && p.x<156 && p.z>112 && p.z<182) return placeById.rice
  if (Math.hypot((p.x-203)/65,(p.z+4)/74)<1) return placeById.trasu
  if (p.x>-54 && distance(p,khmer)<26) return placeById.khmer
  if (distance(p,statue)<12) return placeById.dilac
  if (distance(p,tower)<11 && distance(p,peaks[0])>2.85) return placeById.vanlinh
  if (Math.hypot((p.x+102)/50,(p.z-138)/38)<1) return placeById.tapa
  let closest = places[0], best = Infinity
  for (let i=0;i<peaks.length;i++) {
    const d = distance(p,peaks[i])
    if (d<best) { closest=places[i]; best=d }
  }
  return closest
}

export function clearingAt(x:number,z:number) {
  if (inVillage(x,z)) return true
  if (x>14 && x<159 && z>111 && z<183) return true
  if (x>131 && x<275 && z>-78 && z<69 && Math.hypot((x-203)/72,(z+4)/74)<1) return true
  if (x<-58 && x>-160 && z>97 && z<176 && Math.hypot((x+102)/47,(z-138)/32)<1) return true
  if (Math.abs(x+39)<14 && Math.abs(z-136)<13) return true
  if (x>-41 && x<3 && z>-76 && z<-46) return true
  for (const p of peaks) if ((x-p.x)**2+(z-p.z)**2 < 115) return true
  return false
}
