import { findSeat, seatOptions } from '../src/seating.ts'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { align, catalogue, center, newLayout, nudge, problem, readLayout, rotate, sizeOf, suggest, walkable } from '../src/decor.ts'
import { decode, encode, fresh } from '../src/save.ts'

test('Nhà mới có đồ đúng kích thước, không đè nhau và đi được từ cửa vào giữa phòng',()=>{
  const {pieces}=newLayout()
  for (const p of pieces) {
    assert.equal(problem(p,pieces),'')
    assert.deepEqual(align(p,center(p)),p)
  }
  for (let z=0;z<=2.5;z+=.125) assert.ok(walkable(0,z,pieces))
  assert.deepEqual(readLayout(newLayout()),newLayout())
})

test('Xoay bốn lần giữa phòng không làm trôi đồ, xoay và kéo sát mép vẫn nằm trong nhà',()=>{
  for (const kind of Object.keys(catalogue)) {
    const p=suggest(kind,[])
    const q=rotate(p)
    assert.equal(sizeOf(q).d,catalogue[kind].w)
    assert.equal(sizeOf(q).w,catalogue[kind].d)
    assert.deepEqual(rotate(rotate(rotate(q))),p)
    const corner=align(p,{x:100,z:-100})
    assert.deepEqual(nudge(corner,1,-1),corner)
    assert.equal(problem(rotate(corner),[]),'')
  }
})

test('Không thể chặn cửa, xuyên tường hoặc kê hai món cùng lớp lên nhau',()=>{
  const rug=suggest('rug',[])
  const tea=suggest('tea',[rug])
  assert.equal(problem(tea,[rug]),'')
  assert.equal(problem({...rug,id:7},[rug]),'Vướng thảm dệt')
  assert.equal(problem({...tea,id:3},[tea]),'Đã dùng hết')
  assert.equal(problem({...tea,x:8,z:9},[]),'Chừa lối ra sân')
  assert.equal(problem({...rug,x:7,z:8},[]),'')
  assert.ok(walkable(0,0,[rug]))
  assert.equal(walkable(0,0,[rug,tea]),false)
  assert.equal(walkable(4.4,0,[]),false)
  assert.equal(walkable(0,-2.9,[]),false)
})

test('Gợi ý chỗ kê còn trống cho từng món và trả về món đã đặt khi hết kho',()=>{
  const pieces=newLayout().pieces
  for(const kind of Object.keys(catalogue)) {
    const before=pieces.filter(p=>p.kind===kind)
    const p=suggest(kind,pieces)
    assert.equal(problem(p,pieces),'')
    assert.equal(pieces.includes(p),before.length===catalogue[kind].max)
  }
})

test('Bản cũ nhận nhà mặc định, bản lỗi bỏ đúng món sai, phòng cất hết đồ vẫn trống',()=>{
  const bed=newLayout().pieces[0]
  const broken={theme:'blue',pieces:[null,{},bed,{...bed,kind:'lamp'},
    {...bed,id:2,kind:'__proto__'},{...bed,id:2,turn:-1},{...bed,id:3,x:0.5},
    {...bed,id:5,kind:'lamp'},{...bed,id:6,x:9,z:11},'giường']}
  assert.deepEqual(readLayout(broken),{theme:'honey',pieces:[bed]})
  assert.deepEqual(readLayout({theme:'jade',pieces:[]}),{theme:'jade',pieces:[]})
  assert.deepEqual(decode('{"version":1}').layout,newLayout())
  const s=fresh()
  s.layout={theme:'lotus',pieces:[rotate(bed)]}
  assert.deepEqual(decode(encode(s,s.tracked,s.destination,s.position)).layout,s.layout)
  assert.deepEqual(fresh().layout,newLayout())
})

test('Từ cửa có lối đi vòng bàn trà đến ghế dài, đôn và giường',()=>{
  const {pieces}=newLayout()
  const start={x:0,z:2.05}
  for (const kind of ['bed','stool','bench']) {
    const piece=pieces.find(p=>p.kind===kind)
    const {seat,path}=findSeat(start,pieces,piece.id)
    assert.equal(seat.piece, piece)
    assert.deepEqual(path.at(-1),seat.approach)
    if (kind==='bench') assert.ok(path.length>1)
    let last=start
    for (const end of path) {
      for (let i=0;i<=100;i++) assert.ok(walkable(last.x+(end.x-last.x)*i/100,last.z+(end.z-last.z)*i/100,pieces))
      last=end
    }
    assert.equal(findSeat(seat.approach,pieces).seat.piece,piece)
  }
})

test('Xoay ghế đổi hướng ngồi, luôn đứng dậy trước mặt ghế kể cả khi kê trên thảm',()=>{
  const rug=suggest('rug',[])
  let bench=suggest('bench',[rug])
  for (const [x,z] of [[0,1],[-1,0],[0,-1],[1,0]]) {
    const pieces=[rug,bench]
    const [seat]=seatOptions(bench,pieces)
    assert.ok(walkable(seat.approach.x,seat.approach.z,pieces))
    assert.equal(Math.sign(seat.approach.x-seat.spot.x),x)
    assert.equal(Math.sign(seat.approach.z-seat.spot.z),z)
    bench=rotate(bench)
  }
})

test('Ghế quay vào tường, bị chặn lối hoặc đã cất sẽ không được chọn',()=>{
  const start={x:0,z:2}
  const bench={kind:'bench',id:1,x:7,z:0,turn:2}
  assert.equal(findSeat(start,[bench]),null)
  const facing={...bench,turn:0}
  const table={kind:'tea',id:2,x:7,z:2,turn:0}
  assert.equal(findSeat(start,[facing,table]),null)
  assert.equal(findSeat(start,[table],bench.id),null)
  const wall=[0,4,8,12,14].map((x,i)=>({id:3+i,x,z:5,kind:'desk',turn:0}))
  assert.equal(findSeat(start,[facing,...wall]),null)
})
