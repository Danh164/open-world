import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5201,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  page.setDefaultTimeout(15000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()) })
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    localStorage.setItem('that-son:sound:1',JSON.stringify({muted:true,volume:40}))
  })
  const button=name=>page.getByRole('button',{name,exact:true})
  const keys=page.keyboard
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')))
  const boot=async()=>{
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const file=name=>performance.getEntriesByType('resource').find(e=>e.name.includes('/src/'+name+'.ts')).name
      window.game=await import(file('game'))
      window.village=await import(file('village'))
    })
  }
  const meet=async (role,name,keyboard=false)=>{
    await page.waitForFunction(role=>game.useGame.getState().nearby===role,role)
    assert.ok((await page.locator('.interaction').innerText()).includes(name))
    if (keyboard) await keys.press('f')
    else await page.locator('.interaction').tap()
    await page.getByRole('dialog',{name,exact:true}).waitFor()
    assert.match(await page.locator('.dialogue .ink').innerText(),/Lời kể hư cấu/)
    assert.ok((await saved()).met.includes(role))
    const choices=page.locator('.responses button')
    assert.equal(await choices.count(),2)
    await keys.press('1')
    assert.equal(await page.locator('.mine strong').textContent(),'Bạn')
    const reply=await page.locator('.theirs p').textContent()
    assert.equal(await choices.count(),1)
    await choices.first().tap()
    assert.notEqual(await page.locator('.theirs p').textContent(),reply)
    await button('Hỏi lại').waitFor()
    await button('Chào tạm biệt').tap()
  }
  // Chỉ dùng phím di chuyển để ghé bốn quầy. Chờ theo tọa độ thay vì thời gian máy.
  async function walk(key,axis,limit) {
    const sign='wa'.includes(key) ? -1 : 1
    await keys.down(key)
    try {
      await page.waitForFunction(({axis,sign,limit})=>sign*(game.location[axis]-limit)>=0,{axis,sign,limit},{timeout:8000})
    } finally { await keys.up(key) }
    await page.waitForTimeout(170)
  }
  await boot()
  await page.locator('.day-button').tap()
  await page.locator('.market-trip').tap()
  await page.waitForFunction(()=>game.location.z<54 && game.location.x>87 && village.traffic.every(v=>v.visible))
  const frozen=()=>page.evaluate(()=>[...village.walkers,...village.traffic].map(p=>p.travel))
  await button('Tạm dừng').tap()
  const stopped=await frozen()
  await page.waitForTimeout(260)
  assert.deepEqual(await frozen(),stopped)
  await keys.press('Escape')
  await page.waitForTimeout(410)
  assert.notDeepEqual(await frozen(),stopped)
  await keys.press('b')
  await page.waitForFunction(()=>game.useGame.getState().mode==='bike')
  await keys.down('w')
  await page.waitForFunction(()=>game.useGame.getState().mode==='foot')
  await keys.up('w')
  await walk('w','z',48.3)
  assert.ok((await saved()).visited.includes('market'))
  await keys.press('b')
  assert.equal(await page.evaluate(()=>game.useGame.getState().mode),'foot')
  console.log('Đến chợ bằng cảm ứng, dừng giao thông khi mở menu và xuống xe ở sân chợ.')
  await walk('a','x',86.4)
  await meet('baker','Dì Bảy',true)
  await meet('baker','Dì Bảy')
  assert.equal((await saved()).met.length,1)
  await page.setViewportSize({width:640,height:360})
  await walk('d','x',89.65)
  await meet('orchard','Chú Lộc')
  await walk('a','x',88.25)
  await walk('w','z',41.3)
  await walk('a','x',86.35)
  await meet('greens','Cô Hạnh')
  await walk('d','x',89.65)
  await meet('broth','Anh Tâm')
  // Quầy có va chạm thật. Khách mua hàng cũng có thể đang đứng chắn trước bàn.
  await keys.down('d')
  await page.waitForTimeout(1200)
  await keys.up('d')
  assert.ok(await page.evaluate(()=>game.location.x<92.1))
  assert.equal((await saved()).met.length,4)
  assert.deepEqual((await saved()).pages,[])
  console.log('Đã đi bộ tới đủ bốn quầy, thử va chạm, gặp lại người bán và kiểm tra lưu.')
  await boot()
  await button('Mở bản đồ').tap()
  await page.waitForFunction(()=>{
    const list=document.querySelector('.place-list')
    const row=list?.querySelector('button[aria-pressed=true]')
    if (!row || !row.innerText.includes('Chợ quê')) return false
    const rect=row.getBoundingClientRect(), box=list.getBoundingClientRect()
    return rect.top>=box.top-1 && rect.bottom<=box.bottom+1
  })
  await keys.press('Escape')
  await button('Sổ tay khám phá').tap()
  for (const tab of ['Món ăn','Chuyện kể']) {
    await button(tab).tap()
    assert.match(await page.locator('.entry-heading').innerText(),/4\/8/)
    assert.equal(await page.locator('.entries article:not(.locked)').count(),4)
    assert.equal(await page.locator('.recollection').count(),tab==='Chuyện kể'?8:0)
  }
  await keys.press('Escape')
  await page.locator('.day-button').tap()
  await button('Đêm trăng').tap()
  await button('Áp dụng thay đổi').tap()
  await page.waitForFunction(()=>game.useGame.getState().nearby==='market-closed' &&
    [...village.traffic,...village.walkers].every(v=>!v.visible))
  await page.locator('.interaction').tap()
  await button('Ban ngày').tap()
  await button('Áp dụng thay đổi').tap()
  await page.waitForFunction(()=>game.useGame.getState().nearby==='broth')
  assert.equal((await saved()).met.length,4)
  assert.deepEqual(errors,[])
  console.log('Tải lại giữ đủ ghi chép. Chợ nghỉ ban đêm và mở lại khi chuyển sang ban ngày.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
