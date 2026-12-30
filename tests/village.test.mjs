import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bikeRestricted } from '../src/activities.ts'
import { decode, encode, fresh } from '../src/save.ts'
import { floorAt } from '../src/terrain.ts'
import { areaAt, distance, placeById, trailDistance } from '../src/trails.ts'
import { nextTask, knownIds } from '../src/story.ts'
import { vendors, marketAction } from '../src/vendors.ts'
import {
  avoidTraffic, buildings, dailyLife, driveVillage, houses, inMarket, insideBuilding, marketEntry,
  marketOpen, newTraffic, resetVillage, stalls, traffic, villageY, walkers,
} from '../src/village.ts'

test('Đường vào chợ và hai làn xe đều thông, nhà và sạp đặt trên nền phẳng',()=>{
  assert.equal(houses.length,11)
  assert.equal(buildings.length,16)
  for (const b of buildings) {
    assert.ok(insideBuilding(b))
    assert.ok(trailDistance(b.x,b.z)>Math.min(b.width,b.depth)/2)
    assert.ok(Math.abs(floorAt(b.x,b.z)-villageY)<.001)
  }
  for (let x=49;x<128;x+=.5) {
    for (const z of [56.55,58,59.45]) assert.ok(!insideBuilding({x,z}))
  }
  assert.equal(areaAt(marketEntry),placeById.market)
  assert.equal(bikeRestricted(marketEntry),'')
  for (let z=37.5;z<=marketEntry.z;z+=.1) assert.ok(!insideBuilding({x:88,z}))
  assert.ok(inMarket(placeById.market))
  assert.match(bikeRestricted(placeById.market),/sân chợ/)
})

test('Có bốn quầy tiếp khách ở mặt trước từ 05:00 đến trước 18:00',()=>{
  assert.deepEqual([0,4.99,5,17.99,18,22].map(marketOpen),[false,false,true,true,false,false])
  assert.equal(new Set(vendors.map(v=>v.role)).size,4)
  assert.equal(marketAction(marketEntry,8),null)
  assert.equal(marketAction(marketEntry,20),'market-closed')
  assert.equal(marketAction(houses[0],21),null)
  for (const [i,{x,z,face}] of stalls.entries()) {
    const p={x:x+3*face,z}
    assert.ok(!insideBuilding(p) && inMarket(p))
    assert.equal(marketAction(p,12),vendors[i].role)
    assert.equal(marketAction(p,18),'market-closed')
    assert.equal(marketAction({x:x-3*face,z},7),null)
    assert.equal(marketAction({x:88,z},7),null)
  }
})

test('Bản lưu cũ trong nhà chuyển ra cổng chợ, các lời kể không thay đổi nhiệm vụ',()=>{
  const p=fresh()
  p.visited=['view','market']
  p.met=['monk',...vendors.map(v=>v.role),'baker','sai']
  for (const {x,z} of buildings) {
    const saved=decode(encode(p,'cam','market',{x,z,yaw:2,pitch:.3}))
    assert.deepEqual(saved.position,{...marketEntry,yaw:0,pitch:.025})
    assert.deepEqual(saved.met,knownIds.met.filter(id=>p.met.includes(id)))
    assert.equal(saved.destination,'market')
    assert.equal(saved.tracked,'cam')
    assert.ok(saved.visited.includes('market'))
    for (const id of knownIds.pages)
      assert.equal(nextTask(saved,id),nextTask({...saved,met:['monk']},id))
  }
})

test('Xe đi chậm khi mưa, dừng nhường người đi bộ rồi chạy tiếp',()=>{
  const dry=newTraffic(), wet=newTraffic()
  for(let i=0;i<120;i++) {
    driveVillage(dry,marketEntry,9,0,1/60)
    driveVillage(wet,marketEntry,9,1,1/60)
  }
  assert.ok(dry[0].travel>wet[0].travel)
  const player={x:75,z:59.45}
  for(let i=0;i<900;i++) driveVillage(dry,player,10,0,1/60)
  assert.ok(distance(dry[0],player)>=1.28 && distance(dry[0],player)<2.1)
  assert.ok(dry[0].speed<.01)
  for(let i=0;i<180;i++) driveVillage(dry,marketEntry,10,0,1/60)
  assert.ok(dry[0].x>player.x)
})

test('Xe tránh nhau cả khi quay đầu và khi xe đạp trở lại sau ca tối',()=>{
  const fleet=newTraffic()
  const player={x:126.6,z:57}
  for (const [hour,count] of [[9,4],[19,2],[7,4],[22,0],[10,4]]) {
    for (let i=0;i<2000;i++) {
      driveVillage(fleet,player,hour,0,.05)
      const active=fleet.filter(v=>v.visible)
      assert.equal(active.length,count)
      for (const v of active) {
        assert.ok(distance(v,player)>=1.28)
        assert.ok(!insideBuilding(v))
        for (const other of active) if (other!==v) assert.ok(distance(v,other)>2)
      }
    }
  }
})

test('Khách đi bộ dừng bên quầy, cho phép lách ngang, nghỉ theo giờ và dừng khi ở xa',()=>{
  resetVillage()
  dailyLife(marketEntry,8,0,.05)
  const shopper=walkers[0]
  assert.equal(shopper.walking,false)
  const change={x:-.1,z:.05}
  avoidTraffic({x:shopper.x+.69,z:shopper.z},change)
  assert.ok(change.x>-.02)
  assert.equal(change.z,.05)
  for(let i=0;i<1500;i++) {
    dailyLife(marketEntry,8,0,.05)
    for (const w of walkers) assert.ok(!insideBuilding(w))
  }
  assert.ok(walkers.every(w=>w.travel>35))
  const snapshot=structuredClone([walkers,traffic])
  dailyLife({x:-280,z:0},9,1,.05)
  assert.deepEqual([walkers,traffic],snapshot)
  dailyLife(marketEntry,19,0,.05)
  assert.deepEqual(walkers.map(w=>w.visible),[false,false,true,true])
  dailyLife(marketEntry,22,0,.05)
  assert.ok([...walkers,...traffic].every(p=>!p.visible))
  resetVillage()
})
