import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5193,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:640,height:360},hasTouch:true})
  page.setDefaultTimeout(20000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    // Tiếng xe dài 6,3 giây, tiếng mưa 9 giây và tiếng rừng 20 giây.
    window.bikeLoops=new Set()
    const proto=AudioBufferSourceNode.prototype
    const {start}=proto
    proto.start=function(...args) {
      start.apply(this,args)
      if (this.loop && this.buffer?.duration<7) {
        window.bikeLoops.add(this)
        this.addEventListener('ended',()=>window.bikeLoops.delete(this))
      }
    }
  })
  const tap=selector=>page.locator(selector).tap()
  const key=page.keyboard
  const button=name=>page.getByRole('button',{name,exact:true})
  const mode=name=>page.waitForFunction(m=>game.useGame.getState().mode===m && !game.input.transfer,name)
  const world=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:world:1')))
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const load=file=>import(performance.getEntriesByType('resource').find(r=>r.name.includes('/src/'+file+'.ts')).name)
      window.game=await load('game')
      window.race=await load('activities')
      window.clock=await load('calendar')
      window.terrain=await load('terrain')
    })
  }
  await boot()
  const bikeLoops=count=>page.waitForFunction(n=>window.bikeLoops.size===n,count)
  const motorRate=(min,max)=>page.waitForFunction(([lo,hi])=>{
    const [source]=window.bikeLoops
    if (window.bikeLoops.size!==1 || source.context.state!=='running') return false
    const rate=source.playbackRate.value
    return rate>lo && rate<hi && rate
  },[min,max],{timeout:5000})
  await key.press('b')
  await mode('bike')
  await bikeLoops(1)
  const idle=await (await motorRate(0,1.2)).jsonValue()
  await key.down('w')
  await page.waitForFunction(()=>game.location.speed>5 && game.location.z<36)
  await motorRate(idle+.25,3)
  await key.down('Space')
  await page.waitForFunction(()=>game.location.speed<.2)
  await motorRate(0,idle+.1)
  await key.up('Space')
  await key.up('w')
  await key.press('Escape')
  await bikeLoops(0)
  await button('Tiếp tục').tap()
  await bikeLoops(1)
  await page.evaluate(()=>game.useGame.getState().setVolume(0))
  await bikeLoops(0)
  await page.evaluate(()=>game.useGame.getState().setVolume(65))
  await bikeLoops(1)
  const handle=await page.locator('.stick').boundingBox()
  await page.mouse.move(handle.x+handle.width/2,handle.y+8)
  await page.mouse.down()
  await page.waitForFunction(()=>game.location.speed>3)
  await motorRate(idle+.25,3)
  await page.mouse.up()
  await button('Xuống xe').tap()
  await mode('foot')
  await bikeLoops(0)
  console.log('Đã kiểm tra tiếng xe khi lên ga bằng phím và cần, phanh, tạm dừng, bật tắt âm thanh và xuống xe.')

  await tap('.day-button')
  await tap('.grove')
  await mode('boat')
  await bikeLoops(0)
  await key.down('w')
  await page.waitForFunction(()=>game.location.z<32 && game.location.z>0)
  await key.up('w')
  await key.press('v')
  await button('Đêm trăng').tap()
  await button('Mùa nước nổi').tap()
  await button('Áp dụng thay đổi').tap()
  await page.waitForFunction(()=>Math.abs(game.location.y-clock.floodLevel)<.02)
  const environment=await world()
  assert.equal(environment.season,'flood')
  assert.ok(environment.hour>=22 && environment.hour<23)
  await key.press('Escape')
  const before=await page.evaluate(()=>clock.calendar.hour)
  await page.waitForTimeout(400)
  assert.equal(await page.evaluate(()=>clock.calendar.hour),before)
  await boot()
  await mode('foot')
  assert.ok(await page.evaluate(()=>terrain.onDeck(game.location.x,game.location.z)))
  assert.equal(await page.evaluate(()=>clock.calendar.season),'flood')
  await key.press('b')
  await page.getByText('Cầu gỗ dành cho người đi bộ').waitFor()
  await mode('foot')
  console.log('Đã chèo ở Trà Sư, đổi mùa, dừng giờ và tải lại trên cầu.')

  await page.setViewportSize({width:390,height:844})
  await tap('.day-button')
  await tap('.lake')
  await mode('boat')
  const stick=await page.locator('.stick').boundingBox()
  await page.mouse.move(stick.x+stick.width/2,stick.y+8)
  await page.mouse.down()
  await page.waitForFunction(()=>game.location.x < -78)
  await page.mouse.up()
  await button('Lên bờ').tap()
  await mode('foot')
  await page.waitForFunction(()=>Math.abs(game.location.x+61)<.5 && game.location.y>1)
  await page.evaluate(()=>{ clock.calendar.hour=23.999 })
  await page.waitForFunction(()=>game.useGame.getState().season==='dry' && clock.calendar.hour<1)
  console.log('Đã lái xuồng bằng cần ở Tà Pạ, lên bờ và qua nửa đêm.')

  await tap('.day-button')
  await tap('.field')
  await button('Vào đường đua').tap()
  await mode('race')
  await page.waitForFunction(()=>race.heat.countdown<2.5)
  await tap('.race-pause')
  const countdown=await page.evaluate(()=>race.heat.countdown)
  await page.waitForTimeout(350)
  assert.equal(await page.evaluate(()=>race.heat.countdown),countdown)
  await button('Tiếp tục').tap()
  await key.press('m')
  assert.equal(await page.locator('dialog').count(),0)
  // Dùng phím để qua cổng. Kịch bản chỉ đọc vị trí và hướng dẫn của đường đua.
  await page.evaluate(()=>{
    let current=''
    function guide() {
      const {heat,gates}=race
      const dx=(gates[heat.gate]?.offset??0)-heat.offset
      const next=heat.finished || Math.abs(dx)<.35?'':dx<0?'KeyA':'KeyD'
      if (current!==next) {
        if (current) window.dispatchEvent(new KeyboardEvent('keyup',{code:current}))
        if (next) window.dispatchEvent(new KeyboardEvent('keydown',{code:next}))
        current=next
      }
      if (!heat.finished) requestAnimationFrame(guide)
    }
    guide()
  })
  await key.down('Space')
  await page.locator('.result-box').waitFor({timeout:60000})
  await key.up('Space')
  const record=await world()
  assert.ok(record.best>8 && record.best<11)
  assert.match(await page.locator('.result-box').innerText(),/5\/5 cổng vàng · Hạng nhất/)
  const pocket=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')).pantry)
  assert.equal((await pocket()).coins,28)
  await button('Đua lại').tap()
  await page.waitForFunction(()=>race.heat.countdown>0 && race.heat.cleared===0)
  await tap('.race-pause')
  await button('Rời đường đua').tap()
  await mode('foot')
  await page.waitForFunction(()=>Math.abs(game.location.z-147)<.1)
  await boot()
  assert.equal(await page.evaluate(()=>game.useGame.getState().best),record.best)
  assert.equal((await pocket()).coins,28)
  assert.equal(await page.evaluate(()=>game.useGame.getState().tracked),'cam')
  console.log('Đã thắng cuộc đua, qua 5 cổng, đua lại, thoát và khôi phục kỷ lục.')
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  await server.close()
}
