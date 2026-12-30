import { Box3, Group, MathUtils, PerspectiveCamera, Ray, Vector3 } from 'three'
import { cols, rows, walkable, type Piece, type Point } from './decor.ts'

const limitX=cols/4-.24, limitZ=rows/4-.24, ceiling=2.72, floor=.18
export const normalDistance=2.95

// Bước qua ngưỡng cửa tới ô trống đầu phòng. Khi có vật cản, giữ nhân vật
// ở phía cửa thay vì đặt nhân vật sang bên kia món đồ.
export function entryPoint(pieces:Piece[]) {
  let z=2.05
  while (z>.5 && walkable(0,z-.1,pieces)) z-=.1
  return {x:0,z}
}

export class RoomCamera {
  readonly lens=new PerspectiveCamera(62,1,.025,28)
  yaw=0
  pitch=.19
  distance=normalDistance
  range=normalDistance
  private obstacles:Box3[]=[]
  private aim=new Vector3()
  private direction=new Vector3()
  private ray=new Ray()
  private hit=new Vector3()

  reset() {
    this.yaw=0
    this.pitch=.19
    this.range=this.distance=normalDistance
    this.obstacles=[]
  }

  // Các món đồ chỉ được dời trong chế độ trang trí. Tính khối chắn một lần
  // lúc quay lại phòng, tránh dò từng tam giác của cả căn nhà mỗi khung hình.
  measure(items:Group) {
    this.obstacles=items.children.map(group=>new Box3().setFromObject(group).expandByScalar(.075))
      .filter(box=>box.max.y>floor)
  }

  turn(dx:number,dy:number) {
    this.yaw+=dx*.005
    this.pitch=MathUtils.clamp(this.pitch+dy*.004,-.26,.94)
  }

  zoom(distance:number) {
    this.distance=MathUtils.clamp(distance,1.65,4.2)
  }

  // Giống ngoài sân, W hướng vào màn hình, D hướng về bên phải máy quay.
  movement(side:number,back:number) {
    const c=Math.cos(this.yaw),s=Math.sin(this.yaw)
    return {x:side*c-back*s,z:side*s+back*c}
  }

  follow({x,z}:Point,sitting:number,dt:number) {
    const {yaw,pitch,aim,direction,lens}=this
    const cos=Math.cos(pitch)
    direction.set(-Math.sin(yaw)*cos,Math.sin(pitch),Math.cos(yaw)*cos)
    aim.set(x,1.28-.24*sitting,z)
    let max=this.distance
    for (const axis of ['x','y','z'] as const) {
      const d=direction[axis]
      if (Math.abs(d)<.0001) continue
      const bound=axis==='y' ? (d>0?ceiling:floor) : Math.sign(d)*(axis==='x'?limitX:limitZ)
      max=Math.min(max,(bound-aim[axis])/d)
    }
    this.ray.set(aim,direction)
    for (const box of this.obstacles) {
      if (box.containsPoint(aim)) continue
      const point=this.ray.intersectBox(box,this.hit)
      if (point) max=Math.min(max,point.distanceTo(aim))
    }
    // Lùi dần khi hết vật cản, thu ngay khi chạm tường. Khi sát tường
    // nâng tầm mắt và làm mờ nhân vật để nón không che hết khung hình.
    max=Math.max(0,max)
    this.range=Math.min(max,MathUtils.damp(this.range,max,9,dt))
    const near=1-MathUtils.smoothstep(this.range,.62,1.9)
    const fov=62+Math.max(0,1-lens.aspect)*17+near*14
    if (Math.abs(lens.fov-fov)>.02) {
      lens.fov=fov
      lens.updateProjectionMatrix()
    }
    lens.position.copy(aim).addScaledVector(direction,this.range)
    lens.position.y=Math.min(ceiling,lens.position.y+near*.24)
    lens.rotation.set(-pitch,-yaw,0,'YXZ')
    lens.updateMatrixWorld()
    return MathUtils.smoothstep(this.range,.62,1.1)
  }
}
