import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buyFood, capacity, eatFood, itemCount, itemPrices, itemSeconds, keepsakeBonus,
  maxBoost, newPantry, pageBonus, raceBonus, readPantry, reward,
} from '../src/pantry.ts'
import { vendors } from '../src/vendors.ts'

test('Túi mới có 20 xu, bản lưu cũ được cộng thưởng đúng một lần',()=>{
  const first=newPantry()
  first.items.baker=1
  assert.deepEqual(newPantry(),{coins:20,items:{baker:0,orchard:0,greens:0,broth:0},boost:0})
  const old=readPantry(undefined,14,7)
  assert.equal(old.coins,104)
  const purchased=buyFood(old,'broth')
  assert.deepEqual(readPantry(JSON.parse(JSON.stringify(purchased)),14,7),purchased)
  assert.equal(readPantry({coins:0},14,7).coins,0)
})

test('Mua và dùng từng món đúng giá và thời lượng, không thay đổi túi ban đầu',()=>{
  for (const [i,{role}] of vendors.entries()) {
    const p=newPantry()
    Object.freeze(p.items)
    Object.freeze(p)
    const bought=buyFood(p,role)
    assert.equal(itemPrices[role],3+i)
    assert.equal(bought.coins,20-itemPrices[role])
    assert.equal(bought.items[role],1)
    assert.equal(itemCount(bought),1)
    const eaten=eatFood(bought,role)
    assert.equal(itemSeconds[role],30+10*i)
    assert.equal(eaten.boost,itemSeconds[role])
    assert.equal(itemCount(eaten),0)
    assert.equal(eaten.coins,bought.coins)
    assert.equal(itemCount(bought),1)
    assert.equal(eatFood(eaten,role),null)
  }
})

test('Túi chứa tám phần, chỉ mua được khi đủ xu và còn chỗ',()=>{
  let p=reward(newPantry(),4)
  for (let i=0;i<8;i++) p=buyFood(p,'baker')
  assert.equal(itemCount(p),capacity)
  assert.equal(p.coins,0)
  assert.equal(buyFood(reward(p,raceBonus),'orchard'),null)
  p=eatFood(p,'baker')
  assert.equal(buyFood(p,'baker'),null)
  assert.equal(buyFood(reward(p,keepsakeBonus),'baker').coins,0)
})

test('Dùng nhiều phần cộng dồn tới 180 giây, từ chối nếu vượt dù chỉ một phần giây',()=>{
  const p=buyFood(newPantry(),'broth')
  const active=readPantry({...p,boost:120.25})
  assert.equal(active.boost,120.25)
  assert.equal(eatFood(active,'broth'),null)
  assert.equal(active.items.broth,1)
  assert.equal(eatFood({...active,boost:120},'broth').boost,maxBoost)
})

test('Chỉ nhận đúng bốn món, lọc số lượng và thời gian không hợp lệ khi đọc túi',()=>{
  const p=readPantry(JSON.parse('{"coins":17,"items":{"baker":5,"broth":7,"__proto__":1,"sai":3},"boost":99}'))
  assert.deepEqual(p,{coins:17,items:{baker:5,orchard:0,greens:0,broth:3},boost:99})
  for (const role of ['sai','toString','__proto__','constructor']) {
    assert.equal(buyFood(newPantry(),role),null)
    assert.equal(eatFood(p,role),null)
  }
  for (const value of [null,undefined,Infinity,NaN,-1,2**60,'6',{},true]) {
    assert.deepEqual(readPantry({coins:value,items:{baker:value},boost:value},1),newPantry(1))
  }
  assert.deepEqual(readPantry({coins:.2,items:{broth:1.9},boost:181}),newPantry())
})

test('Cộng xu cho kỷ vật, trang nhật ký và cuộc đua trong giới hạn số nguyên an toàn',()=>{
  const p=newPantry()
  assert.equal(reward(reward(reward(p,keepsakeBonus),pageBonus),raceBonus).coins,37)
  assert.equal(p.coins,20)
  for (const amount of [-9,Infinity,NaN,2.5,2**55]) assert.deepEqual(reward(p,amount),p)
  assert.equal(reward(p,Number.MAX_SAFE_INTEGER).coins,Number.MAX_SAFE_INTEGER)
})
