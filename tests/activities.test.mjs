import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clockText, daySeconds, floodLevel, parseWorld, tick } from '../src/calendar.ts'
import {
  bikeRestricted, boatPosition, boatStarts, gates, landing, newHeat, raceLength, raceStep, steer,
} from '../src/activities.ts'
import { channelX, floorAt, heightAt, khmer, onDeck, quarryDistance, start, statue, tower } from '../src/terrain.ts'

test('Qua nửa đêm đổi mùa, hai ngày trọn vẹn giữ nguyên mùa', () => {
  const time = { hour: 23.5, season: 'dry' }
  tick(time, daySeconds / 24)
  assert.equal(clockText(time.hour), '00:30')
  assert.equal(time.season, 'flood')
  tick(time, 2 * daySeconds)
  assert.deepEqual(time, { hour: .5, season: 'flood' })
  tick(time, daySeconds)
  assert.equal(time.season, 'dry')
})

test('Khôi phục giờ, mùa và kỷ lục độc lập khi dữ liệu lưu bị lỗi', () => {
  const fallback = { time: { hour: 8, season: 'dry' }, best: 0, weatherMode: 'auto' }
  for (const raw of [null, '{', '{"hour":24,"season":"rain","best":-1}']) assert.deepEqual(parseWorld(raw), fallback)
  const valid = { hour: 17.5, season: 'flood', best: 8.91 }
  assert.deepEqual(parseWorld(JSON.stringify(valid)), { time: { hour: 17.5, season: 'flood' }, best: 8.91, weatherMode: 'auto' })
  assert.deepEqual(parseWorld('{"hour":"9","best":11}'), { ...fallback, best: 11 })
})

test('Lên bờ an toàn mùa nước nổi, xe máy tránh cầu và nơi thờ tự', () => {
  for (const place of ['trasu', 'tapa']) for (const z of [-53, 0, 45]) {
    const { x, z: shore } = landing(place, z)
    assert.ok(floorAt(x, shore) > floodLevel)
    assert.equal(onDeck(x, shore), place === 'trasu')
  }
  for (const site of [tower, statue, khmer, landing('trasu', 0)]) assert.ok(bikeRestricted(site))
  assert.equal(bikeRestricted(start), '')
})

test('Xe và xuồng tăng tốc dần, phanh dừng và lùi chậm hơn tiến', () => {
  for (const [mode, limit] of [['bike', 15], ['boat', 5.6]]) {
    const drive = { speed: 0, heading: 0 }
    for (let i = 0; i < 180; i++) {
      const prev = drive.speed
      steer(drive, mode, 1, 0, false, 1/60)
      assert.ok(drive.speed > prev && drive.speed <= limit)
    }
    assert.ok(drive.speed > .99 * limit)
    steer(drive, mode, 1, 0, true, .5)
    assert.ok(drive.speed >= 0 && drive.speed < .05)
    steer(drive, mode, -1, -1, false, 1)
    assert.ok(drive.speed < 0 && drive.speed > -limit && drive.heading < 0)
  }
})

test('Xuồng đi được và vẫn ở trong lòng hồ hoặc luồng nước khi chèo sát bờ', () => {
  for (const [place, origin] of Object.entries(boatStarts)) {
    const first = boatPosition(place, origin, origin.yaw, 1)
    assert.ok(place === 'trasu' ? first.z < origin.z : first.x < origin.x)
    for (let i = 0; i < 16; i++) {
      let p = origin
      for (let j = 0; j < 110; j++) {
        p = boatPosition(place, p, i*Math.PI/8, 1)
        assert.ok(heightAt(p.x, p.z) < -.4 && !onDeck(p.x, p.z))
        if (place === 'tapa') assert.ok(quarryDistance(p.x, p.z) < .84)
        else {
          const center = channelX(p.z)
          assert.ok(p.z >= -53 && p.z <= 45 && p.x >= center - 2.05 && p.x <= center + 1.4)
        }
      }
    }
  }
})

test('Đua bò qua đủ cổng thắng, bỏ lái hoặc trượt mọi cổng đều thua', () => {
  for (const aim of [1, 0, -1]) {
    const r = newHeat()
    raceStep(r, 1, true, 1)
    assert.ok(r.countdown > 0 && r.run === 0 && r.time === 0)
    for (let frame = 0; frame < 1800 && !r.finished; frame++) {
      const target = aim * (gates[r.gate]?.offset ?? 0)
      raceStep(r, Math.sign(target - r.offset), aim !== 0, 1/60)
      assert.ok(r.energy >= 0 && r.energy <= 1)
    }
    assert.ok(r.finished && r.run === raceLength && r.gate === gates.length)
    assert.equal(r.rival < raceLength, aim === 1)
    if (aim === 1) assert.equal(r.cleared, gates.length)
    if (aim === -1) assert.ok(r.cleared === 0 && r.energy === 0)
    const result = { ...r }
    raceStep(r, 1, true, 1/60)
    assert.deepEqual(r, result)
  }
})
