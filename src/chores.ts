import type { Farm, FarmAction } from './farm'
import { sites, type Crop, type Harvest } from './harvest.ts'
import type { Point } from './trails'

export const bedOffsets=[-2.12,0,2.12]
export const choreMotion={progress:0,approach:0,elapsed:0}
type Plan={
  point:Point
  facing:number
  seconds:number
  label:string
  message:string
}
export type Chore=Plan & (
  | {action: FarmAction; farm:Farm}
  | {action:{type:Crop}; harvest:Harvest}
)

// Mặt luống và hàng rào cùng nằm sát đường đi. Nhân vật đến đúng bên
// ngoài hàng rào, dù người chơi mở bảng từ đầu nào của khu vườn.
export function farmChore(action:FarmAction,farm:Farm,message:string):Chore|null {
  function plan(x:number,z:number,seconds:number,label:string):Chore {
    return {action,farm,message,point:{x,z},seconds,label,facing:0}
  }
  switch(action.type) {
    case 'sow': case 'water': case 'pick': {
      const label={sow:'Gieo hạt',water:'Tưới nước',pick:'Bẻ bắp'}[action.type]
      return plan(79+bedOffsets[action.index]-.16,94.32,action.type==='water'?2.1:1.7,label+' · Luống '+(action.index+1))
    }
    case 'feed': return plan(98.25,94.34,2.05,'Rải bắp cho gà')
    case 'collect': return plan(100.91,94.32,1.85,'Nhặt trứng')
    case 'adopt': return plan(94,92.25,2.35,'Đón '+farm.dog!.name+' về nhà')
    case 'treat': return plan(94,92.25,2.3,'Cho '+farm.dog!.name+' ăn')
    case 'pet': return plan(94,92.25,2.4,'Xoa đầu '+farm.dog!.name)
    case 'play': return plan(94,92.25,4,'Chơi ném bóng')
    default: return null
  }
}

export function gardenChore(type:Crop,from:Point,harvest:Harvest,message:string):Chore {
  const site=sites[type]
  const facing=Math.atan2(from.x-site.x,from.z-site.z)
  const reach=type==='flower'||type==='rice'?1.44:1.02
  const point={x:site.x+reach*Math.sin(facing),z:site.z+reach*Math.cos(facing)}
  return {action:{type},harvest,message,point,seconds:1.65,facing,label:site.alias}
}

export function beginChore() {
  choreMotion.progress=choreMotion.elapsed=choreMotion.approach=0
}

// Chỉ bắt đầu động tác tay sau khi đi tới, quay người và dừng chân.
export function choreStep(job:Chore,from:Point,dt:number) {
  const m=choreMotion
  const dx=job.point.x-from.x, dz=job.point.z-from.z
  const distance=Math.hypot(dx,dz)
  const step=Math.min(distance,3.35*dt)
  m.elapsed+=dt
  if (distance<.012) {
    m.approach+=dt
    m.progress=Math.max(0,Math.min(1,(m.approach-.22)/job.seconds))
  }
  const fraction=distance?step/distance:0
  return {x:from.x+dx*fraction,z:from.z+dz*fraction,speed:step/dt,
    facing:distance>.12?Math.atan2(-dx,-dz):job.facing}
}
