import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readyLine, pullLine, advanceLine, biteWindow } from '../src/angling.ts'

test('Giật cần sớm thì trượt, có thể thả lại và bắt được một con khi phao chìm',()=>{
  const first=pullLine(readyLine(),false,()=>0)
  const early=pullLine(advanceLine(first,1799),false)
  assert.equal(early.phase,'early')
  const second=pullLine(early,false,()=>.8)
  assert.ok(second.remaining>first.remaining)
  const bite=advanceLine(second,second.remaining)
  assert.deepEqual(bite,{phase:'bite',remaining:biteWindow})
  const caught=pullLine(advanceLine(bite,biteWindow-1),false)
  assert.equal(caught.phase,'caught')
  assert.equal(pullLine(caught,false).phase,'waiting')
})

test('Qua hạn thì cá thoát, đầy giỏ không cho thả hay nhận thêm cá',()=>{
  const first=pullLine(readyLine(),false)
  assert.equal(advanceLine(first,0).remaining,first.remaining)
  const bite=advanceLine(first,first.remaining+50)
  assert.equal(bite.remaining,biteWindow-50)
  assert.equal(advanceLine(bite,biteWindow-50).phase,'late')
  assert.equal(advanceLine(first,first.remaining+4000).phase,'late')
  assert.equal(pullLine(bite,true).phase,'full')
  assert.equal(pullLine(readyLine(),true).phase,'full')
})
