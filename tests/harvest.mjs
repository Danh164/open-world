import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5203,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const portrait={width:390,height:844}
  const page=await browser.newPage({viewport:portrait,isMobile:true,hasTouch:true})
  page.setDefaultTimeout(22000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text())})
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    localStorage.setItem('that-son:sound:1',JSON.stringify({muted:true,volume:40}))
  })
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:45000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const entry=performance.getEntriesByType('resource').find(e=>e.name.includes('/src/game.ts'))
      window.game=await import(entry.name)
    })
  }
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')))
  const button=name=>page.getByRole('button',{name,exact:true})
  const tap=selector=>page.locator(selector).tap()
  const press=key=>page.keyboard.press(key)
  const near=key=>page.waitForFunction(id=>{
    const state=game.useGame.getState()
    return !state.panel && !game.input.transfer && state.nearby===id && state.target.id===id
  },'garden-'+key)
  const phase=name=>page.locator('.angling[data-phase="'+name+'"]').waitFor()
  const trip=async key=>{
    await tap('[data-trip="'+key+'"]')
    await near(key)
  }

  await boot()
  await press('v')
  await tap('.garden-trip')
  await trip('fish')
  // Đi hết cầu ván. Dù vẫn giữ phím tiến, nhân vật dừng sát mép nước.
  await page.keyboard.down('w')
  try {
    await page.waitForFunction(()=>game.location.x<68.5 && game.location.speed<.05)
    const {x,z}=await page.evaluate(()=>({...game.location}))
    assert.ok(x>=68.25 && Math.abs(z-34)<.82)
  } finally { await page.keyboard.up('w') }
  await tap('.garden-action')
  await phase('waiting')
  assert.equal(await page.getByRole('dialog').count(),0)
  assert.ok(await page.locator('canvas').first().isVisible())
  assert.equal(await page.evaluate(()=>game.useGame.getState().panel),null)
  await press('Space')
  await phase('early')
  assert.equal((await saved()).harvest.stock.fish,0)
  await press('Space')
  await phase('nibble')
  await phase('bite')
  await tap('.cast-action')
  await phase('fight')
  assert.equal((await saved()).harvest.stock.fish,0)
  // Giữ và nhả theo vạch lực đang hiển thị, không can thiệp vào mô phỏng.
  const nextPull=high=>page.waitForFunction(high=>{
    const ui=document.querySelector('.angling')
    if (ui.dataset.phase!=='fight') return true
    const value=parseFloat(ui.querySelector('.pull-range span').style.left)
    return high ? value>=68 : value<29
  },high)
  for (let i=0;i<18;i++) {
    await page.keyboard.down('Space')
    await nextPull(true)
    await page.keyboard.up('Space')
    await nextPull(false)
    if (await page.locator('.angling').getAttribute('data-phase')!=='fight') break
  }
  await phase('caught')
  assert.equal((await saved()).harvest.stock.fish,1)
  await button('Cất cần').tap()
  assert.equal(await page.locator('.angling').count(),0)
  console.log('Đã câu ngay trên cầu, giật sớm rồi thu dây thành công bằng phím và cảm ứng.')

  await page.setViewportSize({width:640,height:360})
  for(const [i,key] of ['mango','palm','flower','rice'].entries()) {
    await press('g')
    await trip(key)
    if (i%2) await tap('.garden-action')
    else await press('f')
    await page.waitForFunction(k=>game.useGame.getState().harvest.stock[k]===2,key)
    assert.equal((await saved()).harvest.stock[key],2)
    if (!i) {
      // Bấm lại khi chưa có trái mới sẽ mở bảng vườn, không tăng số lượng.
      await press('f')
      await page.locator('.kitchen-top').waitFor()
      const before=await page.evaluate(()=>game.useGame.getState().harvest)
      assert.equal(before.stock.mango,2)
      assert.ok(before.wait.mango>0)
      // Chờ lâu hơn một nhịp mọc lại để chứng minh đồng hồ dừng trong menu.
      await page.waitForTimeout(1150)
      assert.deepEqual(await page.evaluate(()=>game.useGame.getState().harvest),before)
      await press('Escape')
      await page.waitForFunction(n=>game.useGame.getState().harvest.wait.mango<n,before.wait.mango)
    }
  }
  await press('g')
  await page.locator('.kitchen-top').waitFor()
  const first=await saved()
  assert.deepEqual(first.harvest.stock,{mango:2,palm:2,flower:2,rice:2,fish:1})
  await boot()
  await near('rice')
  assert.deepEqual((await saved()).harvest.stock,first.harvest.stock)
  assert.ok(await page.evaluate(n=>{
    const left=game.useGame.getState().harvest.wait.rice
    return left>0 && left<=n
  },first.harvest.wait.rice))
  console.log('Đã thu đủ bốn loại nguyên liệu, kiểm tra hái lại, dừng giờ, xoay màn hình và tải lại.')

  await press('g')
  await tap('.stove-trip')
  await near('stove')
  await press('f')
  const meals=['baker','orchard','greens','broth']
  for (const role of meals) {
    await tap('[data-meal="'+role+'"]')
    const record=await saved()
    assert.equal(record.pantry.coins,first.pantry.coins)
    assert.equal(record.pantry.items[role],1)
    assert.ok(record.harvest.cooked.includes(role))
  }
  assert.deepEqual((await saved()).harvest.stock,{mango:0,palm:0,flower:1,rice:0,fish:0})
  assert.equal(await page.locator('[data-meal]:disabled').count(),4)
  await page.setViewportSize(portrait)
  await tap('.kitchen-bag')
  await button('Ăn Bánh bò thốt nốt').tap()
  const cooked=await saved()
  assert.equal(cooked.pantry.boost,30)
  assert.deepEqual(cooked.pantry.items,{baker:0,orchard:1,greens:1,broth:1})
  await boot()
  await near('stove')
  const after=await saved()
  assert.deepEqual(after.pantry,cooked.pantry)
  assert.deepEqual(after.harvest.cooked,meals)
  assert.deepEqual(after.harvest.stock,cooked.harvest.stock)
  await button('Tạm dừng').tap()
  await button('Chơi lại từ đầu').tap()
  await button('Xóa tiến trình và chơi lại').tap()
  const reset=await saved()
  assert.deepEqual(reset.harvest,{stock:{mango:0,palm:0,flower:0,rice:0,fish:0},wait:{},cooked:[]})
  assert.deepEqual(reset.pantry,{coins:20,boost:0,items:{baker:0,orchard:0,greens:0,broth:0}})
  assert.deepEqual(errors,[])
  console.log('Đã nấu đủ bốn món không mất xu, ăn một phần, tải lại và xóa tiến trình trong hồ sơ thử.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
