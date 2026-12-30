import { newLayout, readLayout, type Layout } from './decor.ts'
import { newOutfit, readOutfit, type Outfit } from './outfit.ts'
import { bounds, floorAt, start } from './terrain.ts'
import { insideBuilding, marketEntry } from './village.ts'
import { farmObstacle, farmPlaces } from './homestead.ts'
import { newFarm, readFarm, type Farm } from './farm.ts'
import { allSites, gardenObstacle, newHarvest, readHarvest, type Harvest } from './harvest.ts'
import { newPantry, readPantry, type Pantry } from './pantry.ts'
import { emptyProgress, knownIds, nextTask, type Progress } from './story.ts'

export const slot = 'that-son:journey:1'
export type Position = { x:number; z:number; yaw:number; pitch:number }
export type Journey = Progress & {
  outfit: Outfit
  cards: string[]
  layout: Layout
  farm: Farm
  harvest: Harvest
  pantry: Pantry
  position: Position
  tracked: string|null
  destination: string
}
export function fresh():Journey {
  return { ...emptyProgress(), cards:[], outfit:newOutfit(), layout:newLayout(), farm:newFarm(), harvest:newHarvest(), pantry:newPantry(), position:{...start,yaw:0,pitch:.025}, tracked:'cam', destination:'view' }
}

function safePosition(value:Position) {
  if (!value || ![value.x,value.z,value.yaw,value.pitch].every(Number.isFinite)) return false
  return value.x>=bounds.west+2 && value.x<=bounds.east-2 && value.z>=bounds.north+2 &&
    value.z<=bounds.south-2 && floorAt(value.x,value.z)>.18 && Math.abs(value.yaw)<1e6 &&
    value.pitch>=-.26 && value.pitch<=1.04
}

export function decode(raw:string|null):Journey {
  const data=fresh()
  if (!raw) return data
  try {
    const record=JSON.parse(raw)
    if (record?.version!==1) return data
    for (const key of Object.keys(knownIds) as (keyof Progress)[]) {
      if (!Array.isArray(record[key])) continue
      data[key]=knownIds[key].filter(id=>record[key].includes(id))
    }
    // Chỉ khôi phục những trang đã hoàn thành đủ các bước trước đó.
    data.pages=data.pages.filter(id=>!nextTask(data,id))
    if (Array.isArray(record.cards)) {
      for (const id of record.cards) if (data.met.includes(id) && !data.cards.includes(id)) data.cards.push(id)
    }
    data.layout=readLayout(record.layout)
    data.outfit=readOutfit(record.outfit)
    data.farm=readFarm(record.farm)
    data.harvest=readHarvest(record.harvest)
    data.pantry=readPantry(record.pantry,data.found.length,data.pages.length)
    if (safePosition(record.position)) {
      const { x,z,yaw,pitch }=record.position
      data.position=insideBuilding(record.position) || gardenObstacle(record.position) || farmObstacle(record.position) ? {...marketEntry,yaw:0,pitch:.025} : {x,z,yaw,pitch}
    }
    data.tracked=knownIds.pages.includes(record.tracked) && !data.pages.includes(record.tracked)
      ? record.tracked : null
    if (knownIds.visited.includes(record.destination) || [...allSites,...farmPlaces].some(s=>s.id===record.destination)) data.destination=record.destination
    else if (!data.tracked && !data.pages.length) data.tracked='cam'
    return data
  } catch { return fresh() }
}

export function encode(p:Progress & Partial<Pick<Journey,'pantry'|'harvest'|'farm'|'layout'|'cards'|'outfit'>>,tracked:string|null,destination:string,position:Position) {
  return JSON.stringify({version:1, visited:p.visited, met:p.met, found:p.found, pages:p.pages,cards:p.cards ?? [],
    tracked,destination,position,outfit:p.outfit ?? newOutfit(),layout:p.layout ?? newLayout(),farm:p.farm ?? newFarm(),harvest:p.harvest ?? newHarvest(),pantry:p.pantry ?? newPantry(p.found.length,p.pages.length)})
}
