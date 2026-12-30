import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adapt, autoLevels, initialQuality, newBudget, pixelRatio, viewRange } from '../src/performance.ts'
import { farIndices } from '../src/terrainLod.ts'

test('Chế độ tự động lọc khung chậm đơn lẻ, hạ dần rồi tăng thận trọng',()=>{
  const b=newBudget()
  assert.equal(initialQuality('auto'),'medium')
  assert.equal(adapt(b,19),false)
  assert.equal(adapt(b,60),false)
  for(let i=1;i<autoLevels.length;i++){
    assert.equal(adapt(b,28),false)
    assert.equal(adapt(b,28),true)
    assert.equal(b.level,i)
    assert.equal(autoLevels[i].quality,'low')
  }
  for(let i=0;i<60;i++) assert.equal(adapt(b,22),false)
  for(let i=0;i<9;i++) assert.equal(adapt(b,55),false)
  assert.equal(adapt(b,55),true)
  for(let i=0;i<50;i++) adapt(b,60)
  assert.equal(b.level,0)
  for (const fps of [29,31,59,60,20,55,33,50]) {
    for(let i=0;i<80;i++){
      adapt(b,fps)
      assert.ok(b.level>=0 && b.level<autoLevels.length)
    }
  }
})

test('Cấu hình đặt tay giữ nguyên, ngân sách điểm ảnh không phụ thuộc hướng màn hình',()=>{
  for(const setting of ['low','medium','high']){
    assert.equal(initialQuality(setting),setting)
    assert.equal(pixelRatio(setting,0,844,390,3),pixelRatio(setting,3,390,844,3))
    assert.ok(pixelRatio(setting,0,844,390,1)<=1)
  }
  const dpr=pixelRatio('auto',0,2560,1440,3)
  assert.ok(dpr*dpr*2560*1440<=850001)
  for(const setting of ['auto','low','medium','high']) assert.ok(pixelRatio(setting,0,320,568,2)>0)
  assert.ok(viewRange('low',203)<viewRange('medium',203))
  assert.equal(viewRange('high',203),203)
})

test('Địa hình xa ít tam giác, giữ kín từng cạnh giáp lưới đầy đủ',()=>{
  const stride=333
  for(const rows of [40,30,6,5,2]) for(const cols of [40,12,7,5,2]){
    const tri=farIndices(80,120,rows,cols,stride)
    if(rows>=12 && cols>=12) assert.ok(tri.length<rows*cols*3)
    const edges=new Map()
    let area=0
    const edge=(a,b)=>{
      const key=Math.min(a,b)+'/'+Math.max(a,b)
      edges.set(key,(edges.get(key)??0)+1)
    }
    for(let i=0;i<tri.length;i+=3){
      const a=tri[i],b=tri[i+1],c=tri[i+2]
      const x=n=>n%stride-120, z=n=>Math.floor(n/stride)-80
      for(const n of [a,b,c]) assert.ok(x(n)>=0 && x(n)<=cols && z(n)>=0 && z(n)<=rows)
      const twice=(z(b)-z(a))*(x(c)-x(a))-(x(b)-x(a))*(z(c)-z(a))
      assert.ok(twice>0)
      area+=twice/2
      edge(a,b)
      edge(b,c)
      edge(c,a)
    }
    assert.equal(area,rows*cols)
    let border=0
    for(const [pair,count] of edges) {
      if(count===2) continue
      assert.equal(count,1)
      const [a,b]=pair.split('/').map(Number)
      assert.ok(b-a===1 || b-a===stride)
      border++
    }
    assert.equal(border,2*(rows+cols))
  }
})
