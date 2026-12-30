import { inFarm } from './homestead.ts'
import type { Point } from './trails'

// Khu dân cư hư cấu dọc đường đi Trà Sư, mặt tiền hướng về trục z = 58.
export const villageY = 2.8
export const houses = [
  ...[59,69,107,117].map(x=>({x,z:49,face:1 as const})),
  ...[59,69,79,89,99,109,119].map(x=>({x,z:67,face:-1 as const})),
]
export const stalls = [
  {x:82,z:48,face:1,name:'Bánh bò'},
  {x:94,z:48,face:-1,name:'Trái cây'},
  {x:82,z:41,face:1,name:'Rau vườn'},
  {x:94,z:41,face:-1,name:'Bún cá'},
] as const
export const marketOpen = (hour:number)=>hour>=5 && hour<18
export const inVillage = (x:number,z:number)=>inFarm(x,z) || (x>=46 && x<=130 && z>=26 && z<=80)
export const inMarket = ({x,z}:Point)=>x>=83.5 && x<=92.5 && z>=37 && z<=51.2
export const marketEntry = {x:88,z:53.5}
export const pedestriansOnly = ({x,z}:Point)=>x>77 && x<99 && z>27 && z<52.7

// Các hình hộp dùng chung cho Rapier, bản đồ và việc kiểm tra vị trí lưu.
export const buildings = [
  ...houses.map(({x,z})=>({x,z,width:7.6,depth:6.4,height:4.95})),
  {x:88,z:33,width:16,depth:7.6,height:6.4},
  ...stalls.map(({x,z})=>({x,z,width:3.42,depth:4.72,height:2.95})),
]
export function insideBuilding({x,z}: Point) {
  return buildings.some(b=>Math.abs(x-b.x)<b.width/2+.26 && Math.abs(z-b.z)<b.depth/2+.26)
}

// Xe chạy về bên phải theo hai làn, quay đầu ở hai đầu đường theo cung tròn.
const lane = 1.45, west = 50, east = 126
const segment = east-west, half = segment+Math.PI*lane
const circuit = half*2
function lanePosition(s:number) {
  const goingEast = s < half
  const k = goingEast ? s : s-half
  const a = Math.max(0,k-segment)/lane
  const u = Math.min(segment,k)+lane*Math.sin(a)
  return {
    x:goingEast ? west+u : east-u,
    z:58+(goingEast ? 1 : -1)*lane*Math.cos(a),
    yaw:(goingEast ? -Math.PI/2 : Math.PI/2)+a,
  }
}
export function newTraffic() {
  return [6,46,93,132].map((s,i)=>({
    ...lanePosition(s),s,kind:i%2 ? 'motorbike' as const : 'bicycle' as const,
    speed:0,travel:0,visible:false,
  }))
}
export const traffic = newTraffic()

// Khi đổi giờ, xe đang nghỉ có thể trùng chỗ với xe chạy ca tối.
// Chỉ đưa xe trở lại ở đoạn đường đủ trống cho cả người chơi và xe khác.
function rejoin(fleet:typeof traffic, v:typeof traffic[number], player:Point) {
  for (let i=0;i<16;i++) {
    const s=(v.s+circuit*i/16)%circuit
    const p=lanePosition(s)
    if (Math.hypot(p.x-player.x,p.z-player.z)<3) continue
    if (fleet.some(other=>{
      if (!other.visible) return false
      const diff=Math.abs(other.s-s)
      return Math.min(diff,circuit-diff)<7
    })) continue
    Object.assign(v,p,{s,visible:true})
    return
  }
}

export function driveVillage(fleet:typeof traffic,player:Point,hour:number,rain:number,dt:number) {
  for (const [i,v] of fleet.entries()) {
    if (hour<5 || hour>=21 || (i%2===0 && hour>=18.5)) {
      v.visible=false
      v.speed=0
      continue
    }
    if (!v.visible) rejoin(fleet,v,player)
    if (!v.visible) continue
    let pace = (v.kind==='bicycle' ? 2.95 : 5.5)*(1-.28*rain)
    if (v.x<53 || v.x>123) pace = Math.min(pace,2.15)
    if (Math.abs(v.x-88)<8) pace*=.74
    const dx=player.x-v.x, dz=player.z-v.z
    const forward=-dx*Math.sin(v.yaw)-dz*Math.cos(v.yaw)
    const side=dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw)
    if (forward>0 && Math.abs(side)<1.18) pace=Math.min(pace,Math.max(0,forward-2)*1.5)
    // Giữ khoảng cách kể cả qua điểm nối giữa hai vòng chạy.
    for (const other of fleet) {
      if (v===other || !other.visible) continue
      const gap=(other.s-v.s+circuit)%circuit
      pace=Math.min(pace,Math.max(0,gap-3.5)*1.7)
    }
    v.speed+=Math.max(-7*dt,Math.min(2.2*dt,pace-v.speed))
    // Kiểm tra cả khúc cua khi người chơi đứng sát điểm quay đầu.
    let step=v.speed*dt
    const distance2=dx*dx+dz*dz
    if (distance2<6.25) {
      const next=lanePosition((v.s+step)%circuit)
      const gap=(next.x-player.x)**2+(next.z-player.z)**2
      if (gap<1.28**2 && gap<distance2) step=v.speed=0
    }
    v.s=(v.s+step)%circuit
    v.travel+=step
    Object.assign(v,lanePosition(v.s))
  }
}

type Stop = [x:number,z:number,yaw:number,wait:number]
// Mỗi người có lối riêng ở lề đường, dừng khi xem hàng hoặc về tới hiên.
const errands:Stop[][] = [
  [[69,54.45,0,3],[85.35,54.45,0,0],[85.35,48,Math.PI/2,5],[85.35,41,Math.PI/2,4],[85.35,54.45,Math.PI/2,0]],
  [[107,54.45,0,4],[90.65,54.45,0,0],[90.65,41,-Math.PI/2,6],[90.65,48,-Math.PI/2,4],[90.65,54.45,-Math.PI/2,0]],
  [[59,61.65,Math.PI,4],[89,61.65,Math.PI,5]],
  [[99,61.65,Math.PI,5],[119,61.65,Math.PI,3]],
]
function newWalkers() {
  return errands.map((route,i)=>{
    const index=[2,3,0,1][i]
    const [x,z,yaw]=route[index]
    return {x,z,yaw,index,wait:1+i,visible:false,travel:0,walking:false}
  })
}
export const walkers=newWalkers()

export function resetVillage() {
  newTraffic().forEach((v,i)=>Object.assign(traffic[i],v))
  newWalkers().forEach((p,i)=>Object.assign(walkers[i],p))
}

export function dailyLife(player:Point,hour:number,rain:number,dt:number) {
  if (Math.abs(player.x-88)>100 || Math.abs(player.z-54)>92) return
  driveVillage(traffic,player,hour,rain,dt)
  walkers.forEach((p,i)=>{
    if (!p.visible && Math.hypot(p.x-player.x,p.z-player.z)<.85) return
    p.visible=i<2 ? marketOpen(hour) : hour>=6 && hour<20
    p.walking=false
    if (!p.visible) return
    const route=errands[i]
    const next=(p.index+1)%route.length
    const [x,z,,wait]=route[next]
    const dx=x-p.x, dz=z-p.z, d=Math.hypot(dx,dz)
    const paused=p.wait>0
    const heading=paused ? route[p.index][2] : Math.atan2(-dx,-dz)
    p.yaw+=Math.atan2(Math.sin(heading-p.yaw),Math.cos(heading-p.yaw))*Math.min(1,dt*8)
    if (paused) { p.wait-=dt; return }
    const step=Math.min(d,(1.03+.1*i+.26*rain)*dt)
    const px=p.x-player.x, pz=p.z-player.z
    if (px*dx+pz*dz<0 && px*px+pz*pz<1.18) return
    if (d<=step) {
      Object.assign(p,{x,z,wait,index:next})
    } else {
      p.x+=dx/d*step
      p.z+=dz/d*step
    }
    p.walking=true
    p.travel+=step
  })
}

// Gạt phần chuyển động hướng thẳng vào người hoặc xe, vẫn có thể lách ngang.
// Con đường, nhà và quầy hàng tiếp tục dùng va chạm Rapier.
function slide(p:Point,delta:Point,other:Point,radius:number) {
  const dx=p.x-other.x, dz=p.z-other.z
  const distance=Math.hypot(dx,dz)
  if (distance===0 || distance>radius+.3) return
  const inward=-(delta.x*dx+delta.z*dz)/distance
  const overlap=inward-Math.max(0,distance-radius)
  if (overlap>0) {
    delta.x+=dx*overlap/distance
    delta.z+=dz*overlap/distance
  }
}
export function avoidTraffic(p:Point,delta:Point) {
  if (!inVillage(p.x,p.z)) return
  for (const rider of traffic) if (rider.visible) slide(p,delta,rider,1.28)
  for (const person of walkers) if (person.visible) slide(p,delta,person,.68)
}
