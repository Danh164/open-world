import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

const server=await preview({logLevel:'error',preview:{host:'127.0.0.1',port:5197}})
let browser
try {
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{ if (r.status()>=400) errors.push(r.status()+' '+r.url()) })
  await page.addInitScript(()=>{
    // Tạo nhóm khung hình chậm có kiểm soát để thử logic hạ chất lượng.
    const frame=window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame=fn=>frame(t=>{
      if (window.slow) setTimeout(()=>fn(performance.now()),56)
      else fn(t)
    })
  })
  const button=name=>page.getByRole('button',{name,exact:true})
  const settings=async()=>{
    await button('Tạm dừng').tap()
    await button('Cài đặt').tap()
  }
  const resume=()=>button('Tiếp tục khám phá').tap()
  const canvas=page.locator('#root canvas').first()
  const waitWidth=width=>page.waitForFunction(w=>Math.abs(document.querySelector('#root canvas').width-w)<=1,width)
  const boot=async()=>{
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:40000})
    await page.locator('#splash').waitFor({state:'detached'})
  }
  await boot()
  await settings()
  assert.equal(await button('Tự động').getAttribute('aria-pressed'),'true')
  await page.getByLabel('Hiện FPS khi chơi').check()
  await resume()
  await page.locator('.fps-meter').filter({hasText:/\d+ FPS/}).waitFor()
  await page.evaluate(()=>{window.slow=true})
  await waitWidth(234)
  assert.match(await page.locator('.fps-meter').innerText(),/Thấp/)
  await page.evaluate(()=>{window.slow=false})
  await settings()
  await button('Cao').tap()
  await resume()
  await waitWidth(585)
  await page.setViewportSize({width:844,height:390})
  await waitWidth(1266)
  await settings()
  await button('Vừa').tap()
  await resume()
  await waitWidth(844)
  await settings()
  await button('Thấp').tap()
  await resume()
  await waitWidth(641)
  await boot()
  await page.locator('.fps-meter').waitFor()
  await waitWidth(641)
  assert.ok(await canvas.isVisible())
  await settings()
  assert.equal(await button('Thấp').getAttribute('aria-pressed'),'true')
  await button('Tự động').tap()
  await page.getByLabel('Hiện FPS khi chơi').uncheck()
  await resume()
  await waitWidth(844)
  assert.equal(await page.locator('.fps-meter').count(),0)
  assert.deepEqual(errors,[])
  console.log('Bản tĩnh đã qua kiểm tra tự giảm tải, chỉnh tay, xoay dọc/ngang, FPS và lưu cài đặt.')
} finally {
  await browser?.close()
  await server.close()
}
