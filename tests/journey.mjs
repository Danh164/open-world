import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { chapters, people } from '../src/story.ts'

const server=await createServer({logLevel:'error',server:{host:'127.0.0.1',port:5191,hmr:false}})
let browser
const errors=[]
try {
  await server.listen()
  browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
  const page=await browser.newPage({viewport:{width:640,height:380},hasTouch:true})
  page.setDefaultTimeout(12000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('that-son:settings:1','low'))
  async function boot() {
    await page.goto(server.resolvedUrls.local[0])
    await page.locator('.hud').waitFor({timeout:30000})
    await page.locator('#splash').waitFor({state:'detached'})
    await page.evaluate(async()=>{
      const module=performance.getEntriesByType('resource').find(item=>item.name.includes('/src/game.ts'))
      window.game=await import(module.name)
    })
  }
  const keys=page.keyboard
  const button=name=>page.getByRole('button',{name,exact:true})
  const record=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('that-son:journey:1')))
  const waitForTarget=id=>page.waitForFunction(key=>!game.input.transfer && game.useGame.getState().target.id===key,id)
  async function approach() {
    await keys.press('j')
    await button('Đến gần').tap()
    await page.waitForFunction(()=>!game.input.transfer && !game.useGame.getState().panel &&
      Math.hypot(game.location.x-game.useGame.getState().target.approach.x,
        game.location.z-game.useGame.getState().target.approach.z)<.45)
    await page.waitForTimeout(240)
  }
  // Hướng máy quay về mốc, sau đó di chuyển thật bằng phím W.
  async function walk(id,visit=false) {
    await waitForTarget(id)
    await page.evaluate(()=>{
      const {target}=game.useGame.getState()
      game.view.yaw=Math.atan2(target.x-game.location.x,game.location.z-target.z)
    })
    await keys.down('w')
    try {
      await page.waitForFunction(({id,visit})=>{
        const s=game.useGame.getState()
        return visit?s.visited.includes(id):s.nearby===id
      },{id,visit},{timeout:id==='view'?45000:12000})
    } catch (e) {
      console.error(id,await page.evaluate(()=>[game.location,game.useGame.getState().nearby,game.useGame.getState().target]))
      throw e
    } finally { await keys.up('w') }
    if (!visit) await keys.press('f')
  }
  await boot()
  await keys.press('Shift')
  // Đi thẳng lên đỉnh trước khi gặp nhân vật và nhặt đồ.
  await keys.press('m')
  await button('Chọn Ngọa Long Sơn').tap()
  await button('Đến gần').tap()
  await waitForTarget('dai')
  await page.waitForTimeout(300)
  await walk('dai')
  await page.getByRole('dialog',{name:'Trang giấy còn niêm phong'}).waitFor()
  assert.equal(await page.locator('.choices').count(),0)
  assert.equal((await record()).pages.length,0)
  await button('Theo dõi nhiệm vụ').tap()
  await waitForTarget('herbalist')
  await keys.press('j')
  await page.locator('.chapter-index button').first().tap()
  await button('Đến gần').tap()
  await waitForTarget('monk')
  await page.waitForTimeout(300)
  console.log('Trang chưa đủ manh mối vẫn đóng. Đã chuyển sang chương khác.')
  for (const [i,chapter] of chapters.entries()) {
    const {id,solution,visit}=chapter
    console.log('Bắt đầu',id)
    const npc=({cam:'monk',dai:'herbalist',nuoc:'sugar',ket:'boat'})[id]
    if (npc) {
      if (i) await approach()
      await walk(npc)
      const person=people.find(p=>p.role===npc)
      const answer=page.locator('.theirs p')
      assert.ok((await answer.textContent()).endsWith(person.greeting))
      await button(person.lines[1].ask).tap()
      assert.ok((await page.locator('.mine p').textContent()).endsWith(person.lines[1].ask))
      assert.ok((await answer.textContent()).endsWith(person.lines[1].reply))
      await keys.press('1')
      assert.ok((await answer.textContent()).endsWith(person.lines[0].reply))
      await button('Hỏi lại').tap()
      assert.ok((await answer.textContent()).endsWith(person.greeting))
      assert.equal(await page.locator('.responses button').count(),2)
      await button('Theo dấu ông').tap()
      assert.ok((await record()).met.includes(npc))
    }
    if (visit && !(await record()).visited.includes(visit)) {
      if (i) await approach()
      await walk(visit,true)
      if (visit==='view') await button('Tiếp tục khám phá').tap()
    }
    if (i) await approach()
    for (let k=0;k<2;k++) {
      const key=id+'-'+k
      await walk(key)
      await page.waitForFunction(key=>game.useGame.getState().found.includes(key),key)
      if (i===0 && k===0) {
        const before=await record()
        await boot()
        assert.deepEqual((await record()).found,before.found)
        assert.ok(await page.evaluate(p=>Math.hypot(game.location.x-p.x,game.location.z-p.z)<.5,before.position))
        await keys.press('Shift')
      }
    }
    await walk(id)
    const choices=page.locator('.choices button')
    await choices.first().waitFor()
    if (!i || i===1) {
      await button('Gợi ý').tap()
      await page.locator('.clues').waitFor()
      for(let n=0;n<solution.length;n++) await choices.nth(n).tap()
      await page.locator('.wrong').waitFor()
      assert.equal((await record()).pages.length,i)
    }
    for(const option of solution) await choices.nth(option).tap()
    await page.locator('.diary').waitFor()
    const saved=await record()
    assert.deepEqual(saved.pages,chapters.slice(0,i+1).map(c=>c.id))
    assert.equal(saved.found.length,2*(i+1))
    assert.equal(saved.pantry.coins,20+12*(i+1))
    await button('Tiếp tục khám phá').tap()
    console.log('Đã mở trang',i+1,chapter.title)
  }
  const end=await record()
  assert.equal(end.met.length,4)
  assert.equal(end.pages.length,7)
  await boot()
  assert.deepEqual((await record()).pages,end.pages)
  await button('Sổ tay khám phá').tap()
  await page.locator('.finale').waitFor()
  for (const [tab,count] of [['Địa danh',end.visited.length],['Món ăn',4],['Chuyện kể',4],['Kỷ vật',14]]) {
    await button(tab).tap()
    assert.equal(await page.locator('article:not(.locked)').count(),count)
    assert.equal(await page.locator('.recollection').count(),tab==='Chuyện kể'?8:0)
  }
  await keys.press('Escape')
  await keys.press('r')
  assert.equal((await record()).pages.length,7)
  await button('Tạm dừng').tap()
  await button('Chơi lại từ đầu').tap()
  await button('Giữ hành trình hiện tại').tap()
  assert.equal((await record()).pages.length,7)
  await button('Chơi lại từ đầu').tap()
  await button('Xóa tiến trình và chơi lại').tap()
  const reset=await record()
  assert.equal(reset.pantry.coins,20)
  assert.deepEqual([reset.pages,reset.found,reset.visited,reset.met],[[],[],[],[]])
  assert.deepEqual(errors,[])
  console.log('Đạt 7/7 trang, đủ 14 kỷ vật, hội thoại, món ăn, lưu, tải lại và chơi lại.')
} finally {
  await Promise.all([browser?.close(),server.close()])
}
