import { test } from 'node:test'
import assert from 'node:assert/strict'
import { floorAt, peaks, start } from '../src/terrain.ts'
import { distance, placeById, places, routeTo, trailDistance } from '../src/trails.ts'
import { vendors } from '../src/vendors.ts'
import {
  actionRange, chapterById, chapters, closestSpot, correctAnswer, emptyProgress, ending,
  goalFor, isDone, knownIds, nextTask, notes, objectives, people, spotById, spots, taskName,
} from '../src/story.ts'

test('Bảy núi có đủ trang nhật ký, 14 kỷ vật, bốn nhân vật chính và bốn người bán ở chợ', () => {
  assert.deepEqual(knownIds.pages.toSorted(), peaks.map(p => p.id).sort())
  assert.deepEqual(knownIds.met.toSorted(), ['baker', 'boat', 'broth', 'greens', 'herbalist', 'monk', 'orchard', 'sugar'])
  assert.deepEqual(knownIds.visited.toSorted(), Object.keys(notes).sort())
  assert.equal(knownIds.found.length, 14)
  assert.equal(spots.length, 25)
  assert.equal(new Set(spots.map(s => s.id)).size, spots.length)
  assert.equal(new Set(chapters.map(c => c.page)).size, 7)
  assert.ok(ending.trim())
  for (const p of places) assert.ok(notes[p.id].trim())
  for (const p of people) {
    assert.ok(p.name && p.work && p.dish && p.taste && p.lines.length)
    assert.equal(spotById[p.role].person, p)
    assert.equal(spotById[p.role].action, 'talk')
  }
  for (const c of chapters) {
    assert.equal(chapterById[c.id], c)
    assert.ok(c.title && c.aim && c.page && c.question && c.hint)
    const route = objectives[c.id]
    assert.equal(route.at(-1), c.id)
    assert.equal(spotById[c.id].action, 'page')
    const items = spots.filter(s => s.chapter === c.id && s.action === 'pick')
    assert.equal(items.length, 2)
    for (const item of items) {
      assert.ok(item.model && item.name && item.clue)
      assert.ok(knownIds.found.includes(item.id) && route.includes(item.id))
    }
    if (c.visit) assert.ok(route.includes(c.visit) && placeById[c.visit])
    for (const p of people.filter(p => p.chapter === c.id)) assert.ok(route.includes(p.role))
    for (const id of route) {
      assert.equal(goalFor(id).id, id)
      assert.ok(taskName(id).trim())
    }
  }
})

test('Mỗi nhân vật có lời chào và hai câu hỏi với hai lời đáp riêng', () => {
  for (const person of [...people, ...vendors]) {
    assert.equal(person.lines.length, 2, person.name)
    const turns = [person.greeting, ...person.lines.flatMap(({ask, reply}) => [ask, reply])]
    assert.ok(turns.every(text => text.trim()), person.name)
    assert.equal(new Set(turns).size, turns.length, person.name)
  }
})

test('Đường đi đến từng nhân vật, kỷ vật và trang sổ có nền khô hoặc cầu gỗ', () => {
  for (const s of spots) {
    assert.ok(placeById[s.home])
    assert.ok(trailDistance(s.x, s.z) < actionRange, s.name)
    for (const point of [s, s.approach]) assert.ok(floorAt(point.x, point.z) > .24, s.name)
    const route = routeTo(start, s)
    assert.ok(route.length > 1, s.name)
    assert.equal(distance(route.at(-1), s), 0)
    assert.ok(distance(route.at(-2), s) < actionRange, s.name)
    for (const point of route) assert.ok(floorAt(point.x, point.z) > .24, s.name)
  }
})

test('Chỉ tương tác trong tầm, không nhặt lại đồ và vẫn có thể gặp lại nhân vật', () => {
  const p = emptyProgress()
  for (const spot of spots) {
    const nearby = { x: spot.x + actionRange - .01, z: spot.z }
    const outside = { x: spot.x + actionRange + .01, z: spot.z }
    assert.equal(closestSpot(p, nearby, spot.id), spot)
    assert.notEqual(closestSpot(p, outside, spot.id), spot)
    const field = { talk: 'met', pick: 'found', page: 'pages' }[spot.action]
    p[field].push(spot.id)
    assert.ok(isDone(p, spot.id))
    assert.equal(closestSpot(p, spot, spot.id), spot.action === 'talk' ? spot : undefined)
  }
  assert.deepEqual(emptyProgress(), { visited: [], met: [], found: [], pages: [] })
})

test('Còn thiếu một manh mối thì nhiệm vụ chỉ đúng bước cần làm trước câu đố', () => {
  for (const { id } of chapters) {
    const p = { ...structuredClone(knownIds), pages: [] }
    assert.equal(nextTask(p, id), id)
    assert.equal(isDone(p, id), false, 'Ghé đỉnh không tự mở trang sổ')
    for (const step of objectives[id].slice(0, -1)) {
      const incomplete = structuredClone(p)
      for (const field of ['visited', 'met', 'found']) {
        incomplete[field] = incomplete[field].filter(item => item !== step)
      }
      assert.equal(nextTask(incomplete, id), step)
    }
  }
})

test('Mỗi núi đều có thể làm trước hoặc sau bất kỳ nhóm núi nào khác', () => {
  // Duyệt đủ 128 tập con của bảy chương, đảo thứ tự thu thập kỷ vật.
  for (let mask = 0; mask < 2 ** chapters.length; mask++) {
    const p = emptyProgress()
    for (const [i, c] of chapters.entries()) {
      if (!(mask & (1 << i))) continue
      p.found.push(...spots.filter(s => s.chapter === c.id && s.action === 'pick').map(s => s.id).reverse())
      if (c.visit) p.visited.push(c.visit)
      p.met.push(...people.filter(person => person.chapter === c.id).map(person => person.role))
      assert.equal(nextTask(p, c.id), c.id)
      p.pages.push(c.id)
    }
    for (const { id } of chapters)
      assert.equal(nextTask(p, id), p.pages.includes(id) ? undefined : objectives[id][0])
  }
})

test('Câu đố chỉ nhận đáp án đầy đủ, đúng lựa chọn và đúng thứ tự', () => {
  assert.equal(correctAnswer('khong-ton-tai', []), false)
  for (const { id, options, solution } of chapters) {
    assert.ok(solution.length > 0 && new Set(solution).size === solution.length)
    assert.ok(solution.every(i => Number.isInteger(i) && options[i]?.trim()))
    assert.equal(correctAnswer(id, [...solution]), true)
    assert.equal(correctAnswer(id, solution.slice(1)), false)
    assert.equal(correctAnswer(id, [...solution, 0]), false)
    assert.equal(correctAnswer(id, [-1, ...solution.slice(1)]), false)
    if (solution.length > 1) assert.equal(correctAnswer(id, solution.toReversed()), false)
    else for (const i of options.keys()) assert.equal(correctAnswer(id, [i]), i === solution[0])
  }
})
