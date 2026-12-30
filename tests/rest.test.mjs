import { test } from 'node:test'
import assert from 'node:assert/strict'
import { groundRest, lookoutBench, outdoorSeat, porchStools } from '../src/rest.ts'
import { farmBuildings } from '../src/homestead.ts'
import { stalls, villageY } from '../src/village.ts'
import { start, bridgeX, floorAt, lake } from '../src/terrain.ts'
import { floodLevel } from '../src/calendar.ts'
import { pond, sites } from '../src/harvest.ts'

const open=()=>true

test('Tìm hướng duỗi chân khi trước mặt bị chắn và từ chối khi không còn chỗ',()=>{
  const facing=groundRest(start,0,0,open)
  assert.equal(facing.kind,'ground')
  assert.equal(facing.yaw,0)
  const turned=groundRest(start,0,0,(dx,dy,dz)=>dz>0)
  assert.ok(-Math.cos(turned.yaw)>0)
  assert.equal(groundRest(start,0,0,()=>false),null)
  assert.equal(groundRest(lake,0,0,open),null)
  assert.equal(groundRest(pond,0,0,open),null)
  assert.equal(groundRest(start,0,floorAt(start.x,start.z),open),null)
})

test('Ngồi được trên cầu ván, cầu Trà Sư và dốc thoải ngoài trời',()=>{
  const pier=groundRest(sites.fish.approach,Math.PI/2,floodLevel,open)
  assert.equal(pier.y,villageY+.103)
  assert.equal(pier.slopeX,0)
  const bridge=groundRest({x:bridgeX(3),z:3},0,floodLevel,open)
  assert.equal(bridge.y,1.4)
  const hill=groundRest({x:8.5,z:-24},0,0,open)
  assert.ok(Math.abs(hill.slopeZ)>.1)
})

test('Mặt ngồi trùng ghế gỗ trên núi, hai đôn ngoài hiên và không lấn cửa',()=>{
  const {x,z}=lookoutBench
  for (const side of [1,-1]) {
    const seat=outdoorSeat({x:x+1,z:z+side})
    assert.equal(seat.kind,'bench')
    assert.equal(seat.y+seat.seatHeight,lookoutBench.y+.605)
    assert.equal(-Math.cos(seat.yaw),side)
  }
  const home=farmBuildings[0]
  for (const dx of porchStools) {
    const pose=outdoorSeat({x:home.x+dx,z:home.z+3.8})
    assert.equal(pose.kind,'porch')
    assert.equal(pose.y,villageY+.54)
  }
  assert.equal(outdoorSeat({x:home.x,z:home.z+3.8}),null)
  assert.equal(outdoorSeat(start),null)
})

test('Hai bên mỗi sạp có ghế quay ra lối đi, giữa lối đi bộ vẫn ngồi đất',()=>{
  for (const stall of stalls) for (const side of [-1,1]) {
    const seat=outdoorSeat({x:stall.x,z:stall.z+side*3})
    assert.equal(seat.kind,'market')
    assert.equal(-Math.cos(seat.yaw),side)
    assert.equal(seat.seatHeight,.493)
  }
  assert.equal(outdoorSeat({x:88,z:48}),null)
})
