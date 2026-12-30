import { bridgeX, channelX, heightAt, khmer, onDeck, quarryDistance, statue, tower } from './terrain.ts'
import { distance, type Point } from './trails.ts'
import { inFarm } from './homestead.ts'
import { onPier } from './harvest.ts'
import { pedestriansOnly } from './village.ts'

export type Mode='foot'|'bike'|'boat'|'race'
export type Waterway='trasu'|'tapa'
export const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x))
export const raceExit={x:29,z:147}
export const raceStart=29, raceLength=112, playerLane=123, rivalLane=132
export const gates=[-1.7,1.9,-1.4,1.85,-1.2].map((offset,i)=>({offset,at:18+i*20}))
export const gateRadius=1.25
export const boatStarts={
  trasu:{x:channelX(36),z:36,yaw:0},
  tapa:{x:-76,z:140,yaw:-Math.PI/2},
}
export function landing(place:Waterway,z:number) {
  if (place==='tapa') return {x:-61,z:141}
  const pier=clamp(z,-50,44)
  return {x:bridgeX(pier),z:pier}
}
export function bikeRestricted(p:Point) {
  if (inFarm(p.x,p.z)) return 'Xin xuống xe trong sân nhà'
  if (onPier(p) || (p.x>98 && p.x<124 && p.z>27 && p.z<45)) return 'Xin xuống xe ở khu vực này'
  if (pedestriansOnly(p)) return 'Xin xuống xe trong sân chợ'
  if (onDeck(p.x,p.z)) return 'Cầu gỗ dành cho người đi bộ'
  if (distance(p,tower)<15 || distance(p,statue)<12 || distance(p,khmer)<14)
    return 'Xin xuống xe ở khu vực thờ tự'
  return ''
}

export type Drive = { speed:number; heading:number }
export function steer(drive:Drive,mode:'bike'|'boat',forward:number,turn:number,brake:boolean,dt:number) {
  const motor=mode==='bike'
  const throttle=clamp(forward,-1,1)
  const target=brake ? 0 : throttle*(motor?(forward<0?4:15):(forward<0?2.4:5.6))
  const gain=brake ? 12 : !forward ? (motor?2.3:1.5) : motor?2:2.6
  drive.speed+=(target-drive.speed)*(1-Math.exp(-gain*dt))
  drive.heading+=clamp(turn,-1,1)*(motor?2.05:1.68)*dt
}

// Bảo vệ cả mũi lẫn đuôi, không cho xuồng xuyên vách đá hay lấn lên cầu gỗ.
export function boatPosition(waterway:Waterway,from:Point,heading:number,step:number) {
  const dx=Math.sin(heading)*step, dz=-Math.cos(heading)*step
  if (waterway==='trasu') {
    const z=clamp(from.z+dz,-53,45)
    const mid=channelX(z)
    const bend=mid-channelX(from.z)
    const x=clamp(from.x+dx+bend,mid-2.05,mid+1.4)
    return {x,z}
  }
  const clear=(p:Point)=>quarryDistance(p.x,p.z)<.84 && heightAt(p.x,p.z)<-.4
  const next={x:from.x+dx,z:from.z+dz}
  if (clear(next)) return next
  const across={x:from.x,z:next.z}
  if (clear(across)) return across
  const along={x:next.x,z:from.z}
  return clear(along)?along:{x:from.x,z:from.z}
}

export function newHeat() {
  return {
    countdown:3,time:0,run:0,rival:0,offset:0,sideSpeed:0,speed:0,rivalSpeed:0,
    energy:1,cleared:0,gate:0,boost:false,flash:0,hit:false,finished:false,
  }
}
export type Heat=ReturnType<typeof newHeat>
export const heat=newHeat()

// Hai làn riêng. Cổng đúng nhịp hồi lực và cú rẽ muộn sẽ làm mất đà.
export function raceStep(r:Heat,turn:number,push:boolean,dt:number) {
  if (r.finished) return
  if (r.countdown>0) {
    r.countdown=Math.max(0,r.countdown-dt)
    return
  }
  r.time+=dt
  r.flash=Math.max(0,r.flash-dt)
  r.sideSpeed+=(clamp(turn,-1,1)*4.9-r.sideSpeed)*(1-Math.exp(-12*dt))
  r.offset=clamp(r.offset+dt*r.sideSpeed,-2.55,2.55)
  r.boost=push && r.energy>0
  r.energy=clamp(r.energy+(r.boost?-.21:push?0:.075)*dt,0,1)
  const pace=r.boost?13.6:8.6
  r.speed+=(pace-r.speed)*(1-Math.exp(-2.6*dt))
  r.run=Math.min(raceLength,r.run+r.speed*dt)
  const marker=gates[r.gate]
  if (marker && r.run>=marker.at) {
    r.gate++
    r.hit=Math.abs(r.offset-marker.offset)<=gateRadius
    r.flash=.9
    if (r.hit) {
      r.cleared++
      r.energy=Math.min(1,r.energy+.3)
    } else r.speed*=.43
  }
  r.rivalSpeed+=(10.7+.5*Math.sin(r.time*2)-r.rivalSpeed)*(1-Math.exp(-2.5*dt))
  r.rival=Math.min(raceLength,r.rival+r.rivalSpeed*dt)
  r.finished=r.run>=raceLength
}
