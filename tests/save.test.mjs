import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decode, encode, fresh } from '../src/save.ts'
import { newLayout } from '../src/decor.ts'
import { newOutfit } from '../src/outfit.ts'
import { newFarm } from '../src/farm.ts'
import { newHarvest } from '../src/harvest.ts'
import { newPantry, eatFood, buyFood } from '../src/pantry.ts'
import { knownIds, nextTask, objectives } from '../src/story.ts'
import { bounds, bridgeX, lake, start, taPa, tram } from '../src/terrain.ts'

const bridge = { x: bridgeX(-4), z: -4, yaw: 1.8, pitch: -.12 }
const read = data => decode(JSON.stringify({ version: 1, ...data }))

test('Mỗi hành trình mới có vị trí xuất phát và bộ sưu tập độc lập', () => {
  const initial = fresh()
  initial.position.x += 5
  initial.found.push('cam-0')
  initial.pages.push('cam')
  assert.deepEqual(fresh(), {
    pantry:newPantry(), cards:[], outfit:newOutfit(), layout:newLayout(), farm:newFarm(), harvest:newHarvest(),
    position: { ...start, yaw: 0, pitch: .025 },
    visited: [], met: [], found: [], pages: [], tracked: 'cam', destination: 'view',
  })
})

test('Bản lưu rỗng, hỏng hoặc sai phiên bản trở về hành trình mới', () => {
  for (const raw of [null, '', ' ', '{', 'null', '[]', 'false', '{"version":1,',
    '{"version":"1","visited":["cam"]}', '{"version":2,"found":["ket-0"]}']) {
    assert.deepEqual(decode(raw), fresh())
  }
})

test('Lưu và phục hồi vị trí trên cầu, góc nhìn và đích đặt tay', () => {
  const progress = { visited: ['rice', 'trasu'], met: ['boat'], found: ['ket-1'], pages: [] }
  const raw = encode({ ...progress, panel: 'pause', running: true }, null, 'trasu', bridge)
  const expected = { ...progress, cards:[], outfit:newOutfit(), layout:newLayout(), farm:newFarm(), harvest:newHarvest(), pantry:newPantry(1), tracked: null, destination: 'trasu', position: bridge }
  assert.deepEqual(JSON.parse(raw), { version: 1, ...expected })
  assert.deepEqual(decode(raw), expected)
})

test('Lọc mã sai và trùng, giữ lại manh mối hợp lệ của chương đang theo dõi', () => {
  const saved = read({
    visited: ['tapa', 'tapa', 'monk', null, {}, 'constructor'],
    met: ['herbalist', 'herbalist', '__proto__', 'cam'],
    found: ['dai-1', 'dai-1', 'dai-2', 1, false],
    pages: ['tapa', 'dai', 'dai-1'], tracked: 'dai', destination: 'dai-0',
  })
  assert.deepEqual(saved.visited, ['tapa'])
  assert.deepEqual(saved.met, ['herbalist'])
  assert.deepEqual(saved.found, ['dai-1'])
  assert.deepEqual(saved.pages, [])
  assert.equal(saved.tracked, 'dai')
  assert.equal(nextTask(saved, saved.tracked), 'dai-0')
  assert.ok(knownIds.visited.includes(saved.destination))
  assert.deepEqual(read({ visited: 'cam', met: 7, found: {}, pages: null, tracked: 'view', destination: 'boat' }), fresh())
  const manual = read({ tracked: 'khong-co', destination: 'tapa' })
  assert.equal(manual.tracked, null)
  assert.equal(manual.destination, 'tapa')
})

test('Loại vị trí dưới nước, ngoài biên hoặc góc nhìn sai mà vẫn giữ tiến trình', () => {
  const invalid = [
    null, {}, { ...bridge, yaw: null }, { ...bridge, x: '5' },
    { ...bridge, x: bounds.west + 1 }, { ...bridge, x: bounds.east - 1 },
    { ...bridge, z: bounds.north + 1 }, { ...bridge, z: bounds.south - 1 },
    { ...bridge, yaw: 1e8 }, { ...bridge, yaw: -1e8 },
    { ...bridge, pitch: -.27 }, { ...bridge, pitch: 1.05 },
    ...[lake, taPa, tram].map(({ x, z }) => ({ ...bridge, x, z })),
  ]
  for (const position of invalid) {
    const restored = read({ position, found: ['coto-1'], tracked: 'coto' })
    assert.deepEqual(restored.position, fresh().position)
    assert.equal(restored.tracked, 'coto')
    assert.deepEqual(restored.found, ['coto-1'])
  }
})

test('Thiếu một bước thì chỉ loại trang của nhiệm vụ chưa đủ điều kiện', () => {
  for (const id of knownIds.pages) {
    for (const required of objectives[id].slice(0, -1)) {
      const partial = structuredClone(knownIds)
      for (const key of ['visited', 'met', 'found'])
        partial[key] = partial[key].filter(value => value !== required)
      const restored = read({ ...partial, tracked: id })
      assert.deepEqual(restored.pages, knownIds.pages.filter(page => page !== id))
      assert.equal(restored.tracked, id)
      assert.equal(nextTask(restored, id), required)
    }
  }
  const unsolved = read({ ...knownIds, pages: [], tracked: 'cam' })
  assert.deepEqual(unsolved.pages, [])
  assert.equal(nextTask(unsolved, 'cam'), 'cam')
})

test('Phục hồi đủ bảy trang, bỏ theo dõi chương đã xong và giữ kết quả qua lần lưu tiếp', () => {
  const saved = read({ ...knownIds, pages: [...knownIds.pages.toReversed(), 'cam'], tracked: 'ket',
    destination: 'ket', position: bridge })
  assert.equal(saved.pages.length, 7)
  assert.deepEqual(saved, { ...knownIds, cards:[], outfit:newOutfit(), layout:newLayout(), farm:newFarm(), harvest:newHarvest(), pantry:newPantry(14,7), position: bridge, tracked: null, destination: 'ket' })
  assert.deepEqual(decode(encode(saved, saved.tracked, saved.destination, saved.position)), saved)
})

test('Túi cũ nhận xu theo manh mối hợp lệ một lần, giữ số dư, món ăn và thời gian chạy',()=>{
  const old=read({...knownIds,found:[...knownIds.found,'sai','ket-0']})
  assert.equal(old.pantry.coins,104)
  const pantry=eatFood(buyFood(buyFood(old.pantry,'baker'),'greens'),'baker')
  const raw=encode({...old,pantry},null,'market',bridge)
  assert.deepEqual(decode(raw).pantry,pantry)
  assert.equal(pantry.coins,96)
  assert.equal(pantry.boost,30)
})
