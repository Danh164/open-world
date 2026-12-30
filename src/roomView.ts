import { Group, OrthographicCamera, Plane, Raycaster, Vector2, Vector3 } from 'three'
import { RoomCamera } from './roomCamera'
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

// Hai máy quay dùng chung phép chọn điểm trên toàn bộ khung WebGL.
const plan=new OrthographicCamera(-6,6,5,-5,.1,70)
plan.position.set(1.85,11.3,12)
plan.lookAt(0,1.16,0)
plan.updateMatrixWorld()
const walk=new RoomCamera()
const ray=new Raycaster()
const floor=new Plane(new Vector3(0,1,0),0)
const pointer=new Vector2()
const hit=new Vector3()

export const roomView={
  walk,
  editing:false,
  tapUntil:0,
  get lens(){return this.editing?plan:walk.lens},
  avatar:null as Point|null,
  reset() {
    this.editing=false
    this.tapUntil=0
    this.avatar=null
    this.destination=null
    useSeat.setState(idle)
    walk.reset()
  },
  objects:null as Group|null,
  destination:null as Point|null,
  fit(area:DOMRect,width:number,height:number,editing:boolean) {
    this.editing=editing
    if (!editing) {
      walk.lens.aspect=width/height
      walk.lens.updateProjectionMatrix()
      return
    }
    const cx=area.x+area.width*.5, cy=area.y+area.height*.5
    const unit=Math.min(area.width/11.25,area.height/8.08)
    if (!unit) return
    plan.left=-cx/unit
    plan.right=(width-cx)/unit
    plan.top=cy/unit
    plan.bottom=(cy-height)/unit
    plan.updateProjectionMatrix()
  },
  pick(clientX:number,clientY:number,select=false) {
    pointer.set(clientX/window.innerWidth*2-1,1-clientY/window.innerHeight*2)
    ray.setFromCamera(pointer,this.lens)
    const ground=ray.ray.intersectPlane(floor,hit)
    let id:number|undefined
    if (select && this.objects) {
      const first=ray.intersectObjects(this.objects.children,true)[0]
      if (first) {
        let node=first.object
        while (node.parent && node.parent!==this.objects) node=node.parent
        id=node.userData.id
      }
    }
    return {x:ground?.x ?? Infinity,z:ground?.z ?? Infinity,id}
  },
}
