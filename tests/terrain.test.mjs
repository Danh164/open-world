import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bounds, goal, heightAt, lake, pathWidth, pathX, randomSequence, start, tower } from '../src/terrain.ts'

test('Mặt đất hữu hạn trên toàn khu vực và hồ nằm dưới mực nước', () => {
  for (let x = bounds.west; x <= bounds.east; x += 2) {
    for (let z = bounds.north; z <= bounds.south; z += 2) {
      assert.ok(Number.isFinite(heightAt(x, z)))
    }
  }
  assert.ok(heightAt(lake.x, lake.z) < 0)
})

test('Vị trí xuất phát, điểm ngắm cảnh và chân tháp nằm trên đường mòn', () => {
  for (const { x, z } of [start, goal, tower]) {
    assert.ok(Math.abs(pathX(z) - x) < pathWidth(z))
  }
  assert.equal(heightAt(tower.x, tower.z), tower.y)
  assert.ok(heightAt(goal.x, goal.z) > heightAt(start.x, start.z))
})

test('Đường mòn liên tục, khô ráo và không vượt độ dốc có thể đi bộ', () => {
  for (const side of [-0.9, 0, 0.9]) {
    let previous
    for (let z = start.z; z >= tower.z; z -= 0.25) {
      const x = pathX(z) + side * pathWidth(z)
      const y = heightAt(x, z)
      assert.ok(y > 0.6)
      if (previous) {
        const angle = Math.atan2(Math.abs(y - previous.y), Math.hypot(x - previous.x, 0.25))
        assert.ok(angle < Math.PI * 0.29, 'Đoạn quá dốc ở z = ' + z)
      }
      previous = { x, y }
    }
  }
})

test('Cùng hạt giống cho ra cùng bố cục cảnh', () => {
  const a = randomSequence(72), b = randomSequence(72)
  for (let i = 0; i < 500; i++) {
    const value = a()
    assert.ok(value >= 0 && value < 1)
    assert.equal(value, b())
  }
})
