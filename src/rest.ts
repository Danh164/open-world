import { inPond, onPier } from './harvest.ts'
import { farmBuildings } from './homestead.ts'
import { floorAt } from './terrain.ts'
import { stalls, villageY } from './village.ts'
import type { Point } from './trails.ts'

export const lookoutBench={x:13.9,y:15.64,z:-30}
export const porchStools=[1.935,3.685]
export const porchTableZ=2.374
export const marketStoolOffset=1.88
export const restWarning='Hãy chọn chỗ khô ráo, thoải hơn và đủ rộng để ngồi.'

export type RestPose=Point & {
  kind:'ground'|'bench'|'porch'|'market'
  y:number
  yaw:number
  slopeX:number
  slopeZ:number
  seatHeight:number
}

// Các mốc cùng hệ tọa độ với mặt ghế trong Scenery và Farmhouse.
export function outdoorSeat({x,z}:Point):RestPose|null {
  const bench=lookoutBench
  if (Math.abs(x-bench.x)<1.65 && Math.abs(z-bench.z)<1.5) {
    const side=z<bench.z?-1:1
    return {kind:'bench',x:bench.x+Math.max(-.82,Math.min(.82,x-bench.x)),z:bench.z+side*.07,
      y:bench.y+.605-.48,yaw:side>0?Math.PI:0,slopeX:0,slopeZ:0,seatHeight:.48}
  }
  if (z>37 && z<52) {
    for (const stall of stalls) {
      const gap=Math.abs(z-stall.z)
      if (gap<2.36 || gap>3.42 || Math.abs(x-stall.x)>.88) continue
      const side=Math.sign(z-stall.z)
      return {kind:'market',x:stall.x-stall.face*.02,z:stall.z+side*(marketStoolOffset+.045),
        y:villageY,yaw:side>0?Math.PI:0,slopeX:0,slopeZ:0,seatHeight:.493}
    }
  }
  const home=farmBuildings[0]
  if (z<home.z+3 || z>home.z+4.4) return null
  for (const dx of porchStools) {
    if (Math.abs(x-home.x-dx)>.84) continue
    return {kind:'porch',x:home.x+dx,z:home.z+porchTableZ+.05,y:villageY+.54,
      yaw:Math.PI,slopeX:0,slopeZ:0,seatHeight:.422}
  }
  return null
}

// Kiểm tra cả vị trí ngồi lẫn chỗ đặt chân trên đất và các cầu ván.
export function groundRest(p:Point,yaw:number,water:number,free:(x:number,y:number,z:number)=>boolean):RestPose|null {
  const {x,z}=p
  const pier=onPier(p)
  const y=floorAt(x,z)
  if (inPond(p) || y<water+.18) return null
  const slopeX=pier?0:(floorAt(x+.3,z)-floorAt(x-.3,z))/.6
  const slopeZ=pier?0:(floorAt(x,z+.3)-floorAt(x,z-.3))/.6
  if (Math.hypot(slopeX,slopeZ)>.58) return null
  // Nếu sát vách hay bờ nước, thử xoay sang hướng còn khoảng trống để duỗi chân.
  for (const turn of [0,1,-1,2,-2,3,-3,4]) {
    const face=yaw+turn*Math.PI/4
    const dx=-Math.sin(face),dz=-Math.cos(face)
    let clear=true
    for (const side of [-.21,0,.21]) {
      const vx=dx*.77-dz*side,vz=dz*.77+dx*side
      const tip={x:x+vx,z:z+vz}
      const rise=vx*slopeX+vz*slopeZ
      const ground=floorAt(tip.x,tip.z)
      if (ground<water+.18 || Math.abs(ground-y-rise)>.13 || inPond(tip) || (pier && !onPier(tip)) ||
          !free(vx,rise,vz)) {
        clear=false
        break
      }
    }
    if (clear) return {kind:'ground',x,z,y:y+(pier ? .103 : 0),yaw:face,slopeX,slopeZ,seatHeight:0}
  }
  return null
}
