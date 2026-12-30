import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server = await createServer({
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 5189, hmr: false },
})
const errors = []
let browser

try {
  await server.listen()
  const url = server.resolvedUrls?.local[0]
  assert.ok(url, 'Không tìm thấy địa chỉ máy chủ Vite')

  browser = await chromium.launch({
    channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage({ viewport: { width: 640, height: 360 }, hasTouch: true })
  const button = name => page.getByRole('button', { name, exact:true })
  page.on('pageerror', error => errors.push(error.stack ?? error.message))
  await page.addInitScript(() => {
    localStorage.setItem('that-son:settings:1', 'low')
    window.sounds = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.sounds.push(this.loop ? 'forest' : this.playbackRate.value < .85 ? 'land'
        : this.playbackRate.value > 1.2 ? 'jump' : 'step')
      return start.apply(this, args)
    }
  })
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.getByRole('progressbar').waitFor()
  await page.evaluate(async () => {
    const resource = performance.getEntriesByType('resource').find(r => r.name.includes('/src/game.ts'))
    if (!resource) throw new Error('Không tìm thấy mô-đun trạng thái trò chơi')
    window.game = await import(resource.name)
  })
  await page.waitForFunction(() => game.useGame.getState().ready)
  await page.locator('#splash').waitFor({ state: 'detached' })
  assert.deepEqual(await page.evaluate(() => window.sounds), [])
  const run = button('Chạy')
  await run.tap()
  assert.equal(await run.getAttribute('aria-pressed'), 'true')
  await run.tap()
  assert.equal(await run.getAttribute('aria-pressed'), 'false')

  const position = () => page.evaluate(() => ({ ...game.location }))
  const keys = page.keyboard
  const start = await position()
  await keys.down('w')
  await page.waitForFunction(z => game.location.z < z - 2, start.z)
  await keys.up('w')
  const beforeJump = await position()
  await keys.press('Space')
  await page.waitForFunction(y => game.location.y > y + 0.7, beforeJump.y)
  await page.waitForFunction(y => Math.abs(game.location.y - y) < 0.1, beforeJump.y)
  await page.waitForFunction(() => ['forest', 'step', 'jump', 'land'].every(kind => window.sounds.includes(kind)))
  console.log('Đã thử màn hình tải, nút chạy cảm ứng và âm thanh khi đi, nhảy và tiếp đất.')

  await keys.press('Escape')
  const pause = page.getByRole('dialog', { name: 'Tạm dừng' })
  await pause.waitFor()
  const stopped = await position()
  await keys.down('w')
  await page.waitForTimeout(300)
  await keys.up('w')
  assert.deepEqual(await position(), stopped, 'Nhân vật vẫn di chuyển khi tạm dừng')
  await button('Cài đặt').tap()
  await button('Tắt âm thanh').tap()
  assert.equal(await page.getByRole('slider').inputValue(), '0')
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('that-son:sound:1')).muted), true)
  await button('Bật âm thanh').tap()
  assert.equal(await page.getByRole('slider').inputValue(), '65')
  await button('Tiếp tục khám phá').tap()
  await pause.waitFor({ state: 'hidden' })
  await keys.press('r')
  await page.waitForFunction(p => Math.hypot(game.location.x - p.x, game.location.z - p.z) < 0.1, start)
  console.log('Đã tạm dừng, tiếp tục và trở về đầu đường mòn.')

  await page.evaluate(() => { game.view.yaw = Math.atan2(10, 68) })
  await keys.down('Shift')
  await keys.down('Shift')
  await keys.up('Shift')
  assert.equal(await run.getAttribute('aria-pressed'), 'true', 'Giữ Shift không được đảo chế độ nhiều lần')
  await keys.down('w')
  await page.getByRole('dialog', { name: 'Điểm ngắm cảnh' }).waitFor({ timeout: 45000 })
  await keys.up('w')
  const end = await position()
  assert.ok(await page.evaluate(() => game.useGame.getState().reached), 'Chưa ghi nhận đến đích')
  assert.ok(end.meters <= 3 && end.y > start.y + 5, 'Điểm đến sai vị trí hoặc độ cao')
  console.log('Đã chạy lên dốc và đến điểm ngắm cảnh.')
  await keys.press('Escape')
  await page.waitForFunction(() => game.useGame.getState().panel === null)
  const placeNames = await page.evaluate(async () => {
    const path = performance.getEntriesByType('resource').find(r => r.name.includes('/src/trails.ts'))
    const { places } = await import(path.name)
    return places.map(({ name, id, kind }) => ({ name, id, kind }))
  })
  assert.equal(placeNames.length, 15)
  await button('Mở bản đồ').click()
  await button('Chọn Ngọa Long Sơn').click()
  const before = await position()
  await button('Đặt đích').click()
  await page.waitForFunction(() => game.useGame.getState().target.id === 'dai')
  const after = await position()
  assert.ok(Math.hypot(after.x-before.x,after.z-before.z)<0.6, 'Đặt đích không được dịch chuyển người chơi')
  for (const { name, id, kind } of placeNames) {
    if (id === 'view') continue
    await keys.press('m')
    await button(kind === 'peak' ? 'Bảy núi' : 'Cảnh quan').click()
    await button('Chọn '+name).click()
    await button('Đến gần').click()
    await page.waitForFunction(id => {
      const { target } = game.useGame.getState()
      const p = game.location
      return !game.input.transfer && target.id === id && Math.hypot(p.x-target.approach.x, p.z-target.approach.z)<0.45
    }, id)
    await page.waitForTimeout(350)
    // Quay về dấu chỉ đường tại những điểm đặt chân nhìn ra cảnh quan.
    await page.evaluate(() => {
      const p = game.location, target = game.useGame.getState().target
      game.view.yaw = Math.atan2(target.x-p.x, p.z-target.z)
    })
    assert.equal(await run.getAttribute('aria-pressed'), 'true')
    await keys.down('w')
    await page.waitForFunction(() => game.useGame.getState().reached, null, { timeout:14000 })
    await keys.up('w')
    assert.ok(await page.evaluate(key => game.useGame.getState().visited.includes(key),id))
    console.log('Đã tới ' + name)
  }
  assert.equal(await page.evaluate(() => game.useGame.getState().visited.length), 15)
  await keys.press('Shift')
  assert.equal(await run.getAttribute('aria-pressed'), 'false')
} finally {
  await Promise.all([browser?.close(), server.close()])
  assert.deepEqual(errors, [], 'Có lỗi JavaScript trong trình duyệt')
}
console.log('Đã ghé đủ 15 mốc. Kiểm thử trình duyệt thành công.')
