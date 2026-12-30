import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5213,hmr:false}})
const errors=[]
let browser
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  const touch=await page.context().newCDPSession(page)
  page.setDefaultTimeout(16000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text())})
  await page.addInitScript(()=>{
    localStorage.setItem('that-son:settings:1','low')
    if (!localStorage.getItem('that-son:journey:1')) {
      localStorage.setItem('that-son:journey:1',JSON.stringify({version:1,
        position:{x:71.3,z:34,yaw:-Math.PI/2,pitch:.195},harvest:{stock:{fish:8},wait:{mango:30}}}))
    }
    window.cues=[]
    const start=AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start=function(...args) {
      if (this.buffer?.sampleRate===24000 && !this.loop) window.cues.push(this.buffer.length)
      return start.apply(this,args)
    }
  })
  const keys=page.keyboard
  const phase=id=>page.locator('.angling[data-phase="'+id+'"]').waitFor()
  const stock=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')).harvest.stock.fish)
  const near=()=>page.locator('.garden-action').waitFor()
  const button=page.locator('.cast-action')
  const press=async()=>{
    const rect=await button.boundingBox()
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',
      touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height/2}]})
  }
  const release=()=>touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  const meter=high=>page.waitForFunction(high=>{
    const panel=document.querySelector('.angling')
    if (panel.dataset.phase!=='fight') return true
    const force=parseFloat(panel.querySelector('.pull-range span').style.left)
    return high ? force>=67 : force<29
  },high)
  await page.goto(server.resolvedUrls.local[0])
  await page.locator('#splash').waitFor({state:'detached',timeout:40000})
  await near()
  await page.evaluate(async()=>{
    const file=performance.getEntriesByType('resource').find(e=>e.name.includes('/src/game.ts'))
    window.game=await import(file.name)
    window.worldCanvas=document.querySelector('canvas')
  })
  await keys.press('f')
  await phase('waiting')
  await page.waitForFunction(()=>game.useGame.getState().harvest.wait.mango<30)
  assert.equal(await page.locator('dialog').count(),0)
  assert.ok(await page.evaluate(()=>window.worldCanvas===document.querySelector('canvas') && !game.useGame.getState().panel))
  await phase('late')
  assert.equal(await stock(),8)
  await button.tap()
  await phase('bite')
  await press()
  await phase('broken')
  await release()
  assert.equal(await stock(),8)
  await keys.press('Space')
  await phase('bite')
  await button.tap()
  await phase('escaped')
  assert.equal(await stock(),8)
  console.log('Ao vẫn chạy trong cùng cảnh. Cá nhả mồi, dây đứt và cá tuột đều không cộng cá.')
  await page.setViewportSize({width:568,height:320})
  await button.tap()
  await phase('bite')
  await press()
  await phase('fight')
  for(let i=0;i<15;i++) {
    await meter(true)
    await release()
    await meter(false)
    if (await page.locator('.angling').getAttribute('data-phase')!=='fight') break
    await press()
  }
  await phase('caught')
  assert.equal(await stock(),9)
  assert.ok(await page.evaluate(()=>window.cues.includes(3000) && window.cues.includes(14880)))
  await button.tap()
  await near()
  await keys.press('f')
  await phase('full')
  await keys.press('Escape')
  await near()
  assert.equal(await stock(),9)
  await page.reload()
  await page.locator('#splash').waitFor({state:'detached',timeout:40000})
  await near()
  assert.equal(await stock(),9)
  assert.deepEqual(errors,[])
  console.log('Thu dây bằng cảm ứng, hiệu ứng âm thanh, giới hạn giỏ và lưu lại đều đạt.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
