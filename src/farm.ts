import { ingredientNames, ingredients, limit, type Harvest } from './harvest.ts'
import type { FarmStop } from './homestead'
import type { Pantry } from './pantry'
import { marketOpen } from './village.ts'

export const growTime=24, waterBonus=8, layingTime=18, henPrice=8
export const mealTime=60, maxBond=20
export type Dog={name:string;fed:number;bond:number}
export function petName(value:unknown) {
  if (typeof value!=='string') return ''
  return Array.from(value.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} -]/gu,'').replace(/\s+/g,' ').trim()).slice(0,14).join('').trim()
}
export const friendship=(dog:Dog)=>dog.bond===maxBond?'Bạn thân':dog.bond>=10?'Quấn quýt':dog.bond>=4?'Thân quen':'Mới làm quen'
export const houses=[
  {name:'Nhà mái lá',upgrade:24},
  {name:'Nhà mái ngói',upgrade:42},
  {name:'Nhà có gác',upgrade:0},
]
export const goods=['seed','corn','egg',...ingredients] as const
export type Good=typeof goods[number]
export const names={seed:'Hạt giống',corn:'Bắp',egg:'Trứng',...ingredientNames}
export const prices:Record<Good,{buy:number;sell:number}>={
  seed:{buy:1,sell:0},corn:{buy:3,sell:2},egg:{buy:0,sell:4},
  mango:{buy:2,sell:1},palm:{buy:2,sell:1},flower:{buy:2,sell:1},rice:{buy:2,sell:1},fish:{buy:4,sell:2},
}
export type Plot={left:number; watered:boolean}|null
export type Farm={
  dog:Dog|null
  level:number
  hens:number
  feed:number
  nest:number
  plots:Plot[]
  store:{seed:number;corn:number;egg:number}
}
export type FarmAction=
  | {type:'adopt'|'rename';name:string}
  | {type:'pet'|'treat'|'play'}
  | {type:'sow'|'water'|'pick'; index:number}
  | {type:'feed'|'collect'|'hen'|'upgrade'}
  | {type:'buy'|'sell'; good:Good}
type Supplies={farm:Farm;pantry:Pantry;harvest:Harvest}

export function newFarm():Farm {
  return {dog:null,level:1,hens:1,feed:0,nest:0,plots:[null,null,null],store:{seed:3,corn:1,egg:0}}
}
export const maximum=(key:Good)=>key==='corn'?18:limit
export function quantity({farm,harvest}:Pick<Supplies,'farm'|'harvest'>,k:Good) {
  return k==='seed'||k==='corn'||k==='egg' ? farm.store[k] : harvest.stock[k]
}
export function readFarm(raw:unknown):Farm {
  const out=newFarm()
  if (!raw || typeof raw!=='object' || Array.isArray(raw)) return out
  const f=raw as Partial<Farm>
  function count(n:unknown,cap:number,fallback=0) {
    return typeof n==='number' && Number.isSafeInteger(n) && n>=0 ? Math.min(cap,n) : fallback
  }
  out.level=Math.max(1,count(f.level,houses.length))
  const name=petName(f.dog?.name)
  if (f.dog && name) out.dog={name,bond:count(f.dog.bond,maxBond),fed:count(f.dog.fed,mealTime)}
  out.hens=Math.max(1,count(f.hens,out.level))
  out.nest=count(f.nest,out.hens)
  out.feed=out.nest?0:count(f.feed,layingTime)
  for (const k of ['corn','seed','egg'] as const) out.store[k]=count(f.store?.[k],maximum(k))
  if (Array.isArray(f.plots)) out.plots=out.plots.map((_,i)=>{
    const plot=f.plots?.[i]
    if (!plot || !Number.isSafeInteger(plot.left) || plot.left<0 || plot.left>growTime) return null
    return {left:plot.left,watered:plot.watered===true}
  })
  return out
}

export function growthStage(p:Plot):0|1|2|3 {
  return !p?0:!p.left?3:p.left>growTime/2?1:2
}

// Cùng nhịp một giây với vườn bếp. Không dùng đồng hồ hệ thống hoặc giờ chỉnh tay.
export function tickFarm(f:Farm):Farm {
  if (!f.feed && !f.dog?.fed && !f.plots.some(p=>p?.left)) return f
  const dog=f.dog?.fed ? {...f.dog,fed:f.dog.fed-1} : f.dog
  const plots=f.plots.map(p=>p?.left?{...p,left:p.left-1}:p)
  return {...f,dog,plots,feed:Math.max(0,f.feed-1),nest:f.feed===1?f.hens:f.nest}
}

export function trade(s:Supplies,k:Good,side:'buy'|'sell') {
  if (!goods.includes(k) || (side!=='buy' && side!=='sell')) return null
  const buying=side==='buy'
  const price=prices[k][side]
  const amount=quantity(s,k)+(buying?1:-1)
  const coins=s.pantry.coins+(buying?-price:price)
  if (!price || amount<0 || amount>maximum(k) || coins<0 || !Number.isSafeInteger(coins)) return null
  const pantry={...s.pantry,coins}
  if (k==='seed'||k==='corn'||k==='egg') {
    return {pantry,farm:{...s.farm,store:{...s.farm.store,[k]:amount}}}
  }
  return {pantry,harvest:{...s.harvest,stock:{...s.harvest.stock,[k]:amount}}}
}

// Chỉ trả về các trường cần đổi để giao dịch được ghi một lần cùng với số xu.
export function work(s:Supplies,at:FarmStop,hour:number,a:FarmAction):Partial<Supplies>|null {
  const {farm:f,pantry:p}=s
  const {store,level}=f
  switch(a.type) {
    case 'adopt': case 'rename': {
      const name=petName(a.name)
      if (at!=='dog' || !name || (a.type==='adopt')===!!f.dog) return null
      return {farm:{...f,dog:f.dog?{...f.dog,name}:{name,bond:0,fed:0}}}
    }
    case 'pet': case 'treat': case 'play': {
      const dog=f.dog
      if (at!=='dog' || !dog || (a.type==='treat' && dog.fed)) return null
      const gain=a.type==='treat'?3:a.type==='play'?2:1
      return {farm:{...f,dog:{...dog,bond:Math.min(maxBond,dog.bond+gain),fed:a.type==='treat'?mealTime:dog.fed}}}
    }
    case 'buy': case 'sell':
      return at==='trade' && marketOpen(hour) ? trade(s,a.good,a.type) : null
    case 'upgrade': {
      const cost=houses[level-1].upgrade
      if (at!=='home' || !cost || p.coins<cost) return null
      return {farm:{...f,level:level+1},pantry:{...p,coins:p.coins-cost}}
    }
    case 'hen':
      if (at!=='coop' || f.hens>=level || p.coins<henPrice || f.feed) return null
      return {farm:{...f,hens:f.hens+1},pantry:{...p,coins:p.coins-henPrice}}
    case 'feed':
      if (at!=='coop' || !store.corn || f.feed || f.nest) return null
      return {farm:{...f,feed:layingTime,store:{...store,corn:store.corn-1}}}
    case 'collect':
      if (at!=='coop' || !f.nest || store.egg>=maximum('egg')) return null
      const take=Math.min(f.nest,maximum('egg')-store.egg)
      return {farm:{...f,nest:f.nest-take,store:{...store,egg:store.egg+take}}}
    case 'sow': case 'water': case 'pick': {
      const i=a.index
      if (at!=='field' || !Number.isInteger(i) || i<0 || i>=f.plots.length) return null
      const plots=[...f.plots],plot=plots[i]
      if (a.type==='sow') {
        if (plot || !store.seed) return null
        plots[i]={left:growTime,watered:false}
        return {farm:{...f,plots,store:{...store,seed:store.seed-1}}}
      }
      if (!plot) return null
      if (a.type==='water') {
        if (plot.watered || !plot.left) return null
        plots[i]={left:Math.max(0,plot.left-waterBonus),watered:true}
        return {farm:{...f,plots}}
      }
      const corn=store.corn+level+1
      if (plot.left || corn>maximum('corn')) return null
      plots[i]=null
      return {farm:{...f,plots,store:{...store,corn}}}
    }
    default: return null
  }
}
