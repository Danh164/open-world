import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  bounds, bridgeX, floorAt, goal, heightAt, inField, lake, pathWidth, pathX, peaks,
  quarryDistance, randomSequence, start, taPa, tower, tram,
} from '../src/terrain.ts'
import { areaAt, deck, distance, places, routeTo, trails } from '../src/trails.ts'

test('Mặt đất hữu hạn trên toàn khu vực và hồ nằm dưới mực nước', () => {
  for (let x = bounds.west; x <= bounds.east; x += 2) {
    for (let z = bounds.north; z <= bounds.south; z += 2) {
      assert.ok(Number.isFinite(heightAt(x, z)))
    }
  }
  assert.ok(heightAt(lake.x, lake.z) < 0)
})

test('Vị trí xuất phát, điểm ngắm cảnh và chân tháp nằm trên đường mòn', () => {
  for (const { x, z } of [start, goal, tower]) {
    assert.ok(Math.abs(pathX(z) - x) < pathWidth(z))
  }
  assert.equal(heightAt(tower.x, tower.z), tower.y)
  assert.ok(heightAt(goal.x, goal.z) > heightAt(start.x, start.z))
})

test('Đường mòn liên tục, khô ráo và không vượt độ dốc có thể đi bộ', () => {
  for (const side of [-0.9, 0, 0.9]) {
    let previous
    for (let z = start.z; z >= tower.z; z -= 0.25) {
      const x = pathX(z) + side * pathWidth(z)
      const y = heightAt(x, z)
      assert.ok(y > 0.6)
      if (previous) {
        const angle = Math.atan2(Math.abs(y - previous.y), Math.hypot(x - previous.x, 0.25))
        assert.ok(angle < Math.PI * 0.29, 'Đoạn quá dốc ở z = ' + z)
      }
      previous = { x, y }
    }
  }
})

test('Cùng hạt giống cho ra cùng bố cục cảnh', () => {
  const a = randomSequence(72), b = randomSequence(72)
  for (let i = 0; i < 500; i++) {
    const value = a()
    assert.ok(value >= 0 && value < 1)
    assert.equal(value, b())
  }
})


test('Bảy đỉnh có tên riêng, độ cao rõ ràng và nằm trong vùng đi bộ', () => {
  assert.deepEqual(peaks.map(p=>p.name), [
    'Thiên Cấm Sơn', 'Ngọa Long Sơn', 'Phụng Hoàng Sơn', 'Liên Hoa Sơn',
    'Thủy Đài Sơn', 'Ngũ Hồ Sơn', 'Anh Vũ Sơn',
  ])
  assert.equal(new Set(peaks.map(p=>p.alias)).size,7)
  for (const p of peaks) {
    assert.ok(Math.abs(heightAt(p.x,p.z)-p.y)<1)
    assert.equal(areaAt(p).id,p.id)
    assert.ok(p.x>bounds.west && p.x<bounds.east && p.z>bounds.north && p.z<bounds.south)
  }
})

test('Mỗi cặp trong 15 mốc đều có đường đi liên tục trên mạng lưới', () => {
  assert.equal(places.length,15)
  assert.equal(new Set(places.map(p=>p.id)).size,places.length)
  for (const a of [start,...places]) {
    for (const b of places) {
      const route=routeTo(a,b)
      assert.ok(route.length>0, 'Không tới được '+b.name)
      assert.ok(distance(a,route[0])<3.2)
      assert.equal(distance(route.at(-1),b),0)
      for (let i=1;i<route.length;i++) assert.ok(distance(route[i-1],route[i])<3.2)
    }
  }
})

test('Toàn bộ đường trên bản đồ có nền khô hoặc mặt cầu đủ cao', () => {
  for (const road of trails) {
    for (let i=1;i<road.length;i++) {
      const a=road[i-1], b=road[i], count=Math.ceil(distance(a,b)*2)
      let previous=floorAt(a.x,a.z)
      for (let k=1;k<=count;k++) {
        const x=a.x+(b.x-a.x)*k/count, z=a.z+(b.z-a.z)*k/count
        const y=floorAt(x,z)
        assert.ok(y>.24,'Đường ngập tại '+[x,z])
        assert.ok(Math.atan2(Math.abs(y-previous),distance(a,b)/count)<.29*Math.PI,'Dốc tại '+[x,z])
        previous=y
      }
    }
  }
})

test('Tà Pạ, Trà Sư, cầu gỗ và đồng lúa có cao độ phù hợp', () => {
  assert.ok(quarryDistance(taPa.x,taPa.z)<1)
  assert.ok(heightAt(taPa.x,taPa.z)<0 && heightAt(tram.x,tram.z)<0)
  for (const { x,z } of deck) {
    assert.equal(floorAt(bridgeX(z),z),1.4)
    assert.ok(heightAt(x,z)<=1.41)
  }
  for (let x=20;x<=152;x+=2) for (let z=116;z<=178;z+=2) {
    assert.ok(inField(x,z))
    assert.ok(Math.abs(heightAt(x,z)-2.2)<1e-6)
  }
  for (const {approach:p} of places) assert.ok(floorAt(p.x,p.z)>0.24)
})
