import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bikeRestricted } from '../src/activities.ts'
import {
  goods, growthStage, growTime, henPrice, houses, layingTime, maximum, newFarm,
  prices, quantity, readFarm, tickFarm, waterBonus, work,
} from '../src/farm.ts'
import { cookMeal, gardenObstacle, gather, ingredients } from '../src/harvest.ts'
import { farmAt, farmBuildings, farmObstacle, farmPlaces, farmSites } from '../src/homestead.ts'
import { decode, encode, fresh } from '../src/save.ts'
import { areaAt, placeById, routeTo } from '../src/trails.ts'
import { insideBuilding, marketEntry } from '../src/village.ts'

// Gộp phần thay đổi một lần, giống thao tác manage trong kho trạng thái.
function act(state,stop,action,hour=8) {
  const changes=work(state,stop,hour,action)
  assert.ok(changes,stop+' '+JSON.stringify(action))
  return {...state,...changes}
}
function reject(state,stop,action,hour=8) {
  const before=structuredClone(state)
  assert.equal(work(state,stop,hour,action),null)
  assert.deepEqual(state,before)
}
function wait(state,seconds) {
  let farm=state.farm
  for (let i=0;i<seconds;i++) farm=tickFarm(farm)
  return {...state,farm}
}

test('Đường đi từ cổng chợ đến năm điểm nhà vườn thông thoáng và chỉ tương tác phía trước',()=>{
  assert.equal(farmPlaces.length,5)
  for (const site of farmPlaces) {
    assert.equal(placeById[site.id],site)
    assert.equal(farmAt(site.approach),site)
    assert.equal(farmAt({x:site.x,z:site.z-.1}),undefined)
    assert.equal(farmAt({x:site.x+site.span+.1,z:site.z+1}),undefined)
    assert.equal(farmAt({x:site.x,z:site.z+site.reach+.1}),undefined)
    assert.equal(areaAt(site.approach),site.key==='trade'?placeById.market:farmSites.home)
    assert.ok(bikeRestricted(site.approach))
    const path=routeTo(marketEntry,site.approach)
    assert.ok(path.length>2)
    assert.deepEqual(path.at(-1),site.approach)
    for (let i=1;i<path.length;i++) {
      const a=path[i-1],b=path[i]
      for (let j=0;j<=16;j++) {
        const p={x:a.x+(b.x-a.x)*j/16,z:a.z+(b.z-a.z)*j/16}
        assert.ok(!insideBuilding(p) && !gardenObstacle(p) && !farmObstacle(p),site.id+' '+JSON.stringify(p))
      }
    }
  }
})

test('Ba luống lớn riêng, tưới một lượt rút ngắn tám giây và chỉ thu khi chín',()=>{
  const initial=fresh()
  assert.equal(tickFarm(initial.farm),initial.farm)
  let s=act(initial,'field',{type:'sow',index:0})
  assert.equal(s.farm.store.seed,2)
  assert.equal(s.farm.plots[0].left,24)
  assert.deepEqual(s.farm.plots.map(growthStage),[1,0,0])
  reject(s,'field',{type:'sow',index:0})
  s=act(s,'field',{type:'water',index:0})
  assert.equal(s.farm.plots[0].left,16)
  reject(s,'field',{type:'water',index:0})
  s=act(s,'field',{type:'sow',index:1})
  s=wait(s,growTime-waterBonus-1)
  assert.deepEqual(s.farm.plots.map(growthStage),[2,2,0])
  reject(s,'field',{type:'pick',index:0})
  s=wait(s,1)
  assert.deepEqual(s.farm.plots.map(growthStage),[3,2,0])
  s=act(s,'field',{type:'pick',index:0})
  assert.equal(s.farm.store.corn,3)
  assert.equal(s.farm.plots[0],null)
  reject(s,'field',{type:'pick',index:0})
  s=act(wait(s,1),'field',{type:'water',index:1})
  assert.equal(s.farm.plots[1].left,0)
  assert.deepEqual(initial.farm,newFarm())
})

test('Hết hạt, luống sai hoặc kho thiếu chỗ đều không làm mất mùa',()=>{
  const empty=fresh()
  empty.farm.store.seed=0
  reject(empty,'field',{type:'sow',index:2})
  for (const index of [-1,3,.5,'1',NaN]) reject(fresh(),'field',{type:'sow',index})
  for (let level=1;level<=3;level++) {
    let s=fresh()
    s.farm.level=level
    s.farm.store.corn=maximum('corn')-level
    s=wait(act(s,'field',{type:'sow',index:2}),growTime)
    reject(s,'field',{type:'water',index:2})
    reject(s,'field',{type:'pick',index:2})
    s=act(s,'trade',{type:'sell',good:'corn'})
    s=act(s,'field',{type:'pick',index:2})
    assert.equal(s.farm.store.corn,18)
    assert.equal(s.farm.plots[2],null)
  }
})

test('Cho ăn tốn một bắp, sau 18 giây cả đàn đẻ một lứa và phải nhặt trước lần cho ăn sau',()=>{
  let s=fresh()
  s.farm.level=s.farm.hens=2
  s.farm.store.corn=2
  s=act(s,'coop',{type:'feed'})
  assert.equal(s.farm.store.corn,1)
  assert.equal(s.farm.feed,18)
  s=wait(s,layingTime-1)
  reject(s,'coop',{type:'feed'})
  reject(s,'coop',{type:'collect'})
  s=wait(s,1)
  assert.equal(s.farm.nest,2)
  assert.equal(s.farm.feed,0)
  assert.equal(tickFarm(s.farm),s.farm)
  reject(s,'coop',{type:'feed'})
  s=act(s,'coop',{type:'collect'})
  assert.equal(s.farm.store.egg,2)
  assert.equal(s.farm.nest,0)
  reject(s,'coop',{type:'collect'})
  s=act(s,'coop',{type:'feed'})
  s=act(wait(s,layingTime),'coop',{type:'collect'})
  assert.equal(s.farm.store.egg,4)
  reject(s,'coop',{type:'feed'})
})

test('Kho trứng gần đầy giữ phần dư trong ổ cho tới khi người chơi bán bớt',()=>{
  let s=fresh()
  s.farm.level=s.farm.hens=3
  s.farm.store.egg=8
  s=wait(act(s,'coop',{type:'feed'}),layingTime)
  s=act(s,'coop',{type:'collect'})
  assert.equal(s.farm.store.egg,9)
  assert.equal(s.farm.nest,2)
  reject(s,'coop',{type:'collect'})
  s=act(s,'trade',{type:'sell',good:'egg'})
  assert.equal(s.pantry.coins,24)
  s=act(s,'coop',{type:'collect'})
  assert.equal(s.farm.nest,1)
  assert.equal(s.farm.store.egg,9)
})

test('Từ vốn ban đầu có thể nuôi gà, bán trứng đủ xu nâng nhà, mua thêm gà đúng sức chứa',()=>{
  let s=fresh()
  reject(s,'home',{type:'upgrade'})
  reject(s,'coop',{type:'hen'})
  s=wait(act(s,'coop',{type:'feed'}),layingTime)
  s=act(s,'coop',{type:'collect'})
  s=act(s,'trade',{type:'sell',good:'egg'})
  s=act(s,'home',{type:'upgrade'})
  assert.equal(s.farm.level,2)
  assert.equal(s.pantry.coins,0)
  reject(s,'coop',{type:'hen'})
  s.pantry.coins=houses[1].upgrade+henPrice*2
  s=act(s,'coop',{type:'hen'})
  assert.equal(s.farm.hens,2)
  reject(s,'coop',{type:'hen'})
  s=act(s,'home',{type:'upgrade'})
  assert.equal(s.farm.level,3)
  assert.equal(s.pantry.coins,henPrice)
  s=act(s,'coop',{type:'hen'})
  assert.equal(s.farm.hens,3)
  assert.equal(s.pantry.coins,0)
  s.pantry.coins=100
  reject(s,'home',{type:'upgrade'})
  reject(s,'coop',{type:'hen'})
})

test('Chỉ làm việc tại đúng điểm và không mua thêm gà trong lúc đàn đang ăn',()=>{
  let s=fresh()
  s.pantry.coins=100
  s.farm.level=2
  reject(s,'coop',{type:'upgrade'})
  reject(s,'home',{type:'hen'})
  reject(s,'trade',{type:'feed'})
  reject(s,'home',{type:'sow',index:0})
  reject(s,'field',{type:'buy',good:'seed'})
  s=act(s,'coop',{type:'feed'})
  reject(s,'coop',{type:'hen'})
  s=wait(s,layingTime)
  reject(s,'field',{type:'collect'})
})

test('Quầy mở từ 05:00 đến trước 18:00, bán hạt và bắp, chỉ thu mua trứng',()=>{
  let s=fresh()
  const buy={type:'buy',good:'corn'},sell={type:'sell',good:'corn'}
  for (const hour of [0,4.99,18,23.99]) {
    reject(s,'trade',buy,hour)
    reject(s,'trade',sell,hour)
  }
  s=act(s,'trade',buy,5)
  assert.equal(s.farm.store.corn,2)
  assert.equal(s.pantry.coins,17)
  s=act(s,'trade',sell,17.99)
  assert.equal(s.farm.store.corn,1)
  assert.equal(s.pantry.coins,19)
  s=act(s,'trade',{type:'buy',good:'seed'})
  assert.equal(s.farm.store.seed,4)
  assert.equal(s.pantry.coins,18)
  reject(s,'trade',{type:'sell',good:'seed'})
  reject(s,'trade',{type:'buy',good:'egg'})
  reject(s,'trade',{type:'sell',good:'egg'})
})

test('Mua bán giỏ vườn bếp giữ đồng hồ thu hoạch, nguyên liệu mua nấu được ngay',()=>{
  let s=fresh()
  s.harvest=gather(s.harvest,'rice')
  for (const good of ingredients) {
    const before=s
    s=act(s,'trade',{type:'buy',good})
    assert.equal(quantity(s,good),quantity(before,good)+1)
    assert.equal(s.pantry.coins,before.pantry.coins-prices[good].buy)
    s=act(s,'trade',{type:'sell',good})
    assert.deepEqual(s.harvest,before.harvest)
    assert.equal(s.pantry.coins,before.pantry.coins-prices[good].buy+prices[good].sell)
  }
  s=act(s,'trade',{type:'buy',good:'fish'})
  const meal=cookMeal(s.harvest,s.pantry,'broth')
  assert.equal(meal.pantry.items.broth,1)
  assert.equal(meal.harvest.stock.rice,1)
  assert.equal(meal.harvest.stock.fish,0)
  assert.equal(meal.harvest.wait.rice,30)
})

test('Quầy từ chối khi hết tiền, kho đầy, mã hàng sai hoặc số xu sau bán không an toàn',()=>{
  for (const good of goods) {
    const s=fresh()
    s.pantry.coins=0
    reject(s,'trade',{type:'buy',good})
    s.pantry.coins=100
    const store=ingredients.includes(good)?s.harvest.stock:s.farm.store
    store[good]=maximum(good)
    reject(s,'trade',{type:'buy',good})
    s.pantry.coins=Number.MAX_SAFE_INTEGER
    reject(s,'trade',{type:'sell',good})
  }
  for (const good of ['__proto__','constructor','unknown']) reject(fresh(),'trade',{type:'buy',good})
})

test('Đọc bản lưu cũ giữ nguyên giỏ và túi, tránh vật cản mới, giới hạn dữ liệu nhà vườn bị lỗi',()=>{
  const {pantry,harvest}=fresh()
  pantry.coins=13
  harvest.stock.fish=2
  for (const {x,z} of farmBuildings) {
    const saved=decode(JSON.stringify({version:1,pantry,harvest,position:{x,z,yaw:0,pitch:0}}))
    assert.deepEqual(saved.position,{...marketEntry,yaw:0,pitch:.025})
    assert.deepEqual(saved.pantry,pantry)
    assert.deepEqual(saved.harvest,harvest)
    assert.deepEqual(saved.farm,newFarm())
  }
  for (const raw of [undefined,null,false,[],123,'']) assert.deepEqual(readFarm(raw),newFarm())
  assert.deepEqual(readFarm({level:10,hens:8,nest:15,feed:99,plots:[
    {left:-1},{left:growTime+1},{left:0,watered:'true'},{left:3}],
    store:{corn:500,seed:-1,egg:1.5}}),{
    dog:null,level:3,hens:3,nest:3,feed:0,plots:[null,null,{left:0,watered:false}],store:{corn:18,seed:0,egg:0},
  })
})

test('Khôi phục đủ năm điểm đến, cấp nhà, đàn gà, kho, luống và hai đồng hồ đang đếm',()=>{
  let s=fresh()
  s.pantry.coins=100
  s=act(s,'home',{type:'upgrade'})
  s=act(s,'coop',{type:'hen'})
  s=act(s,'coop',{type:'feed'})
  s=act(s,'field',{type:'sow',index:1})
  s=act(s,'field',{type:'water',index:1})
  s=wait(s,7)
  for (const site of farmPlaces) {
    const position={...site.approach,yaw:0,pitch:site.pitch}
    const saved=decode(encode(s,null,site.id,position))
    assert.deepEqual(saved,{...s,tracked:null,destination:site.id,position})
    assert.deepEqual(wait(saved,11).farm,wait(s,11).farm)
  }
})
