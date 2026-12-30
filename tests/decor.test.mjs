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
