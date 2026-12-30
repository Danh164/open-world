import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5199,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  page.setDefaultTimeout(20000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{ if (m.type()==='error') errors.push(m.text()) })
  await page.addInitScript(()=>{
    if (!localStorage.getItem('that-son:world:1')) {
      localStorage.setItem('that-son:world:1',JSON.stringify({hour:8,season:'dry',best:9.6}))
      localStorage.setItem('that-son:settings:1','medium')
    }
    // Đọc cường độ từ chương trình WebGL thực sự nhận lệnh vẽ mưa.
    const proto=WebGL2RenderingContext.prototype
    const original=proto.drawArrays
    window.rainDraws=0
    proto.drawArrays=function(mode,first,count) {
      if (mode===this.LINES && count>=4000) {
        const program=this.getParameter(this.CURRENT_PROGRAM)
        const amount=this.getUniformLocation(program,'strength')
        if (amount && this.getUniform(program,amount)>.45) window.rainDraws++
      }
      original.call(this,mode,first,count)
    }
    const start=AudioBufferSourceNode.prototype.start
    window.showerLoops=0
    AudioBufferSourceNode.prototype.start=function(...args) {
      start.apply(this,args)
      if (this.loop && this.buffer?.duration===9) {
        window.showerLoops++
        this.addEventListener('ended',()=>window.showerLoops--)
      }
    }
  })
  const boot=async()=>{
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const file=name=>performance.getEntriesByType('resource').find(e=>e.name.includes('/src/'+name+'.ts')).name
      window.climate=(await import(file('weather'))).weather
      window.game=await import(file('game'))
    })
  }
  const button=name=>page.getByRole('button',{name,exact:true})
  const tap=name=>button(name).tap()
  const open=()=>page.locator('.day-button').tap()
  const apply=()=>tap('Áp dụng thay đổi')
  const snapshot=()=>page.evaluate(()=>({...window.climate}))
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:world:1')))
  await boot()
  await open()
  assert.equal(await button('Tự động').getAttribute('aria-pressed'),'true')
  await tap('Mưa rào')
  await tap('Đóng')
  assert.equal((await snapshot()).rain,0)
  await page.keyboard.press('v')
  await tap('Mưa rào')
  await apply()
  await page.waitForFunction(()=>climate.rain===1 && climate.wet>.9 && rainDraws>1 && showerLoops===1)
  assert.equal((await saved()).weatherMode,'rain')
  assert.equal((await saved()).best,9.6)
  console.log('Đã thử bản lưu cũ, hủy lựa chọn, áp dụng mưa, kiểm tra WebGL và âm thanh.')

  await page.keyboard.press('Escape')
  await button('Tiếp tục').waitFor()
  const paused=await snapshot()
  await page.waitForTimeout(350)
  assert.deepEqual(await snapshot(),paused)
  await tap('Tiếp tục')
  await page.waitForFunction(t=>climate.elapsed>t && showerLoops===1,paused.elapsed)
  await boot()
  await page.waitForFunction(()=>climate.rain===1 && rainDraws>1)
  assert.equal(await page.evaluate(()=>window.showerLoops),0)
  await page.setViewportSize({width:640,height:360})
  await open()
  assert.equal(await button('Mưa rào').getAttribute('aria-pressed'),'true')
  await tap('Bình minh')
  await tap('Tự động')
  assert.equal(await page.locator('.weather-panel [aria-live]').innerText(),'Sương mù')
  await apply()
  await page.waitForFunction(()=>climate.fog===1 && climate.rain===0 && showerLoops===0)
  assert.ok((await snapshot()).wet>.6)
  await open()
  await tap('Đêm trăng')
  await tap('Trời quang')
  await apply()
  await page.waitForFunction(()=>climate.fog===0)
  assert.equal((await saved()).weatherMode,'clear')
  await open()
  await tap('Sương mù')
  await apply()
  await page.waitForFunction(()=>climate.fog===1)
  assert.equal((await saved()).weatherMode,'fog')
  await page.evaluate(()=>game.useGame.getState().newGame())
  await page.waitForFunction(()=>climate.fog===0 && climate.wet===0)
  assert.equal((await saved()).weatherMode,'auto')
  assert.deepEqual(errors,[])
  console.log('Đã kiểm tra tạm dừng, tải lại, xoay màn hình, sương tự động, trời quang, sương chọn tay và chơi lại.')
} finally {
  await browser?.close()
  await server.close()
}
