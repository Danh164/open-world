import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BoxGeometry, Group, Mesh, Vector3 } from 'three'
import { entryPoint, RoomCamera } from '../src/roomCamera.ts'
import { newLayout, walkable } from '../src/decor.ts'

test('Đi tới và đi ngang theo hướng nhìn sau khi xoay camera',()=>{
  const camera=new RoomCamera()
  assert.deepEqual(camera.movement(0,-1),{x:0,z:-1})
  camera.turn(230,40)
  camera.follow({x:0,z:0},0,1/60)
  const front=camera.lens.getWorldDirection(new Vector3())
  front.setY(0).normalize()
  const forward=camera.movement(0,-1), right=camera.movement(1,0)
  assert.ok(Math.hypot(forward.x-front.x,forward.z-front.z)<1e-6)
  assert.ok(Math.hypot(right.x+front.z,right.z-front.x)<1e-6)
})

test('Camera thu sát người trước bốn vách, không xuyên trần hay sàn khi ngồi',()=>{
  const camera=new RoomCamera()
  for (const [x,z,yaw] of [[0,2.5,0],[0,-2.5,Math.PI],[-4,0,Math.PI/2],[4,0,-Math.PI/2]]) {
    camera.reset()
    camera.yaw=yaw
    assert.equal(camera.follow({x,z},0,1/60),0)
    const p=camera.lens.position
    assert.ok(Math.abs(p.x)<4.5 && Math.abs(p.z)<3)
  }
  camera.turn(0,500)
  for (let i=0;i<90;i++) camera.follow({x:0,z:0},0,1/60)
  assert.ok(camera.lens.position.y<3)
  camera.turn(0,-500)
  camera.zoom(4.2)
  for (let i=0;i<90;i++) camera.follow({x:0,z:2},1,1/60)
  assert.ok(camera.lens.position.y>.1)
})

test('Tủ chắn sau lưng làm camera thu ngay rồi lùi dần khi người chơi đi ngang',()=>{
  const camera=new RoomCamera(), items=new Group()
  const closet=new Mesh(new BoxGeometry(1.5,2.2,1))
  closet.position.set(0,1.1,1.2)
  items.add(closet)
  camera.measure(items)
  camera.follow({x:0,z:-.5},0,1/60)
  assert.ok(camera.lens.position.z<.7)
  const near=camera.range
  const clear=()=>camera.follow({x:2,z:-.5},0,1/60)
  clear()
  assert.ok(camera.range>near && camera.range<camera.distance)
  for (let i=0;i<90;i++) clear()
  assert.ok(Math.abs(camera.range-camera.distance)<.001)
})

test('Khi kê bàn giữa lối vào, nhân vật dừng phía cửa và không xuyên bàn',()=>{
  const start=entryPoint(newLayout().pieces)
  assert.ok(start.z<1)
  const pieces=[{id:1,kind:'desk',x:7,z:7,turn:0}]
  const {x,z}=entryPoint(pieces)
  assert.ok(z>1.5 && walkable(x,z,pieces))
  assert.equal(walkable(x,z-.1,pieces),false)
})

test('Khung hình dọc mở rộng góc nhìn, xoay ngang khôi phục góc cũ',()=>{
  const camera=new RoomCamera()
  function fov(aspect) {
    camera.lens.aspect=aspect
    camera.follow({x:0,z:-.5},0,1/60)
    return camera.lens.fov
  }
  const initial=fov(16/9)
  assert.ok(fov(9/16)>initial)
  assert.equal(fov(16/9),initial)
})
