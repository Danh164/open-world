import { test } from 'node:test'
import assert from 'node:assert/strict'
import { newOutfit, readOutfit, slots, wardrobe } from '../src/outfit.ts'

test('Bản lưu cũ dùng bộ áo kem, nón lá, khăn đỏ, ba lô da và quần xanh',()=>{
  for (const raw of [null,undefined,[],'',{}]) assert.deepEqual(readOutfit(raw),newOutfit())
  const first=newOutfit()
  first.hat=2
  assert.equal(newOutfit().hat,0)
})

test('Tủ đồ giữ từng món hợp lệ và chỉ thay lại món lỗi',()=>{
  const outfit={shirt:2,pants:3,scarf:4,hat:4,pack:4}
  assert.deepEqual(readOutfit(JSON.parse(JSON.stringify(outfit))),outfit)
  for (const key of slots) {
    for (const index of [-1,.1,'1',null,wardrobe[key].length,Infinity]) {
      assert.deepEqual(readOutfit({...outfit,[key]:index,extra:5}),{...outfit,[key]:0})
    }
  }
})
