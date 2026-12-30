import { Group, MathUtils, OrthographicCamera, Plane, Raycaster, Vector2, Vector3 } from 'three'
import { create } from 'zustand'
import type { Piece, Point } from './decor'
import { findSeat, type SeatRoute } from './seating'

type Sitting={
  phase:'idle'|'approach'|'sitting'|'rising'|'blocked'
  route:SeatRoute|null
}
const idle:Sitting={phase:'idle',route:null}
export const useSeat=create<Sitting>(()=>idle)

export function sitDown(pieces:Piece[],id?:number) {
  const {phase}=useSeat.getState()
  if (!roomView.avatar || phase==='sitting' || phase==='rising') return
  const route=findSeat(roomView.avatar,pieces,id)
  roomView.destination=null
  useSeat.setState({phase:route?'approach':'blocked',route})
}

export function standUp() {
  const {phase}=useSeat.getState()
  if (phase==='sitting') useSeat.setState({phase:'rising'})
  else if (phase!=='rising') useSeat.setState(idle)
}

// Dùng chung camera cho dựng hình và chọn đồ. Vùng nhìn chừa chỗ cho bảng nội thất,
// còn tọa độ con trỏ tính trên toàn bộ cửa sổ.
const lens=new OrthographicCamera(-6,6,5,-5,.1,70)
const origin=new Vector3(1.85,11.3,12)
lens.position.copy(origin)
lens.lookAt(0,1.16,0)
lens.updateMatrixWorld()
const ray=new Raycaster()
const floor=new Plane(new Vector3(0,1,0),0)
const pointer=new Vector2()
const hit=new Vector3()

export const roomView={
  lens,
  closeUp:false,
  follow({x,z}:Point,dt:number) {
    if (!this.closeUp && lens.zoom===1) return
    const target=this.closeUp?1.72:1
    if (lens.zoom!==target) {
      lens.zoom=MathUtils.damp(lens.zoom,target,10,dt)
      if (Math.abs(target-lens.zoom)<.001) lens.zoom=target
      lens.updateProjectionMatrix()
    }
    const factor=(lens.zoom-1)/.72
    lens.position.set(origin.x+x*factor*.82,origin.y,origin.z+z*factor*.78)
    lens.updateMatrixWorld()
  },
  avatar:null as Point|null,
  reset() {
    this.avatar=null
    useSeat.setState(idle)
    this.closeUp=false
    this.destination=null
    lens.zoom=1
    lens.position.copy(origin)
    lens.updateProjectionMatrix()
    lens.updateMatrixWorld()
  },
  objects:null as Group|null,
  destination:null as Point|null,
  fit(area:DOMRect,width:number,height:number) {
    const cx=area.x+area.width*.5, cy=area.y+area.height*.5
    const unit=Math.min(area.width/11.25,area.height/8.08)
    if (!unit) return
    lens.left=-cx/unit
    lens.right=(width-cx)/unit
    lens.top=cy/unit
    lens.bottom=(cy-height)/unit
    lens.updateProjectionMatrix()
  },
  pick(clientX:number,clientY:number,select=false) {
    pointer.set(clientX/window.innerWidth*2-1,1-clientY/window.innerHeight*2)
    ray.setFromCamera(pointer,lens)
    ray.ray.intersectPlane(floor,hit)
    let id:number|undefined
    if (select && this.objects) {
      const first=ray.intersectObjects(this.objects.children,true)[0]
      if (first) {
        let node=first.object
        while (node.parent && node.parent!==this.objects) node=node.parent
        id=node.userData.id
      }
    }
    return {x:hit.x,z:hit.z,id}
  },
}
