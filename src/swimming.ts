import { onPier, pond } from './harvest.ts'
import { bridgeX, channelX, heightAt, lake, onDeck, smooth, taPa, tram } from './terrain.ts'
import { villageY } from './village.ts'
import type { Point } from './trails'

export type Pool='cam'|'tapa'|'trasu'|'pond'
export type Dock='bridge'|'pier'
export type Dive={pool:Pool;start:Point;end:Point;y:number;time:number}
export const poolNames={cam:'Hồ núi Cấm',tapa:'Hồ Tà Pạ',trasu:'Trà Sư',pond:'Ao làng'}
export const wetlandTrees:{x:number;z:number;r:number}[]=[]
export const pondLevel=villageY+.035

// Chỉ mặt nước có trong cảnh mới được dùng để tính độ nổi. Ao làng nằm
// trên nền phẳng của xóm, nên đáy ao được tính theo elip của lưới nước.
export function waterAt(p:Point,level:number) {
  const {x,z}=p
  if (Math.abs(x-pond.x)<pond.rx && Math.abs(z-pond.z)<pond.rz && !onPier(p)) {
    const r=Math.hypot((x-pond.x)/pond.rx,(z-pond.z)/pond.rz)
    if (r<1) return {pool:'pond' as const,level:pondLevel,depth:1.55*smooth(1,.73,r)}
  }
  let pool:Pool
  if (Math.abs(x-lake.x)<=29 && Math.abs(z-lake.z)<=35) pool='cam'
  else if (Math.abs(x-taPa.x)<=39 && Math.abs(z-taPa.z)<=30) pool='tapa'
  else if (Math.abs(x-tram.x)<=tram.rx+8 && Math.abs(z-tram.z)<=tram.rz+8 && !onDeck(x,z)) pool='trasu'
  else return null
  const depth=level-heightAt(x,z)
  return depth>0?{pool,level,depth}:null
}

export function dockAt(p:Point):Dock|null {
  if (onPier(p)) return 'pier'
  if (p.z>=-56 && p.z<=46 && onDeck(p.x,p.z)) return 'bridge'
  return null
}

// Hai ngưỡng riêng để động tác không bật tắt liên tục tại mép nước.
export const deepEnough=(depth:number,swimming:boolean)=>depth>=(swimming?.67:.89)

export function startDive(from:Point & {y:number},access:Dock|'trasu'|'tapa'):Dive {
  const pool=access==='pier'?'pond':access==='bridge'?'trasu':access
  const {x,z,y}=from
  let end:Point
  if (pool==='pond') end={x:66.8,z:pond.z}
  else if (pool==='trasu') end={x:channelX(z)-.45,z}
  else end={x:x+(taPa.x-x)*.055,z:z+(taPa.z-z)*.055}
  return {pool,start:{x,z},end,y,time:0}
}

export function divePoint(dive:Dive,level:number) {
  const {start,end,time}=dive
  const t=Math.min(1,time/.78)
  const water=dive.pool==='pond'?pondLevel:level
  return {
    x:start.x+(end.x-start.x)*t,z:start.z+(end.z-start.z)*t,
    y:dive.y+(water-dive.y)*t+4*t*(1-t)*1.17,
  }
}

// Điểm khô cho cả nút Về bờ và bản lưu. Không ghi tư thế bơi vào bản lưu.
export function swimExit(pool:Pool,p:Point) {
  if (pool==='pond') return {x:71.3,z:34}
  if (pool==='cam') return {x:-31,z:37}
  if (pool==='tapa') return {x:-61,z:141}
  const z=Math.min(44,Math.max(-50,p.z))
  return {x:bridgeX(z),z}
}

// Trượt dọc trụ cầu, thân tràm và xuồng neo. Giữ nguyên luồng đi bộ trên cầu.
export function slideInMarsh(p:Point,step:Point) {
  const z=p.z+step.z
  if (z<-67 || z>59) return
  const mid=bridgeX(z)
  const side=p.x<bridgeX(p.z)?-1:1
  const edge=side*(p.x+step.x-mid)
  if (edge<1.96) step.x=mid+side*1.96-p.x
  const boatZ=Math.max(-13,Math.min(-7,z))
  const boatX=channelX(-10)+1.15+(channelX(-8)-channelX(-12))*.25*(boatZ+10)
  const push=(x:number,z:number,r:number)=>{
    const dx=p.x+step.x-x,dz=p.z+step.z-z
    if (Math.abs(dx)>r || Math.abs(dz)>r) return
    const d=Math.hypot(dx,dz)
    if (d>=r || !d) return
    step.x+=dx*(r/d-1)
    step.z+=dz*(r/d-1)
  }
  push(boatX,boatZ,1.04)
  for (const tree of wetlandTrees) push(tree.x,tree.z,tree.r+.32)
}
