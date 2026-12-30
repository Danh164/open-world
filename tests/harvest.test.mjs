import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bikeRestricted } from '../src/activities.ts'
import {
  allSites, cookMeal, crops, gardenObstacle, gather, grow, ingredients, inPond, limit,
  newHarvest, onPier, pond, readHarvest, recipes, regrow, shoreStep, siteAt, sites, stove,
} from '../src/harvest.ts'
import { capacity, eatFood, itemCount, newPantry } from '../src/pantry.ts'
import { decode, encode, fresh } from '../src/save.ts'
import { areaAt, placeById, routeTo } from '../src/trails.ts'
import { insideBuilding, marketEntry } from '../src/village.ts'

test('Từ cổng chợ có đường đi bộ thông suốt đến cả sáu điểm tương tác',()=>{
  assert.equal(allSites.length,6)
  for (const site of allSites) {
    assert.equal(placeById[site.id],site)
    assert.equal(siteAt(site.approach),site)
    assert.equal(areaAt(site.approach),site.key==='fish'?sites.fish:sites.stove)
    assert.ok(bikeRestricted(site.approach))
    const path=routeTo(marketEntry,site.approach)
    assert.ok(path.length>2)
    assert.deepEqual(path.at(-1),site.approach)
    for (let i=1;i<path.length;i++) {
      const a=path[i-1], b=path[i]
      for (let s=0;s<=16;s++) {
        const p={x:a.x+(b.x-a.x)*s/16,z:a.z+(b.z-a.z)*s/16}
        assert.ok(!insideBuilding(p) && !gardenObstacle(p),site.id+' '+JSON.stringify(p))
      }
    }
  }
})

test('Đi hết cầu vẫn đứng trên ván, lùi ra bờ được và bước dọc mép ao được',()=>{
  const p={...sites.fish.approach}
  function walk(dx,dz) {
    const step={x:dx,z:dz}
    shoreStep(p,step)
    p.x+=step.x
    p.z+=step.z
    assert.equal(inPond(p),false)
  }
  for (let i=0;i<70;i++) walk(-.1,0)
  assert.ok(onPier(p) && p.x<68.43)
  for (let i=0;i<30;i++) walk(0,-.1)
  assert.ok(onPier(p))
  for (let i=0;i<40;i++) walk(.1,0)
  assert.ok(!onPier(p) && p.x>72)
  Object.assign(p,{x:pond.x,z:pond.z+pond.rz+.33})
  walk(.1,-.1)
  assert.equal(p.x,pond.x+.1)
  assert.equal(p.z,pond.z+pond.rz+.33)
})

test('Mỗi lượt được hai phần, từng cây hồi độc lập sau 30 giây và giỏ không vượt 9',()=>{
  let h=newHarvest()
  assert.equal(grow(h),h)
  h=gather(h,'rice')
  assert.equal(h.stock.rice,2)
  assert.equal(h.wait.rice,30)
  assert.equal(gather(h,'rice'),null)
  h=gather(grow(h),'mango')
  for (let i=0;i<regrow-1;i++) h=grow(h)
  assert.deepEqual(h.wait,{mango:1})
  assert.equal(gather(h,'mango'),null)
  for (let i=0;i<4;i++) {
    h=gather(h,'rice')
    for (let j=0;j<regrow;j++) h=grow(h)
  }
  assert.equal(h.stock.rice,9)
  assert.equal(gather(h,'rice'),null)
  assert.equal(gather(h,'stove'),null)
  for (let i=1;i<=limit;i++) {
    h=gather(h,'fish')
    assert.equal(h.stock.fish,i)
  }
  assert.equal(gather(h,'fish'),null)
  assert.deepEqual(h.wait,{})
})

test('Thu hoạch mỗi nơi một lần và câu một con cá nấu được bốn món, ăn được như quà chợ',()=>{
  let harvest=ingredients.reduce((h,k)=>gather(h,k),newHarvest())
  let pantry=newPantry()
  for (const role of ['broth','greens','orchard','baker']) {
    const meal=cookMeal(harvest,pantry,role)
    assert.equal(meal.pantry.items[role],1)
    harvest=meal.harvest
    pantry=meal.pantry
  }
  assert.equal(harvest.cooked.length,4)
  assert.deepEqual(harvest.stock,{mango:0,flower:1,palm:0,rice:0,fish:0})
  assert.deepEqual(harvest.wait,Object.fromEntries(crops.map(k=>[k,regrow])))
  assert.equal(itemCount(pantry),4)
  assert.equal(pantry.coins,20)
  for (const role of Object.keys(recipes)) pantry=eatFood(pantry,role)
  assert.equal(pantry.boost,180)
  assert.equal(itemCount(pantry),0)
})

test('Nấu hai lần được hai phần và chỉ ghi một công thức',()=>{
  const h=gather(gather(newHarvest(),'rice'),'palm')
  const first=cookMeal(h,newPantry(),'baker')
  const next=cookMeal(first.harvest,first.pantry,'baker')
  assert.equal(next.pantry.items.baker,2)
  assert.deepEqual(next.harvest.cooked,['baker'])
  assert.deepEqual(next.harvest.stock,newHarvest().stock)
  assert.equal(first.harvest.stock.rice,1)
  assert.equal(h.stock.palm,2)
})

test('Thiếu nguyên liệu, sai công thức hoặc đầy túi đều giữ nguyên nguyên liệu và món',()=>{
  const h=gather(gather(newHarvest(),'fish'),'rice')
  const p=newPantry()
  const before=structuredClone(h)
  for (const k of ['greens','baker','__proto__','toString','']) assert.equal(cookMeal(h,p,k),null)
  assert.deepEqual(p,newPantry())
  p.items.orchard=capacity
  assert.equal(cookMeal(h,p,'broth'),null)
  assert.deepEqual(h,before)
  assert.equal(itemCount(p),capacity)
})

test('Lưu và khôi phục đích trong vườn, đồng hồ thu hoạch và món đã nấu cùng túi đồ',()=>{
  const meal=cookMeal(gather(gather(newHarvest(),'rice'),'fish'),newPantry(),'broth')
  const position={...sites.stove.approach,yaw:0,pitch:.075}
  const journey={...fresh(),...meal,position,destination:sites.stove.id,tracked:null}
  assert.deepEqual(decode(encode(journey,null,journey.destination,position)),journey)
  assert.deepEqual(readHarvest({stock:{palm:-3,fish:12,mango:1.5,rice:'2',other:6},
    wait:{palm:100,fish:9,mango:0,rice:-3},cooked:['unknown','broth','broth','constructor']}),
    {...newHarvest(),stock:{...newHarvest().stock,fish:limit},wait:{palm:regrow},cooked:['broth']})
})

test('Bản lưu trước khi có vườn vẫn giữ túi và kỷ vật, tránh vị trí mới bị ngập hoặc có vật cản',()=>{
  const pantry=newPantry()
  pantry.items.orchard=2
  for (const {x,z} of [stove,pond,sites.mango,sites.fish.approach]) {
    const position={x,z,yaw:0,pitch:0}
    const game=decode(JSON.stringify({version:1,position,pantry,found:['cam-0']}))
    assert.deepEqual(game.harvest,newHarvest())
    assert.deepEqual(game.pantry,pantry)
    assert.deepEqual(game.found,['cam-0'])
    assert.deepEqual(game.position,onPier(position)?position:{...marketEntry,yaw:0,pitch:.025})
  }
})
