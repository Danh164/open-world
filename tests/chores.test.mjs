import { test } from 'node:test'
import assert from 'node:assert/strict'
import { beginChore, choreMotion, choreStep, farmChore, gardenChore } from '../src/chores.ts'
import { crops, gardenObstacle, sites } from '../src/harvest.ts'
import { maxBond, mealTime, petName, tickFarm, work } from '../src/farm.ts'
import { farmAt, farmObstacle, farmSites } from '../src/homestead.ts'
import { decode, encode, fresh } from '../src/save.ts'

test('Nhận nuôi một lần, đổi tên, giữ mức thân thiết và chỉ cho ăn lại khi đủ giờ chơi',()=>{
  const s=fresh(), initial=structuredClone(s)
  function act(action) {
    const change=work(s,'dog',8,action)
    assert.ok(change)
    Object.assign(s,change)
  }
  assert.equal(work(s,'field',8,{type:'adopt',name:'Mít'}),null)
  assert.equal(work(s,'dog',8,{type:'adopt',name:'  '}),null)
  assert.equal(work(s,'dog',8,{type:'pet'}),null)
  act({type:'adopt',name:'  Mít   con  '})
  assert.equal(s.farm.dog.name,'Mít con')
  assert.equal(work(s,'dog',8,{type:'adopt',name:'Bắp'}),null)
  act({type:'pet'})
  act({type:'play'})
  act({type:'treat'})
  act({type:'rename',name:'Bắp'})
  assert.deepEqual(s.farm.dog,{name:'Bắp',bond:6,fed:mealTime})
  for(let i=0;i<mealTime;i++) {
    assert.equal(work(s,'dog',8,{type:'treat'}),null)
    s.farm=tickFarm(s.farm)
  }
  act({type:'treat'})
  for(let i=0;i<maxBond;i++) act({type:'play'})
  assert.equal(s.farm.dog.bond,maxBond)
  assert.deepEqual(s.farm.store,initial.farm.store)
  assert.deepEqual(s.pantry,initial.pantry)
})

test('Lưu và khôi phục chó, trang phục, điểm đến, đọc dữ liệu cũ và sửa giá trị ngoài giới hạn',()=>{
  const s=fresh()
  s.farm.dog={name:'Vàng',bond:9,fed:11}
  s.outfit={shirt:3,pants:2,scarf:1,hat:4,pack:4}
  const raw=encode(s,null,'farm-dog',s.position)
  assert.deepEqual(decode(raw),{...s,destination:'farm-dog',tracked:null})
  const old=JSON.parse(raw)
  delete old.outfit
  delete old.farm.dog
  const prior=decode(JSON.stringify(old))
  assert.deepEqual(prior.outfit,fresh().outfit)
  assert.equal(prior.farm.dog,null)
  old.farm.dog={name:'Mít',bond:1e7,fed:-3}
  assert.deepEqual(decode(JSON.stringify(old)).farm.dog,{name:'Mít',bond:maxBond,fed:0})
  assert.ok(petName('a'.repeat(55)).length<=14)
})

test('Nhân vật đi đến đúng luống, chuồng, nhà cún và hoàn tất cả động tác dài nhất',()=>{
  const {farm}=fresh()
  farm.dog={name:'Mít',bond:0,fed:0}
  for(const [type,key] of [['sow','field'],['water','field'],['pick','field'],['feed','coop'],['collect','coop'],['adopt','dog'],['pet','dog'],['play','dog'],['treat','dog']]) {
    const job=farmChore({type,index:2},farm,'')
    let p=farmSites[key].approach
    beginChore()
    for(let n=0;n<400 && choreMotion.progress<1;n++) {
      p=choreStep(job,p,1/60)
      assert.equal(farmAt(p)?.key,key)
      assert.ok(!farmObstacle(p))
      if (choreMotion.progress) assert.equal(p.speed,0)
    }
    assert.equal(choreMotion.progress,1)
    assert.equal(p.x,job.point.x)
    assert.equal(p.z,job.point.z)
    assert.equal(p.facing,0)
  }
})

test('Hái trái, lấy gạo và hái hoa từ mọi phía đều dừng ngoài vùng va chạm',()=>{
  for(const type of crops) {
    const s=sites[type]
    for(const a of [0,.72,1.6,2.2,3.14,4.8]) {
      const job=gardenChore(type,{x:s.x+2*Math.cos(a),z:s.z+2*Math.sin(a)},fresh().harvest,'')
      assert.ok(!gardenObstacle(job.point))
      assert.ok(Math.hypot(job.point.x-s.x,job.point.z-s.z)<s.radius)
    }
  }
})
