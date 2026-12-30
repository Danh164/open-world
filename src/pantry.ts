import { vendors } from './vendors.ts'

export type Pantry = { coins:number; items:Record<string,number>; boost:number }
export const capacity=8, maxBoost=180
export const raceBonus=8, keepsakeBonus=3, pageBonus=6
export const itemPrices:Record<string,number>={baker:3,orchard:4,greens:5,broth:6}
export const itemSeconds:Record<string,number>={baker:30,orchard:40,greens:50,broth:60}
const roles=vendors.map(v=>v.role)

function validCount(n:unknown):n is number {
  return typeof n==='number' && Number.isSafeInteger(n) && n>=0
}

export function newPantry(found=0,pages=0):Pantry {
  // Bản lưu trước khi có túi vẫn được tính thưởng cho kỷ vật và trang đã tìm.
  const coins=20+(validCount(found)?found:0)*keepsakeBonus+(validCount(pages)?pages:0)*pageBonus
  return {coins:validCount(coins)?coins:20,items:Object.fromEntries(roles.map(role=>[role,0])),boost:0}
}

export function readPantry(raw:unknown,found=0,pages=0):Pantry {
  const result=newPantry(found,pages)
  if (!raw || typeof raw!=='object' || Array.isArray(raw)) return result
  const {coins,items,boost}=raw as Partial<Pantry>
  if (validCount(coins)) result.coins=coins
  if (typeof boost==='number' && boost>=0 && boost<=maxBoost) result.boost=boost
  if (items && typeof items==='object' && !Array.isArray(items)) {
    let space=capacity
    for (const role of roles) {
      if (!Object.hasOwn(items,role) || !validCount(items[role])) continue
      result.items[role]=Math.min(items[role],space)
      space-=result.items[role]
    }
  }
  return result
}

export function itemCount(p:Pantry):number {
  return roles.reduce((total,role)=>total+p.items[role],0)
}

export function buyFood(p:Pantry,role:string):Pantry|null {
  if (!roles.includes(role) || itemCount(p)>=capacity || p.coins<itemPrices[role]) return null
  return {...p,coins:p.coins-itemPrices[role],items:{...p.items,[role]:p.items[role]+1}}
}

export function eatFood(p:Pantry,role:string):Pantry|null {
  if (!roles.includes(role) || p.items[role]<1 || p.boost+itemSeconds[role]>maxBoost) return null
  return {...p,boost:p.boost+itemSeconds[role],items:{...p.items,[role]:p.items[role]-1}}
}

export function reward(p:Pantry,amount:number):Pantry {
  const coins=validCount(amount) ? Math.min(Number.MAX_SAFE_INTEGER,p.coins+amount) : p.coins
  return {...p,coins}
}
