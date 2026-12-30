import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright-core'

// Chỉ gắn bộ đếm vào trình duyệt thử. Không sửa WebGL của người chơi.
const quality=process.env.QUALITY || 'medium'
const weatherMode=process.env.WEATHER || 'auto'
const seconds=Number(process.env.SECONDS_PER_SCENE ?? 4)
assert.ok(['low','medium','high'].includes(quality))
assert.ok(['auto','clear','fog','rain'].includes(weatherMode))
assert.ok(seconds>=1 && seconds<=8)
const server=await preview({logLevel:'error',build:{outDir:process.env.DIST_DIR || 'dist'},
  preview:{host:'127.0.0.1',port:5195,open:false}})
let browser
try {
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true,isMobile:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(50000)
  await page.addInitScript(({quality,weatherMode})=>{
    localStorage.setItem('that-son:settings:1',quality)
    localStorage.setItem('that-son:world:1',JSON.stringify({hour:8,season:'dry',weatherMode}))
    localStorage.setItem('that-son:sound:1',JSON.stringify({volume:65,muted:true}))
    const counters={calls:0,tris:0,largest:[],frames:[],active:false}
    window.stats=counters
    const proto=WebGL2RenderingContext.prototype
    for (const name of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) {
      const original=proto[name]
      const indexed=name.includes('Elements'), instanced=name.endsWith('Instanced')
      proto[name]=function(...args) {
        if (counters.active) {
          const n=args[indexed?1:2]*(instanced?args.at(-1):1)
          counters.calls++
          if (args[0]===this.TRIANGLES) {
            counters.tris+=n/3
            if (n>15000) counters.largest.push(n/3)
          }
        }
        return original.apply(this,args)
      }
    }
    function loop() {
      if (counters.active && counters.calls) {
        counters.frames.push({t:performance.now(),calls:counters.calls,tris:counters.tris,largest:counters.largest})
        counters.calls=counters.tris=0
        counters.largest=[]
      }
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  },{quality,weatherMode})
  await page.goto(server.resolvedUrls.local[0],{waitUntil:'domcontentloaded'})
  await page.locator('.hud').waitFor()
  await page.locator('#splash').waitFor({state:'detached'})
  const env=await page.evaluate(()=>{
    const gl=document.querySelector('canvas').getContext('webgl2')
    const ext=gl.getExtension('WEBGL_debug_renderer_info')
    return {gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
      load:Math.round(performance.getEntriesByName('that-son-ready')[0]?.startTime ?? performance.now())}
  })
  console.log(browser.version(),quality,weatherMode,env)
  async function measure(scene,warmup=1800) {
    await page.waitForTimeout(warmup)
    const data=await page.evaluate(async duration=>{
      const s=window.stats
      s.frames=[]
      s.active=true
      await new Promise(resolve=>setTimeout(resolve,duration*1000))
      s.active=false
      const gl=document.querySelector('canvas').getContext('webgl2')
      return {frames:s.frames,pixels:[gl.drawingBufferWidth,gl.drawingBufferHeight]}
    },seconds)
    const {frames,pixels}=data
    assert.ok(frames.length>=3,'Không nhận được đủ khung hình ở '+scene)
    const dt=frames.slice(1).map((f,i)=>f.t-frames[i].t).sort((a,b)=>a-b)
    const avg=key=>Math.round(frames.reduce((v,f)=>v+f[key],0)/frames.length)
    const fps=1000*dt.length/(frames.at(-1).t-frames[0].t)
    console.log(JSON.stringify({scene,pixels,fps:+fps.toFixed(1),p95ms:+dt[Math.ceil(.95*dt.length)-1].toFixed(1),
      calls:avg('calls'),tris:avg('tris'),large:frames.at(-1).largest.sort((a,b)=>b-a).slice(0,10)}))
  }
  const tap=selector=>page.locator(selector).tap()
  await measure('Núi Cấm')
  await tap('.day-button')
  await tap('.grove')
  await page.keyboard.down('w')
  await measure('Trà Sư',1400)
  await page.keyboard.up('w')
  await tap('.day-button')
  await tap('.lake')
  await measure('Tà Pạ')
  await tap('.day-button')
  await tap('.field')
  await tap('.raceIntro .primary')
  await page.locator('.race-flash').waitFor()
  await measure('Đua bò',120)
  await tap('.race-pause')
  await page.getByText('Rời đường đua').tap()
  await measure('Đồng lúa')
  await tap('.day-button')
  await tap('.market-trip')
  await measure('Chợ quê')
  await tap('.day-button')
  await tap('.garden-trip')
  await tap('[data-trip="fish"]')
  await measure('Ao làng')
  await page.keyboard.press('g')
  await tap('.stove-trip')
  await measure('Bếp quê')
  for (const [key,name] of [['home','Nhà mình'],['field','Luống bắp'],['coop','Chuồng gà']]) {
    await page.keyboard.press('n')
    await tap('[data-farm="'+key+'"]')
    await measure(name)
  }
  assert.deepEqual(errors,[])
} finally {
  await browser?.close()
  await server.close()
}
