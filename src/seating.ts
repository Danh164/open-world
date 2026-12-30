import { center, cols, rows, walkable, type Piece, type Point } from './decor.ts'

export function canSit(p:Piece) {
  return p.kind==='bench' || p.kind==='stool' || p.kind==='bed'
}

export type Seat={
  piece:Piece
  spot:Point
  approach:Point
  yaw:number
  height:number
}
export type SeatRoute={seat:Seat;path:Point[]}
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.z-b.z)

// Tính từ tâm món theo hướng mặt trước của mô hình, kể cả khi đã xoay trên lưới.
export function seatOptions(piece:Piece,pieces:Piece[]) {
  const options:Seat[]=[]
  const c=center(piece)
  function add(turn:number,offset:number,front:number,height:number) {
    const angle=(piece.turn+turn)*Math.PI/2
    const dx=-Math.round(Math.sin(angle)), dz=Math.round(Math.cos(angle))
    const at=(d:number)=>({x:c.x+dx*d,z:c.z+dz*d})
    const approach=at(front)
    if (!walkable(approach.x,approach.z,pieces)) return
    // Chừa khoảng trống trước đầu gối và mũi giày.
    const feet=at(offset+.53)
    if (!walkable(feet.x,feet.z,pieces.filter(p=>p.id!==piece.id))) return
    options.push({piece,spot:at(offset),approach,yaw:Math.atan2(-dx,-dz),height})
  }
  if (piece.kind==='bench') add(0,.255,.795,.586)
  if (piece.kind==='stool') {
    for (const side of [0,1,3,2]) add(side,.065,.55,.456)
  }
  if (piece.kind==='bed') {
    add(0,.94,1.55,.716)
    add(1,.82,1.30,.716)
    add(3,.82,1.30,.716)
  }
  return options
}

function clearLine(a:Point,b:Point,pieces:Piece[]) {
  const steps=Math.ceil(distance(a,b)/.05)
  for (let i=1;i<=steps;i++) {
    if (!walkable(a.x+(b.x-a.x)*i/steps,a.z+(b.z-a.z)*i/steps,pieces)) return false
  }
  return true
}

// Chỉ tìm đường khi có yêu cầu ngồi. Nếu bàn, tủ chắn đường thẳng, tìm lối
// vòng trên lưới 25 cm rồi bỏ các điểm trung gian không cần thiết.
function pathTo(start:Point,end:Point,pieces:Piece[]):Point[]|null {
  if (clearLine(start,end,pieces)) return [end]
  const width=2*cols+1
  const key=({x,z}:Point)=>(x*4+cols)+(z*4+rows)*width
  const queue:Point[]=[]
  const parent=new Map<number,Point>()
  function visit(p:Point,from:Point) {
    if (parent.has(key(p)) || !walkable(p.x,p.z,pieces) || !clearLine(from,p,pieces)) return
    parent.set(key(p),from)
    queue.push(p)
  }
  for (const x of [Math.floor(start.x*4),Math.ceil(start.x*4)]) {
    for (const z of [Math.floor(start.z*4),Math.ceil(start.z*4)]) visit({x:x/4,z:z/4},start)
  }
  for (let i=0;i<queue.length;i++) {
    const p=queue[i]
    if (distance(p,end)<.38 && clearLine(p,end,pieces)) {
      const path=[end]
      let last=end
      for (let node=p;node!==start;node=parent.get(key(node))!) {
        const previous=parent.get(key(node))!
        if (!clearLine(previous,last,pieces)) {
          path.unshift(node)
          last=node
        }
      }
      return path
    }
    for(const step of [-.25,.25]) {
      visit({x:p.x+step,z:p.z},p)
      visit({x:p.x,z:p.z+step},p)
    }
  }
  return null
}

export function findSeat(start:Point,pieces:Piece[],id?:number):SeatRoute|null {
  const seats=pieces.filter(p=>canSit(p) && (id===undefined || id===p.id))
    .flatMap(p=>seatOptions(p,pieces))
    .sort((a,b)=>distance(start,a.approach)-distance(start,b.approach))
  for (const seat of seats) {
    const path=pathTo(start,seat.approach,pieces)
    if (path) return {seat,path}
  }
  return null
}
