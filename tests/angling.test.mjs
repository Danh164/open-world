import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readyLine, pullLine, advanceLine, biteWindow, castTime, nibbleTime, landTime, waitingTime, weight } from '../src/angling.ts'

function hooked(seed) {
  const cast=readyLine(false,()=>seed)
  const bite=advanceLine(cast,castTime+waitingTime(cast)+nibbleTime+.12)
  assert.equal(bite.phase,'bite')
  return pullLine(bite,false)
}

test('Phao chạm nước, cá rỉa mồi trước khi cắn. Giật sớm ở cả hai thời điểm đều trượt',()=>{
  const cast=readyLine(false,()=>0)
  assert.equal(cast.phase,'casting')
  assert.equal(pullLine(cast,false),cast)
  const wait=advanceLine(cast,castTime)
  assert.equal(wait.phase,'waiting')
  assert.equal(pullLine(wait,false).phase,'early')
  const nibble=advanceLine(wait,waitingTime(wait))
  assert.equal(nibble.phase,'nibble')
  const early=pullLine(nibble,false)
  assert.equal(early.phase,'early')
  const retry=pullLine(early,false,()=>.91)
  assert.equal(retry.phase,'casting')
  assert.ok(waitingTime(retry)>waitingTime(cast))
  assert.ok(weight(retry)>weight(cast))
})

test('Giật đúng lúc chỉ mắc câu. Trễ, kéo liên tục hoặc buông quá lâu đều hụt cá',()=>{
  const cast=readyLine(false,()=>.4)
  const bite=advanceLine(cast,castTime+waitingTime(cast)+nibbleTime+.05)
  assert.equal(advanceLine(bite,biteWindow).phase,'late')
  assert.equal(pullLine(advanceLine(bite,biteWindow-.06),false).phase,'fight')
  for(const seed of [0,.24,.5,.81,.999]) {
    const fish=hooked(seed)
    assert.equal(fish.progress,0)
    assert.equal(pullLine(fish,false),fish)
    assert.equal(advanceLine(fish,5,true).phase,'broken')
    assert.equal(advanceLine(fish,5,false).phase,'escaped')
    assert.equal(advanceLine(fish,0),fish)
    assert.equal(advanceLine(fish,NaN),fish)
  }
})

test('Có thể thu dây từng nhịp cho mọi cỡ cá ở 20, 30, 60 và 120 FPS',()=>{
  for (const fps of [20,30,60,120]) for (let i=0;i<19;i++) {
    let fish=hooked(i/19), held=true
    for(let frame=0;frame<fps*15 && fish.phase==='fight';frame++) {
      if (fish.tension>=.73) held=false
      if (fish.tension<.31) held=true
      fish=advanceLine(fish,1/fps,held)
      assert.ok(fish.tension>=0 && fish.tension<=1)
      assert.ok(fish.progress>=0 && fish.progress<=1)
    }
    assert.equal(fish.phase,'landing')
    assert.equal(pullLine(fish,false),fish)
    const result=advanceLine(fish,landTime)
    assert.equal(result.phase,'caught')
    assert.equal(advanceLine(result,100).phase,'caught')
    assert.equal(pullLine(result,false).phase,'casting')
  }
})

test('Nhịp giằng độc lập tốc độ khung hình, giỏ đầy không thể thả tiếp',()=>{
  const a=hooked(.35)
  const b=advanceLine(a,.9,true)
  let split=a
  for (let i=0;i<90;i++) split=advanceLine(split,.01,true)
  assert.ok(Math.abs(split.progress-b.progress)<.001)
  assert.ok(Math.abs(split.tension-b.tension)<.001)
  assert.equal(readyLine(true).phase,'full')
  assert.equal(pullLine(a,true).phase,'full')
  assert.equal(advanceLine(readyLine(true),100).phase,'full')
})
