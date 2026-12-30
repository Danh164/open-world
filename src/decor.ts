// Mỗi ô vuông trên mặt sàn rộng nửa mét. Tọa độ tính từ góc trái sát tường sau.
export const cols=18, rows=12
export const finishes={honey:'Mật ong',jade:'Ngọc bích',lotus:'Sen hồng'}
export const catalogue={
  bed:      {name:'Giường',  w:4,d:5,max:1},
  wardrobe: {name:'Tủ áo',   w:3,d:2,max:1},
  desk:     {name:'Bàn viết',w:4,d:2,max:1},
  shelf:    {name:'Kệ sách', w:3,d:1,max:2},
  bench:    {name:'Ghế dài', w:4,d:2,max:2},
  tea:      {name:'Bàn trà', w:3,d:2,max:1},
  stool:    {name:'Đôn gỗ',  w:1,d:1,max:4},
  rug:      {name:'Thảm dệt',w:6,d:4,max:2},
  radio:    {name:'Ra-đi-ô', w:2,d:1,max:1},
  lamp:     {name:'Đèn lồng',w:1,d:1,max:3},
  plant:    {name:'Cây xanh',w:2,d:2,max:3},
  flower:   {name:'Lọ hoa',  w:1,d:1,max:3},
}
export type Kind=keyof typeof catalogue
export type Piece={id:number;kind:Kind;x:number;z:number;turn:number}
export type Layout={theme:keyof typeof finishes;pieces:Piece[]}
export type Point={x:number;z:number}

export function newLayout():Layout {
  return {theme:'honey',pieces:[
    {id:1,kind:'bed',x:0,z:1,turn:0},
    {id:2,kind:'lamp',x:7,z:1,turn:0},
    {id:3,kind:'wardrobe',x:4,z:0,turn:0},
    {id:4,kind:'desk',x:11,z:0,turn:0},
    {id:5,kind:'stool',x:12,z:3,turn:0},
    {id:6,kind:'plant',x:16,z:0,turn:0},
    {id:7,kind:'rug',x:11,z:6,turn:0},
    {id:8,kind:'bench',x:16,z:5,turn:1},
    {id:9,kind:'tea',x:12,z:6,turn:1},
    {id:10,kind:'shelf',x:8,z:0,turn:0},
    {id:11,kind:'flower',x:2,z:10,turn:0},
    {id:12,kind:'plant',x:0,z:9,turn:0},
  ]}
}

export function sizeOf(p:Piece) {
  const {w,d}=catalogue[p.kind]
  return p.turn%2 ? {w:d,d:w} : {w,d}
}
export function center(p:Piece):Point {
  const {w,d}=sizeOf(p)
  return {x:(p.x+w/2-cols/2)/2,z:(p.z+d/2-rows/2)/2}
}
export function align(p:Piece,point:Point) {
  const {w,d}=sizeOf(p)
  const x=Math.round(point.x*2+(cols-w)/2), z=Math.round(point.z*2+(rows-d)/2)
  return {...p,x:Math.min(cols-w,Math.max(0,x)),z:Math.min(rows-d,Math.max(0,z))}
}
export function rotate(p:Piece) {
  // Khi hai cạnh khác tính chẵn lẻ, làm tròn ngược chiều nhau ở hai lượt liên tiếp.
  const {w,d}=sizeOf(p), offset=Math.trunc((w-d)/2)
  return {...p,turn:(p.turn+1)%4,
    x:Math.min(cols-d,Math.max(0,p.x+offset)),
    z:Math.min(rows-w,Math.max(0,p.z-offset))}
}

export function nudge(p:Piece,dx:number,dz:number) {
  const c=center(p)
  return align(p,{x:c.x+dx*.5,z:c.z+dz*.5})
}

export function problem(p:Piece,others:Piece[]) {
  const {w,d}=sizeOf(p)
  if (p.x<0 || p.z<0 || p.x+w>cols || p.z+d>rows) return 'Ngoài sàn nhà'
  if (p.kind!=='rug' && p.z+d>9 && p.x<11 && p.x+w>7) return 'Chừa lối ra sân'
  let count=0
  for (const q of others) {
    if (p.id===q.id) continue
    if (p.kind===q.kind && ++count>=catalogue[p.kind].max) return 'Đã dùng hết'
    if ((p.kind==='rug')!==(q.kind==='rug')) continue
    const b=sizeOf(q)
    if (p.x<q.x+b.w && p.x+w>q.x && p.z<q.z+b.d && p.z+d>q.z)
      return 'Vướng '+catalogue[q.kind].name.toLowerCase()
  }
  return ''
}

// Chọn vị trí còn trống gần giữa phòng để có thể đặt đồ bằng một chạm.
export function suggest(kind:Kind,pieces:Piece[]):Piece {
  const placed=pieces.filter(p=>p.kind===kind)
  if (placed.length>=catalogue[kind].max) return placed[0]
  const id=1+Math.max(0,...pieces.map(p=>p.id))
  const draft=align({id,kind,x:0,z:0,turn:0},{x:0,z:0})
  let best=draft, distance=Infinity
  for (let z=0;z<rows;z++) for (let x=0;x<cols;x++) {
    const score=(x-draft.x)**2+(z-draft.z)**2
    if (score>=distance || problem({...draft,x,z},pieces)) continue
    best={...draft,x,z}
    distance=score
  }
  return best
}

export function walkable(x:number,z:number,pieces:Piece[]) {
  const radius=.26
  if (Math.abs(x)>cols/4-radius || Math.abs(z)>rows/4-radius) return false
  for (const p of pieces) {
    if (p.kind==='rug') continue
    const c=center(p), {w,d}=sizeOf(p)
    const dx=Math.max(Math.abs(x-c.x)-w/4,0)
    const dz=Math.max(Math.abs(z-c.z)-d/4,0)
    if (dx*dx+dz*dz<radius*radius) return false
  }
  return true
}

export function readLayout(raw:unknown):Layout {
  if (!raw || typeof raw!=='object' || !('pieces' in raw) || !Array.isArray(raw.pieces)) return newLayout()
  const theme='theme' in raw && (raw.theme==='jade' || raw.theme==='lotus') ? raw.theme : 'honey'
  const pieces:Piece[]=[]
  for (const p of raw.pieces.slice(0,64)) {
    if (!p || typeof p.kind!=='string' || !Object.hasOwn(catalogue,p.kind) ||
        ![p.id,p.x,p.z,p.turn].every(Number.isSafeInteger) || p.id<1 || p.id>1e9 || p.turn<0 || p.turn>3 ||
        pieces.some(q=>q.id===p.id) || problem(p,pieces)) continue
    const {id,kind,x,z,turn}=p
    pieces.push({id,kind,x,z,turn})
  }
  return {theme,pieces}
}
