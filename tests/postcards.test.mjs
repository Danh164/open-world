import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cardFor, closed, contacts, giftCount, giftReady, giftStop, postcards, present } from '../src/postcards.ts'
import { decode, encode, fresh } from '../src/save.ts'
import { closestSpot, knownIds } from '../src/story.ts'
import { insideBuilding } from '../src/village.ts'
import { marketAction } from '../src/vendors.ts'
import { farmAt, farmObstacle } from '../src/homestead.ts'
import { gardenObstacle, siteAt } from '../src/harvest.ts'
import { floorAt } from '../src/terrain.ts'

test('Mỗi người có đúng một bưu thiếp, một lời đáp và một lời của ông',()=>{
  assert.deepEqual(postcards.map(c=>c.role).sort(),knownIds.met.toSorted())
  assert.equal(contacts.length,8)
  for (const field of ['title','note','reply','offer','hint']) {
    const text=postcards.map(c=>c[field].trim())
    assert.ok(text.every(Boolean))
    assert.equal(new Set(text).size,8)
  }
})

test('Điểm hẹn an toàn, trong tầm trò chuyện và tôn trọng giờ chợ',()=>{
  const s=fresh()
  for (const card of postcards) {
    for (const trip of ['recipient','supply']) {
      const stop=giftStop(card,trip)
      const p=stop.approach
      assert.ok(floorAt(p.x,p.z)>.18 && !insideBuilding(p) && !gardenObstacle(p) && !farmObstacle(p),card.role)
      assert.equal(closed(stop,5),false)
      assert.equal(closed(stop,18),stop.kind==='market')
      const action=siteAt(p)?.id ?? farmAt(p)?.id ?? marketAction(p,8) ?? closestSpot(s,p,'monk')?.id
      assert.equal(action,trip==='recipient'?card.role:stop.id)
      if (stop.kind==='market') assert.equal(marketAction(p,4.9),'market-closed')
    }
  }
})

test('Mỗi món chỉ trừ một lần, giữ nguyên xu, hiệu ứng, nhiệm vụ và các kho còn lại',()=>{
  const s=fresh()
  s.met=[...knownIds.met]
  s.pantry.boost=44
  for (const stock of [s.pantry.items,s.harvest.stock,s.farm.store]) {
    for (const key of Object.keys(stock)) stock[key]=2
  }
  let state=s
  for (const card of postcards.toReversed()) {
    const before=structuredClone(state)
    assert.equal(giftReady(state,card.role),true)
    const changes=present(state,card.role)
    assert.ok(changes)
    assert.deepEqual(state,before)
    state={...state,...changes}
    const expected=before
    expected.cards.push(card.role)
    const store=[expected.pantry.items,expected.harvest.stock,expected.farm.store].find(t=>Object.hasOwn(t,card.item))
    store[card.item]--
    assert.deepEqual(state,expected)
    assert.equal(giftCount(state,card),1)
    assert.equal(giftReady(state,card.role),false)
    assert.equal(present(state,card.role),null)
  }
  assert.deepEqual(decode(encode(state,state.tracked,state.destination,state.position)),state)
})

test('Chặn quà thiếu, chưa gặp đúng người hoặc mã không tồn tại',()=>{
  const s=fresh()
  assert.equal(giftReady(s,'herbalist'),true)
  assert.equal(present(s,'herbalist'),null)
  s.met=[...knownIds.met]
  for (const card of postcards) {
    if (card.role!=='herbalist') assert.equal(present(s,card.role),null)
  }
  for (const id of ['','constructor','__proto__','cam','unknown']) {
    assert.equal(cardFor(id),undefined)
    assert.equal(giftReady(s,id),false)
    assert.equal(present(s,id),null)
  }
})

test('Lưu cũ, thẻ lặp, thẻ của người chưa gặp và dữ liệu hỏng',()=>{
  const old={version:1,met:['monk','baker','greens'],found:['cam-0']}
  const read=cards=>decode(JSON.stringify({...old,cards}))
  assert.deepEqual(read().cards,[])
  assert.deepEqual(read('monk').cards,[])
  const s=read(['greens','boat',null,0,'__proto__','monk','greens',{}])
  assert.deepEqual(s.cards,['greens','monk'])
  assert.deepEqual(s.found,['cam-0'])
  assert.equal(s.pantry.coins,23)
  assert.deepEqual(fresh().cards,[])
})
