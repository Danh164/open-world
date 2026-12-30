import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const gifts=[
  ['monk','baker'],['herbalist','corn'],['sugar','orchard'],['boat','broth'],
  ['baker','egg'],['orchard','mango'],['greens','flower'],['broth','fish'],
]
const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5212,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  page.setDefaultTimeout(22000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text())})
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    localStorage.setItem('that-son:sound:1',JSON.stringify({muted:true,volume:40}))
    // Bản lưu trước khi có bưu thiếp, đã chuẩn bị đủ tám món quà.
    if (!localStorage.getItem('that-son:journey:1')) {
      localStorage.setItem('that-son:journey:1',JSON.stringify({
        version:1,pantry:{coins:20,items:{baker:1,orchard:1,broth:1}},
        harvest:{stock:{mango:1,flower:1,fish:1}},farm:{store:{egg:1,corn:1,seed:3}},
      }))
    }
  })
  const button=name=>page.getByRole('button',{name,exact:true})
  const card=role=>page.locator(`button[data-card="${role}"]`)
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')))
  const supplies=s=>({...s.pantry.items,...s.harvest.stock,...s.farm.store})
  const give=()=>page.evaluate(()=>game.useGame.getState().give())
  const keys=page.keyboard
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:45000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const entry=performance.getEntriesByType('resource').find(e=>e.name.includes('/src/game.ts'))
      window.game=await import(entry.name)
    })
  }
  await boot()
  assert.deepEqual((await saved()).cards,[])
  assert.equal(await give(),false)
  const expected=supplies(await saved())
  const received=[]
  for (const [i,[role,item]] of gifts.entries()) {
    if (i===4) await page.setViewportSize({width:640,height:360})
    await keys.press('p')
    await page.locator('.postcards').waitFor()
    await card(role).tap()
    await page.locator('button[data-trip="recipient"]').tap()
    await page.waitForFunction(id=>!game.input.transfer && game.useGame.getState().nearby===id,role)
    await page.locator('.interaction').waitFor()
    if (i%2) await page.locator('.interaction').tap()
    else await keys.press('f')
    await page.locator('.gift-open').tap()
    await page.locator('.give-present').tap()
    await page.locator('.postcard-front').waitFor()
    assert.equal(await give(),false)
    received.push(role)
    expected[item]--
    const record=await saved()
    assert.deepEqual(record.cards,received)
    assert.deepEqual(supplies(record),expected)
    assert.equal(record.pantry.coins,20)
    await page.locator('.flip-card').tap()
    await page.locator('.postcard-back').waitFor()
    await keys.press('Escape')
  }
  console.log('Đã trao tám món quà, kiểm tra kho, chặn tặng trùng và lật từng bưu thiếp.')
  await boot()
  assert.deepEqual((await saved()).cards,received)
  assert.deepEqual(supplies(await saved()),expected)
  await keys.press('j')
  await button('Bưu thiếp').tap()
  await page.locator('.album-finale').waitFor()
  await card('monk').tap()
  await page.locator('.postcard-front').waitFor()
  await keys.press('Escape')
  await button('Tạm dừng').tap()
  await button('Chơi lại từ đầu').tap()
  await button('Xóa tiến trình và chơi lại').tap()
  assert.deepEqual((await saved()).cards,[])
  await page.waitForFunction(()=>!game.input.reset)
  await keys.press('p')
  await card('monk').tap()
  await page.locator('[data-trip="recipient"]').tap()
  await page.locator('.interaction',{hasText:'Thầy An'}).tap()
  await button('Tặng quà').tap()
  assert.equal(await page.locator('.give-present').count(),0)
  assert.equal(await give(),false)
  await page.locator('[data-trip="supply"]').tap()
  await page.locator('.interaction',{hasText:'Dì Bảy'}).tap()
  await page.locator('.purchase').tap()
  await keys.press('p')
  await card('monk').tap()
  await page.locator('[data-trip="recipient"]').tap()
  await page.locator('.interaction',{hasText:'Thầy An'}).tap()
  await button('Tặng quà').tap()
  await button('Trò chuyện').tap()
  assert.equal((await saved()).pantry.items.baker,1)
  await button('Tặng quà').tap()
  await page.locator('.give-present').tap()
  await page.locator('.postcard-front').waitFor()
  const first=await saved()
  assert.deepEqual(first.cards,['monk'])
  assert.equal(first.tracked,'cam')
  assert.equal(first.pantry.items.baker,0)
  assert.equal(first.pantry.coins,17)
  assert.deepEqual(errors,[])
  console.log('Đã tải lại, chơi lại, đi tìm bánh, hủy rồi tặng, vẫn theo dõi nhiệm vụ núi Cấm.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
