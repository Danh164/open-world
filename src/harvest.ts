import { capacity, itemCount, type Pantry } from './pantry.ts'
import type { Place, Point } from './trails'

export const crops=['mango','palm','flower','rice'] as const
export type Crop=typeof crops[number]
export const ingredients=[...crops,'fish'] as const
export type Ingredient=typeof ingredients[number]
export type Site=Ingredient|'stove'
export const ingredientNames:Record<Ingredient,string>={
  mango:'Xoài',palm:'Thốt nốt',flower:'Điên điển',rice:'Gạo',fish:'Cá',
}
export const limit=9, regrow=30
export const pond={x:61,z:34,rx:9.2,rz:6.5}
export const stove={x:111,z:31,width:6,depth:3.6}
export const pondPalms=[
  {x:52.7,z:30.22,r:.21,h:4.6},{x:51.39,z:37.31,r:.21,h:4.6},{x:54.01,z:39.32,r:.21,h:4.6},
]
export const gardenProps=[
  {x:102,z:34,r:.42,h:3.4},{x:120,z:33,r:.38,h:4.6},
  {x:103,z:42,r:.92,h:1},{x:120,z:42,r:1,h:1.1},
]
type GardenSite=Place & {key:Site;radius:number;pitch:number}
function site(key:Site,name:string,alias:string,x:number,z:number,ax:number,az:number,radius:number,pitch:number):GardenSite {
  return {id:'garden-'+key,key,name,alias,x,z,approach:{x:ax,z:az},kind:'garden',radius,pitch}
}
export const sites:Record<Site,GardenSite>={
  fish:site('fish','Ao làng','Câu cá',69.6,34,71.3,34,2.8,.195),
  mango:site('mango','Cây xoài','Hái xoài',102,34,104.4,34.9,3.15,.015),
  palm:site('palm','Cây thốt nốt','Hái thốt nốt',120,33,117.6,34,3.15,-.11),
  flower:site('flower','Luống điên điển','Hái bông điên điển',103,42,105.3,41,3.15,.148),
  rice:site('rice','Sân phơi lúa','Lấy gạo',120,42,117.6,41,3.15,.27),
  stove:site('stove','Bếp quê','Nấu ăn',111,32.25,111,35.1,3.6,.075),
}
export const allSites=Object.values(sites)
export function siteAt(p:Point) {
  if (p.z<28 || p.z>46 || p.x<67 || p.x>124) return
  return allSites.find(s=>(s.key!=='stove'||p.z>32.8) && (p.x-s.x)**2+(p.z-s.z)**2<=s.radius**2)
}

export function onPier({x,z}:Point) {
  return x>=68.32 && x<=71.6 && Math.abs(z-pond.z)<=.82
}
export function inPond(p:Point) {
  return ((p.x-pond.x)/(pond.rx+.32))**2+((p.z-pond.z)/(pond.rz+.32))**2<1 && !onPier(p)
}
// Bờ ao là một đường elip, trừ phần cầu ván. Cho phép bước dọc mép nước.
export function shoreStep(p:Point,delta:Point) {
  if (p.x<50 || p.x>72 || p.z<26 || p.z>42) return
  const x=p.x+delta.x,z=p.z+delta.z
  if (!inPond({x,z})) return
  if (!inPond({x,z:p.z})) delta.z=0
  else if (!inPond({x:p.x,z})) delta.x=0
  else delta.z=delta.x=0
}
export function gardenObstacle(p:Point) {
  const dx=Math.max(0,Math.abs(p.x-stove.x)-stove.width/2)
  const dz=Math.max(0,Math.abs(p.z-stove.z)-stove.depth/2)
  return inPond(p) || Math.hypot(dx,dz)<.315
    || [...gardenProps,...pondPalms].some(o=>Math.hypot(o.x-p.x,o.z-p.z)<o.r+.315)
}

export type Harvest={
  stock:Record<Ingredient,number>
  wait:Partial<Record<Crop,number>>
  cooked:string[]
}
// Chỉ tính hai nguyên liệu chính trong trò chơi. Gia vị và phần còn lại có sẵn ở bếp.
export const recipes:Record<string,readonly [Ingredient,Ingredient]>={
  baker:['rice','palm'],orchard:['mango','palm'],greens:['flower','mango'],broth:['fish','rice'],
}
export function newHarvest():Harvest {
  return {stock:{mango:0,palm:0,flower:0,rice:0,fish:0},wait:{},cooked:[]}
}
export function readHarvest(raw:unknown):Harvest {
  const out=newHarvest()
  if (!raw || typeof raw!=='object') return out
  const {stock,wait,cooked}=raw as Partial<Harvest>
  for (const k of ingredients) {
    const n=stock?.[k]
    if (n && n>0 && Number.isSafeInteger(n)) out.stock[k]=Math.min(n,limit)
  }
  for (const k of crops) {
    const n=wait?.[k]
    if (n && n>0 && Number.isSafeInteger(n)) out.wait[k]=Math.min(n,regrow)
  }
  if (Array.isArray(cooked)) out.cooked=Object.keys(recipes).filter(key=>cooked.includes(key))
  return out
}
export function gather(h:Harvest,key:Ingredient):Harvest|null {
  if (!ingredients.includes(key) || h.stock[key]>=limit || (key!=='fish' && h.wait[key])) return null
  const n=Math.min(limit,h.stock[key]+(key==='fish'?1:2))
  const wait=key==='fish'?h.wait:{...h.wait,[key]:regrow}
  return {...h,stock:{...h.stock,[key]:n},wait}
}
export function grow(h:Harvest):Harvest {
  if (!crops.some(key=>h.wait[key])) return h
  const wait={...h.wait}
  for (const k of crops) {
    const n=wait[k]
    if (!n) continue
    if (n<=1) delete wait[k]
    else wait[k]=n-1
  }
  return {...h,wait}
}
export function cookMeal(h:Harvest,p:Pantry,role:string) {
  if (!Object.hasOwn(recipes,role) || itemCount(p)>=capacity) return null
  const [a,b]=recipes[role]
  if (!h.stock[a] || !h.stock[b]) return null
  const stock={...h.stock,[a]:h.stock[a]-1,[b]:h.stock[b]-1}
  const cooked=h.cooked.includes(role)?h.cooked:[...h.cooked,role]
  return {harvest:{...h,stock,cooked},pantry:{...p,items:{...p.items,[role]:p.items[role]+1}}}
}
