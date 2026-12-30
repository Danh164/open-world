import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseWorld, tick } from '../src/calendar.ts'
import { evolveWeather, forecast, initialWeather, weatherOptions } from '../src/weather.ts'

test('Sương sáng, mưa chiều và các đợt mưa bổ sung trong mùa nước nổi',()=>{
  const auto=(hour,season='dry')=>forecast({hour,season},'auto')
  assert.equal(auto(6),'fog')
  assert.equal(auto(7),'clear')
  assert.equal(auto(7,'flood'),'fog')
  assert.equal(auto(8),'clear')
  assert.equal(auto(9),'clear')
  assert.equal(auto(9,'flood'),'rain')
  assert.equal(auto(15.5),'rain')
  assert.equal(auto(17.5,'flood'),'clear')
  assert.equal(auto(20.5,'flood'),'rain')
  assert.equal(auto(22,'flood'),'clear')
})

test('Thời tiết chọn tay không đổi theo giờ và mùa, lưu cùng thế giới',()=>{
  for (const mode of weatherOptions) {
    const {time,weatherMode,best}=parseWorld(JSON.stringify({weatherMode:mode, hour:23.8, season:'flood', best:10}))
    assert.equal(weatherMode,mode)
    assert.equal(best,10)
    tick(time,9)
    assert.equal(time.season,'dry')
    assert.equal(forecast(time,weatherMode),mode==='auto'?'clear':mode)
  }
  for (const raw of [null,'{','{}','{"weatherMode":"toString"}','{"weatherMode":["rain"]}']) {
    assert.equal(parseWorld(raw).weatherMode,'auto')
  }
})

test('Cường độ mưa và sương chuyển dần, mặt đất khô chậm sau mưa',()=>{
  const w=initialWeather('clear')
  for (let i=0; i<60; i++) evolveWeather(w,'rain',1/60)
  assert.ok(w.rain>0 && w.rain<1 && w.wet>0 && w.wet<w.rain)
  for (let i=0; i<200; i++) evolveWeather(w,'rain',1/60)
  assert.equal(w.rain,1)
  assert.equal(w.fog,.4)
  assert.equal(w.wet,1)
  for (let i=0; i<160; i++) evolveWeather(w,'fog',1/30)
  assert.equal(w.rain,0)
  assert.equal(w.fog,1)
  assert.ok(w.wet>.75 && w.wet<1)
  const previous={...w}
  evolveWeather(w,'clear',0)
  assert.deepEqual(w,previous)
  for (let i=0; i<1000; i++) evolveWeather(w,'clear',1/30)
  assert.deepEqual(w,{...initialWeather('clear'),elapsed:w.elapsed})
})
