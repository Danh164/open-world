import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Shadow, type ShadowType } from '@react-three/drei'
import {
  CapsuleCollider, CuboidCollider, CylinderCollider, RigidBody, TrimeshCollider, useBeforePhysicsStep, useRapier,
  type RapierCollider, type RapierRigidBody,
} from '@react-three/rapier'
import { Group, MathUtils, Quaternion, Vector3 } from 'three'
import { actionRange, closestSpot, people, spotById } from './story'
import { bikeRestricted, boatPosition, clamp, steer, type Mode } from './activities'
import { buildings, villageY, avoidTraffic, inMarket } from './village'
import { farmAt, farmBuildings, farmPlaces } from './homestead'
import { choreMotion, choreStep } from './chores'
import { allSites, gardenProps, onPier, pondPalms, shoreStep, siteAt, stove } from './harvest'
import { marketAction } from './vendors'
import { calendar, floodLevel } from './calendar'
import { Ride } from './Rides'
import { groundRest, lookoutBench, outdoorSeat, restWarning, type RestPose } from './rest'
import { Traveler } from './Traveler'
import { FishingRig } from './FishingRig'
import { SwimWake } from './SwimWake'
import { deepEnough, divePoint, dockAt, slideInMarsh, waterAt } from './swimming'
import { fishingSound, footfall, motorSound } from './audio'
import { bounds, bridgeX, floorAt, heightAt, khmer, onDeck, post, start, statue, tower } from './terrain'
import { areaAt, deck, distance as separation, places } from './trails'
import { paddyObstacles } from './Paddies'
import { quarryObstacles } from './Quarry'
import { summitObstacles } from './Summits'
import { angler, defaults, input, location, origin, useGame, view } from './game'
import { trunks } from './Flora'
import { ForestObstacles, railing } from './Scenery'

const radius = 0.315, half = 0.49, offset = radius + half
const spawnY = floorAt(origin.x,origin.z)
const spawn: [number, number, number] = [origin.x, spawnY + offset + .08, origin.z]
const obstacles = [...trunks, { ...post, r: 0.21 }].map(p => ({
  ...p, y: heightAt(p.x, p.z), h: p.r > 0.48 ? p.r : 4.5,
}))

const bridge = (() => {
  const vertices: number[] = [], indices: number[] = []
  for (const { x,z } of deck) {
    const i=vertices.length/3
    vertices.push(x-1.5,1.4,z, x+1.5,1.4,z)
    if (i) indices.push(i-2,i,i-1, i-1,i,i+1)
  }
  return [new Float32Array(vertices),new Uint32Array(indices)] as [Float32Array,Uint32Array]
})()

export function Obstacles() {
  return <RigidBody type="fixed" colliders={false}>
    <ForestObstacles />
    <CuboidCollider position={[stove.x,villageY+1.58,stove.z]} args={[stove.width/2,1.58,stove.depth/2]}/>
    {[...gardenProps,...pondPalms].map(({x,z,r,h})=><CylinderCollider key={'garden'+x+'-'+z}
      args={[h/2,r]} position={[x,villageY+h/2,z]}/>)}
    {[...buildings,...farmBuildings].map(({x,z,width,depth,height},i)=><CuboidCollider key={'village'+i}
      position={[x,villageY+height/2,z]} args={[width/2,height/2,depth/2]}/>) }
    {people.map(({role,position:{x,z}})=><CylinderCollider key={role} args={[.82,.26]} position={[x,floorAt(x,z)+.82,z]}/>)}
    {[...quarryObstacles, ...summitObstacles].map(({x,z,h,r},i) => <CylinderCollider key={'bo'+i} args={[(h+4)/2,r]} position={[x,heightAt(x,z)+(h-4)/2,z]} />)}
    <TrimeshCollider args={bridge} />
    <CylinderCollider args={[4.39,4.56]} position={[statue.x, statue.y+4.36, statue.z]} />
    <CuboidCollider args={[6.64,3,3.97]} position={[khmer.x,khmer.y+2.9,khmer.z]} />
    <CuboidCollider args={[1.82,.4,.71]} position={[khmer.x,khmer.y+.37,khmer.z+4.67]} />
    {[-5.15,10.43].map(dx => <CuboidCollider key={dx} args={[1.41,3.7,1.41]} position={[tower.x+dx,tower.y+3.7,tower.z]} />)}
    {paddyObstacles.map(({x,z,h,r},i) => <CylinderCollider key={'dong'+i} args={[(h+1)/2,r]} position={[x,2.2+(h-1)/2,z]} />)}
    {obstacles.map(({ x, y, z, h, r }, i) =>
      <CylinderCollider key={i} args={[(h + 1) / 2, r]} position={[x, y + (h - 1) / 2, z]} />)}
    {railing.slice(1).map((v,i) => {
      const a = railing[i]
      const angle = Math.atan2(a.x - v.x, a.z - v.z)
      return <CuboidCollider key={'rai' + i} position={[(v.x+a.x)/2, (v.y+a.y)/2+.38, (v.z+a.z)/2]}
        rotation={[0, angle, 0]} args={[.085, .51, v.distanceTo(a)/2+.05]} />
    })}
    <CuboidCollider position={[lookoutBench.x,lookoutBench.y+.18,lookoutBench.z]} args={[1.21, .4, .33]} />
    <CuboidCollider args={[2.5, 6, 2.5]} position={[tower.x, tower.y + 5, tower.z]} />
    <CuboidCollider args={[3.5, 2.5, 2.8]} position={[tower.x + 5.9, tower.y + 1.9, tower.z]} />
  </RigidBody>
}

function cameraRange(pivot: Vector3, ray: Vector3, max: number) {
  let range = max
  for (let i = 0.5; i <= max + 0.3; i += 0.3) {
    const x = pivot.x + ray.x * i, z = pivot.z + ray.z * i
    if (pivot.y + ray.y * i < heightAt(x, z) + 0.33) {
      range = Math.min(range, i - 0.4)
      break
    }
  }
  for (const obj of obstacles) {
    const vx = obj.x - pivot.x, vz = obj.z - pivot.z
    if (Math.abs(vx) > range + 2 || Math.abs(vz) > range + 2) continue
    const t = (vx * ray.x + vz * ray.z) / (ray.x ** 2 + ray.z ** 2)
    if (t < 0 || t > range + obj.r || pivot.y + ray.y * t > obj.y + obj.h + 0.3) continue
    if (Math.hypot(vx - t * ray.x, vz - t * ray.z) < obj.r + 0.33) {
      range = Math.min(range, t - obj.r - 0.32)
    }
  }
  return Math.max(1.1, range)
}

export function Player() {
  const mode=useGame(s=>s.mode)
  const fishing=useGame(s=>!!s.fishing)
  const runningTicks=useRef(0)
  const lastCamera=useMemo(()=>({pivot:new Vector3(Infinity,0,0),yaw:0,pitch:0,distance:0,range:0}),[])
  const { world, rapier } = useRapier()
  const body = useRef<RapierRigidBody>(null)
  const shape = useRef<RapierCollider>(null)
  const model = useRef<Group>(null)
  const shadow = useRef<ShadowType>(null!)
  const traveler=useRef<Group>(null!)
  const rest=useMemo(()=>({
    pose:null as RestPose|null, amount:0,
    normal:new Vector3(), up:new Vector3(0,1,0), tilt:new Quaternion(),
    probe:new rapier.Ray(new Vector3(),new Vector3()),
  }),[rapier])
  const { drive, riding, motion, pivot, ray, velocity, controller, follow, sight, down } = useMemo(() => {
    const controller = world.createCharacterController(0.017)
    controller.enableSnapToGround(0.32)
    controller.setMaxSlopeClimbAngle(Math.PI * 0.29)
    controller.setMinSlopeSlideAngle(Math.PI * 0.30)
    return {
      controller, down:new rapier.Ray(new Vector3(),new Vector3(0,-1,0)), sight: new rapier.Ray(new Vector3(), new Vector3()), pivot: new Vector3(), ray: new Vector3(), velocity: new Vector3(),
      drive: { speed:0, heading:origin.yaw, mode:'foot' as Mode },
      riding: { speed:0, steer:0, throttle:0, pitch:0, paused:false },
      motion: { speed: 0, rest:0, sit:0, seatHeight:0, grounded: false, vertical: 0, paused: false, jumped: false,
        level:0, depth:0, swim:0, stroke:0, impact:0 },
      follow: { fishing:0, range: 5.6, y: spawnY, facing: -origin.yaw, coyote: 0, buffer: 0, ready: false },
    }
  }, [world, rapier])
  useEffect(() => () => { world.removeCharacterController(controller) }, [controller, world])

  useBeforePhysicsStep(() => {
    const player = body.current, collider = shape.current
    const state=useGame.getState()
    const {mode,waterway}=state
    if (!player || !collider || state.room || state.panel || mode==='race') return
    const boosted=state.pantry.boost>0
    if (!boosted) runningTicks.current=0
    const water=calendar.season==='flood' ? floodLevel : 0
    if (input.transfer || input.reset || mode!=='foot' || state.fishing || state.chore) {
      rest.pose=null
      motion.rest=motion.sit=rest.amount=0
    }
    if (mode!==drive.mode) {
      Object.assign(drive,{mode,speed:0,heading:view.yaw})
      Object.assign(riding,{speed:0,steer:0,throttle:0,pitch:0})
      velocity.set(0,0,0)
      follow.facing=-view.yaw
      motion.speed=follow.buffer=0
      motion.jumped=false
      if (mode==='bike') view.pitch=Math.max(view.pitch,.105)
    }
    if (input.reset || input.transfer) {
      input.dive=null
      motion.swim=motion.depth=motion.impact=0
      if (state.pool || state.swimming || state.dock) useGame.setState({pool:null,swimming:false,dock:null})
      const place = input.transfer
      const dest = place?.approach ?? start
      const look = place?.look ?? place
      const yaw = look ? Math.atan2(look.x-dest.x, dest.z-look.z) : 0
      const site=place?.kind==='farm' ? farmPlaces.find(s=>s.id===place.id)
        : place?.kind==='garden' ? allSites.find(s=>s.id===place.id) : null
      const pitch = site ? site.pitch : mode==='boat' ? .21 : place?.id === 'tapa' ? 0.155 : place?.kind === 'temple' ? -0.108 : defaults.pitch
      const y = mode==='boat' ? water : floorAt(dest.x,dest.z)
      input.reset = false
      input.transfer = null
      drive.heading=yaw
      drive.speed=0
      Object.assign(view, defaults, { yaw, pitch, distance:mode==='boat'?6.65:defaults.distance })
      Object.assign(follow, { y, range: defaults.distance, facing: -yaw, coyote: 0, buffer: 0 })
      velocity.set(0, 0, 0)
      const arrival = { ...dest, y:y + offset + (mode==='boat'?0:place ? 0.34 : 0.04) }
      player.setTranslation(arrival, true)
      player.setNextKinematicTranslation(arrival)
      motion.speed = 0
      motion.grounded = false
      motion.jumped = false
      return
    }
    const dt = 1 / 60
    if (input.dive) {
      const dive=input.dive
      dive.time+=dt
      const landing=divePoint(dive,water)
      const facing=Math.atan2(dive.start.x-dive.end.x,dive.start.z-dive.end.z)
      follow.facing+=Math.atan2(Math.sin(facing-follow.facing),Math.cos(facing-follow.facing))*.2
      motion.grounded=false
      motion.vertical=(landing.y+offset-player.translation().y)/dt
      motion.speed=follow.coyote=follow.buffer=0
      velocity.set(0,0,0)
      input.jump=false
      player.setNextKinematicTranslation({...landing,y:landing.y+offset})
      if (dive.time>=.78) {
        input.dive=null
        motion.impact=1
        fishingSound('land')
      }
      return
    }
    if (state.chore) {
      const job=state.chore
      const p=player.translation()
      const next=choreStep(job,p,dt)
      const diff=next.facing-follow.facing
      follow.facing+=Math.atan2(Math.sin(diff),Math.cos(diff))*.29
      velocity.set(0,0,0)
      motion.speed=next.speed
      motion.vertical=follow.buffer=0
      motion.grounded=true
      motion.jumped=false
      const y=MathUtils.damp(p.y,floorAt(next.x,next.z)+offset+.017,24,dt)
      player.setNextKinematicTranslation({x:next.x,y,z:next.z})
      // Lộ mầm, đổi màu đất, dọn trứng đúng lúc bàn tay thực hiện động tác.
      if ('farm' in job && choreMotion.progress>=.6 && state.farm!==job.farm)
        useGame.setState({farm:job.farm})
      if (choreMotion.progress>=1) state.finishChore()
      return
    }
    const held = (a: string, b = '') => Number(input.keys.has(a) || input.keys.has(b))
    const swivel=(held('KeyE') - held('KeyQ')) * 2.35 * dt
    if (state.fishing) {
      angler.orbit=clamp(angler.orbit+swivel*.47,-.34,.34)
      velocity.x=velocity.z=0
      const delta=Math.PI/2-follow.facing
      follow.facing+=Math.atan2(Math.sin(delta),Math.cos(delta))*.25
    } else view.yaw+=swivel
    const right = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + input.stickX
    const forward = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') - input.stickY
    const p = player.translation()
    const basin=mode==='foot'?waterAt(p,water):null
    const wet=basin && p.y-offset<=basin.level+.08 && velocity.y<=0 ? basin : null
    const swimming=!!wet && deepEnough(wet.depth,state.swimming)
    const dock=mode==='foot' && !wet?dockAt(p):null
    if (state.swimming!==swimming || state.pool!==(wet?.pool??null) || state.dock!==dock) {
      useGame.setState({swimming,pool:wet?.pool??null,dock,notice:''})
    }
    motion.impact=Math.max(0,motion.impact-dt/.65)
    if (wet && !motion.depth && !motion.impact) {
      motion.impact=velocity.y < -3?1:.36
      fishingSound(motion.impact===1?'land':'plop')
    }
    motion.level=wet?.level ?? water
    motion.depth=wet?.depth ?? 0
    motion.swim=clamp(motion.swim+(swimming?dt:-dt)*3.6,0,1)
    if (motion.swim) {
      const last=motion.stroke
      motion.stroke+=dt*(2.8+Math.min(3.8,motion.speed)*1.13)
      if (swimming && motion.speed>.5 && Math.floor(last/6.283-.22)!==Math.floor(motion.stroke/6.283-.22)) fishingSound('stroke')
    }
    if (state.resting || rest.pose) {
      let requested=state.resting && !right && !forward && !input.jump
      if (requested && !rest.pose) {
        if (!motion.grounded) {
          if (motion.jumped) useGame.setState({resting:false})
        } else {
          const choice=outdoorSeat(p)
          const footY=p.y-offset
          const free=(x:number,y:number,z:number)=>{
            rest.probe.origin={x:p.x,y:footY+.21,z:p.z}
            rest.probe.dir={x,y,z}
            return !world.castRay(rest.probe,1,true,rapier.QueryFilterFlags.ONLY_FIXED)
          }
          rest.pose=choice ?? groundRest(p,follow.facing,water,free)
          if (!rest.pose) useGame.setState({resting:false,notice:restWarning})
        }
      }
      if (rest.pose?.kind==='ground' && rest.pose.y<water+.18) requested=false
      if (!requested && state.resting) useGame.setState({resting:false})
      if (rest.pose) {
        // Giữ thân vật lý và điểm lưu ở vị trí đứng an toàn. Chỉ dịch mô hình
        // lên ghế, để khi đứng dậy nhân vật luôn ở phía ngoài vật cản.
        const ground=rest.pose.kind==='ground'
        const duration=ground ? .66 : .56
        rest.amount=clamp(rest.amount+(requested?dt:-dt)/duration,0,1)
        motion.rest=ground?rest.amount:0
        motion.sit=ground?0:rest.amount
        motion.seatHeight=rest.pose.seatHeight
        motion.speed=motion.vertical=follow.buffer=0
        velocity.set(0,0,0)
        input.jump=false
        player.setNextKinematicTranslation(p)
        if (rest.amount===0) rest.pose=null
        return
      }
    }
    if (mode==='foot') {
      const pace=swimming ? (state.running?3.75:2.35) : wet ? (state.running?3.9:2.75) :
        state.running ? (boosted ? 8.4 : 7) : 3.55
      const speed = pace / Math.max(1, Math.hypot(right, forward))
      const sin = Math.sin(view.yaw), cos = Math.cos(view.yaw)
      const ax = (right * cos + forward * sin) * speed, az = (right * sin - forward * cos) * speed
      velocity.x = MathUtils.damp(velocity.x, ax, swimming?6:19, dt)
      velocity.z = MathUtils.damp(velocity.z, az, swimming?6:19, dt)
      if (ax || az) {
        const target = Math.atan2(-ax, -az) - follow.facing
        follow.facing += Math.atan2(Math.sin(target), Math.cos(target)) * 0.23
      }
    } else {
      const brake=input.action || input.keys.has('Space')
      const before=drive.heading
      steer(drive,mode,forward,right,brake,dt)
      riding.steer=clamp(right,-1,1)
      riding.throttle=brake ? 0 : clamp(forward,-1,1)
      follow.facing=-drive.heading
      view.yaw+=drive.heading-before
      if (Math.abs(drive.speed)>.4 && !held('KeyE','KeyQ')) {
        const diff=drive.heading-view.yaw
        view.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*.055
      }
      if (mode==='boat') {
        const next=boatPosition(waterway,p,drive.heading,drive.speed*dt)
        player.setNextKinematicTranslation({...next,y:water+offset})
        motion.grounded=true
        motion.speed=separation(next,p)/dt
        return
      }
      const dx=Math.sin(drive.heading), dz=-Math.cos(drive.heading)
      velocity.x=dx*drive.speed
      velocity.z=dz*drive.speed
      const rise=heightAt(p.x+dx*.6,p.z+dz*.6)-heightAt(p.x-dx*.6,p.z-dz*.6)
      riding.pitch=MathUtils.damp(riding.pitch,clamp(Math.atan2(rise,1.2),-.76,.76),12,dt)
    }
    follow.coyote = wet ? 0 : motion.grounded ? 0.1 : follow.coyote - dt
    follow.buffer = wet ? 0 : input.jump ? 0.14 : follow.buffer - dt
    input.jump = false
    if (follow.coyote > 0 && follow.buffer > 0) {
      velocity.y = 7.25
      motion.jumped = true
      footfall('jump')
      follow.buffer = follow.coyote = 0
    } else velocity.y = wet || motion.grounded ? -1.6 : Math.max(-28, velocity.y - 20 * dt)
    const delta = { x: velocity.x * dt, y: velocity.y * dt, z: velocity.z * dt }
    // Bù thành phần trượt ngang khi áp chuyển động lên mặt dốc đi bộ được.
    if (motion.grounded && !wet && velocity.y < 0 && Math.hypot(velocity.x, velocity.z) < 0.015) {
      player.setNextKinematicTranslation(p)
      motion.speed = 0
      return
    }
    // Đưa véc-tơ bước chân vào mặt phẳng đỡ trước khi Rapier kiểm tra vật cản.
    // Giữ tốc độ dọc sườn núi và ép nhẹ xuống mặt đất để tránh trượt ngang.
    if (!swimming && velocity.y < 0 && velocity.y > -5) {
      down.origin=p
      const hit=world.castRayAndGetNormal(down,1.04,true,rapier.QueryFilterFlags.ONLY_FIXED)
      if (hit && hit.normal.y >= Math.cos(controller.maxSlopeClimbAngle())) {
        const n=hit.normal
        const gap = hit.timeOfImpact - half - (radius+0.017)/n.y
        if (gap < 0.055) {
          const dy = -(n.x * delta.x + n.z * delta.z) / n.y
          const k=Math.hypot(delta.x,delta.z)/Math.max(0.00001,Math.hypot(delta.x,delta.z,dy))
          delta.x *= k
          delta.z *= k
          delta.y = dy*k - 0.003 - Math.max(0,gap)
        }
      }
    }
    // Bám mép cầu khi đi giữa rừng ngập nước. Cả hai đầu cầu nối vào nền đất.
    const nextZ = p.z + delta.z
    if (onDeck(p.x,p.z) && nextZ > -72 && nextZ < 64) {
      const mid = bridgeX(nextZ)
      delta.x = MathUtils.clamp(p.x + delta.x,mid-1.16,mid+1.16) - p.x
    } else if (mode==='bike' && floorAt(p.x + delta.x, nextZ) < water+.24) {
      // Nếu nước dâng khi nhân vật đang ở sát mép, vẫn cho phép đi ngược lên bờ.
      const limit=Math.min(water+.24,floorAt(p.x,p.z))
      if (floorAt(p.x + delta.x, p.z) < limit) delta.x = 0
      if (floorAt(p.x + delta.x, nextZ) < limit) delta.z = 0
    }
    avoidTraffic(p,delta)
    if (mode==='bike' || onPier(p)) shoreStep(p,delta)
    if (wet?.pool==='trasu') slideInMarsh(p,delta)
    controller.computeColliderMovement(collider, delta)
    const step = controller.computedMovement()
    const x = MathUtils.clamp(p.x + step.x, bounds.west + 2, bounds.east - 2)
    const z = MathUtils.clamp(p.z + step.z, bounds.north + 2, bounds.south - 2)
    if (mode==='bike') {
      const notice=bikeRestricted({x,z})
      if (notice) {
        state.toggleRide()
        useGame.setState({notice})
        return
      }
    }
    // Giữ khối va chạm nổi trên đáy. Độ ngập của mô hình phụ thuộc tư thế bơi.
    const y=wet?Math.max(p.y+step.y,wet.level+offset-.45):p.y+step.y
    player.setNextKinematicTranslation({ x, y, z })
    motion.grounded = !!wet || (controller.computedGrounded() && velocity.y <= 0)
    if (motion.grounded && motion.jumped) {
      motion.jumped = false
      if (!wet) footfall('land')
    }
    motion.speed = Math.hypot(step.x, step.z) / dt
    // Chỉ trừ giây khi thực sự chạy. Rapier dùng bước thời gian cố định 1/60 giây.
    if (mode==='foot' && !wet && boosted && state.running && (right || forward) && motion.speed>.5) {
      if (++runningTicks.current>=60) {
        runningTicks.current=0
        useGame.setState({pantry:{...state.pantry,boost:Math.max(0,state.pantry.boost-1)}})
      }
    }
    motion.vertical = velocity.y
    if (p.y < -2 || !Number.isFinite(p.y)) input.reset = true
  })

  useFrame(({ camera, size }, frameTime) => {
    riding.paused = motion.paused = !!(useGame.getState().panel || useGame.getState().room)
    if (!model.current || motion.paused || mode==='race') return
    location.speed=riding.speed=motion.speed
    if (mode === 'bike') motorSound(riding.speed, riding.throttle)
    const dt = Math.min(frameTime, 0.08)
    model.current.rotation.y = follow.facing
    const stepUp=onPier(location) && !input.dive ? .103 : 0
    const sink=MathUtils.lerp(Math.min(.72,motion.depth),1.18,motion.swim)
    const targetY=motion.depth ? motion.level-sink-body.current!.translation().y : stepUp-offset
    model.current.position.y=MathUtils.damp(model.current.position.y,targetY,28,dt)
    model.current.getWorldPosition(pivot)
    const { x, y, z } = pivot
    const pose=rest.pose
    const blend=MathUtils.smoothstep(rest.amount,0,1)
    if (traveler.current) {
      const figure=traveler.current
      figure.position.set(0,0,0)
      figure.quaternion.identity()
      if (pose) {
        const {facing}=follow
        const yaw=pose.yaw-facing
        const turn=Math.atan2(Math.sin(yaw),Math.cos(yaw))*MathUtils.smoothstep(rest.amount,0,.75)
        const dx=pose.x-x,dz=pose.z-z
        const sin=Math.sin(facing),cos=Math.cos(facing)
        const groundY=pose.kind==='ground'?MathUtils.clamp(pose.y-y,-.07,.07):pose.y-y
        figure.position.set(dx*cos-dz*sin,groundY,dx*sin+dz*cos).multiplyScalar(blend)
        rest.normal.set(-pose.slopeX*cos+pose.slopeZ*sin,1,-pose.slopeX*sin-pose.slopeZ*cos).normalize()
        rest.tilt.setFromUnitVectors(rest.up,rest.normal)
        figure.quaternion.slerp(rest.tilt,blend)
        figure.rotateY(turn)
      }
    }
    const jumpHeight = motion.grounded ? 0 : Math.max(0, y - floorAt(x,z))
    shadow.current.position.y = 0.033 - jumpHeight
    shadow.current.material.opacity = motion.depth?0:0.53 * (1-(pose && pose.kind!=='ground'?blend:0)) / (1 + jumpHeight * 2)
    follow.y = MathUtils.damp(follow.y, y, motion.grounded ? 23 : 10, dt)
    const {distance}=view
    const pitch=motion.depth?Math.max(view.pitch,.14*motion.swim):view.pitch
    let yaw=view.yaw
    const underRoof=pose?.kind==='porch' || pose?.kind==='market'
    if (underRoof) {
      // Giữ máy quay ở phía lối đi, tránh nhìn xuyên vách nhà hoặc sạp.
      const front=pose.yaw===0?Math.PI:0
      const angle=Math.atan2(Math.sin(yaw-front),Math.cos(yaw-front))
      const limit=size.width<size.height ? .72 : 1.05
      yaw+=(clamp(angle,-limit,limit)-angle)*blend
    }
    const altitude = (mode==='boat'?1.02:1.4) + distance * 0.144
    pivot.y = follow.y + altitude - Math.max(0, 4.6 - follow.range) * 0.23
    if (motion.depth) pivot.y=Math.max(pivot.y,motion.level+.52)
    ray.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    if (pose) {
      const focus=pose.kind==='ground' ? .87 : pose.y-y+1.14
      pivot.y=MathUtils.lerp(pivot.y,follow.y+focus,blend)
      pivot.x=MathUtils.lerp(x,pose.x,blend)
      // Ghế dưới mái nằm trong khối va chạm, dùng điểm đứng làm gốc dò camera.
      if (!underRoof) pivot.z=MathUtils.lerp(z,pose.z,blend)
    }
    // Vật cản là tĩnh. Không dò lại cả tia khi người chơi đứng yên.
    if (lastCamera.pivot.distanceToSquared(pivot)>.000001 || lastCamera.yaw!==yaw ||
        lastCamera.pitch!==pitch || lastCamera.distance!==distance) {
      sight.origin=pivot
      sight.dir=ray
      const hit=world.castRay(sight,distance,true,rapier.QueryFilterFlags.ONLY_FIXED)
      const range=cameraRange(pivot,ray,hit?Math.max(1.1,hit.timeOfImpact-.26):distance)
      lastCamera.pivot.copy(pivot)
      Object.assign(lastCamera,{yaw,pitch,distance,range})
    }
    follow.range=Math.min(lastCamera.range,MathUtils.damp(follow.range,lastCamera.range,10,dt))
    // Trượt lại gần vai khi buông câu. Giữ nguyên góc nhìn khám phá để trả lại khi cất cần.
    follow.fishing=MathUtils.damp(follow.fishing,fishing?1:0,8,dt)
    let heading=yaw, elevation=pitch, range=follow.range
    if (pose) range*=1-.18*blend
    if (follow.fishing>.001) {
      const blend=follow.fishing
      const aspect=size.width/size.height
      const offset=clamp(aspect*.38,.16,.83)
      const aim=-Math.PI/2-offset+angler.orbit*Math.min(1,aspect)
      heading+=Math.atan2(Math.sin(aim-yaw), Math.cos(aim-yaw))*blend
      elevation=MathUtils.lerp(pitch,.255+angler.tilt,blend)
      range=MathUtils.lerp(range,5.28,blend)
      pivot.x-=2.06*blend
      pivot.y=MathUtils.lerp(pivot.y,follow.y+1.06,blend)
      ray.set(-Math.sin(heading)*Math.cos(elevation),Math.sin(elevation),Math.cos(heading)*Math.cos(elevation))
    }
    const job=useGame.getState().chore
    if (job) {
      const type=job.action.type
      const ball=type==='play'
      const pup=ball || type==='pet' || type==='adopt' || type==='treat'
      const portrait=size.width<size.height
      const blend=MathUtils.smoothstep(choreMotion.elapsed,0,.46)*(1-MathUtils.smoothstep(choreMotion.progress,.86,1))
      const aim=(ball?1.7:pup?1.18:-1.12)-job.facing
      heading+=Math.atan2(Math.sin(aim-heading),Math.cos(aim-heading))*blend
      elevation=MathUtils.lerp(elevation,ball?.44:pup?.26:.32,blend)
      const focus=type==='feed'?.89:pup?.49:.61
      const wide=ball?5.6:type==='feed'?3.92:3.32
      const narrow=ball?8.7:type==='feed'?5.6:pup?4.25:4.7
      range=MathUtils.lerp(range,portrait?narrow:wide,blend)
      pivot.x+=blend*(ball?1.06:-focus*Math.sin(job.facing))
      pivot.z+=blend*(ball?.84:-focus*Math.cos(job.facing))
      pivot.y=MathUtils.lerp(pivot.y,follow.y+(pup?.8:1.01),blend)
      ray.set(-Math.sin(heading)*Math.cos(elevation),Math.sin(elevation),Math.cos(heading)*Math.cos(elevation))
    }
    camera.position.copy(pivot).addScaledVector(ray, range)
    camera.rotation.set(-elevation, -heading, 0, 'YXZ')
    camera.updateMatrixWorld()
    const state = useGame.getState()
    const meters = separation({x,z}, state.target)
    const nearSeat=mode==='foot' && outdoorSeat({x,z})!==null
    if (state.nearSeat!==nearSeat) useGame.setState({nearSeat})
    Object.assign(location, { x, y, z, yaw:heading, meters: Math.round(meters) })
    if (!follow.ready) {
      follow.ready = true
      useGame.setState({ ready: true })
    }
    if (input.transfer || input.reset) return
    const area = areaAt(location).id
    if (area !== state.area) useGame.setState({ area })
    if (state.mode==='boat') return
    if (state.visited.length < places.length) {
      const nearby = places.filter(p=>!state.visited.includes(p.id) && (p.kind==='market' ? inMarket(location) : separation(p,location)<3))
      if (nearby.length) state.visit(nearby.map(p=>p.id))
    }
    const current=useGame.getState()
    if (current.target!==state.target || current.panel) return
    const site=siteAt(location) ?? farmAt(location)
    const nearest=current.mode==='foot' && !current.pool && !input.dive ? site?.id ?? marketAction(location,calendar.hour)
      ?? closestSpot(current,location,current.target.id)?.id ?? null : null
    if (current.nearby!==nearest) useGame.setState({nearby:nearest})
    const reached=current.target.kind==='garden' || current.target.kind==='farm' ? current.target.id===site?.id
      : current.target.kind==='market' ? inMarket(location) : meters < (current.tracked && spotById[current.target.id] ? actionRange : 3)
    if (reached!==current.reached) useGame.setState({reached})
  })
  return <RigidBody ref={body} position={spawn} type="kinematicPosition" colliders={false}>
    <CapsuleCollider ref={shape} args={[half, radius]} />
    <group ref={model} position-y={-offset} visible={mode!=='race'}>
      {mode==='foot' ? <group ref={traveler} name="traveler-outdoors">
        <Traveler motion={motion} onStep={() => motion.depth?fishingSound('stroke'):footfall('step', motion.speed)}/>
      </group> :
        mode!=='race' && <Ride mode={mode} motion={riding}/>}
      {fishing && <FishingRig/>}
      {mode==='foot' && <SwimWake water={motion}/>}
      <Shadow ref={shadow} visible={mode!=='boat'} position-y={0.033} scale={[1.1, 0.8, 1]} color="#39200d" opacity={0.53} />
    </group>
  </RigidBody>
}
