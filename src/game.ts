import { bikeRestricted, clamp, boatStarts, heat, landing, newHeat, raceExit, raceLength, type Mode, type Waterway } from './activities'
import { buyFood, eatFood, keepsakeBonus, newPantry, pageBonus, raceBonus, reward, type Pantry } from './pantry'
import { resetVillage } from './village'
import { marketAction } from './vendors'
import { cardFor, closed, giftStop, present, type Trip } from './postcards'
import { newLayout, type Layout, type Piece } from './decor'
import { farmAt } from './homestead'
import { newFarm, work, type Farm, type FarmAction } from './farm'
import { beginChore, farmChore, gardenChore, type Chore } from './chores'
import { newOutfit, readOutfit, type Outfit } from './outfit'
import { startDive, swimExit, type Dock, type Dive, type Pool } from './swimming'
import { cookMeal, gather, ingredientNames, limit, newHarvest, siteAt, type Harvest } from './harvest'
import { advanceLine, fishingPose, pullLine, readyLine, type Phase } from './angling'
import { calendar, parseWorld, type Season } from './calendar'
import { forecast, initialWeather, weather, type WeatherMode } from './weather'
import { initialQuality, type Preset, type Quality } from './performance'
import { create } from 'zustand'
import { floorAt, start } from './terrain'
import { chapters, closestSpot, correctAnswer, emptyProgress, goalFor, nextTask, spotById, type Progress } from './story'
import { decode, encode, fresh, slot as baseSlot } from './save'
import { distance, placeById, type Place } from './trails'

export type Panel = 'pause' | 'guide' | 'map' | 'settings' | 'arrived' | 'journal' | 'postcards' | 'encounter' | 'reset' | 'activities' | 'raceIntro' | 'result' | 'bag' | 'kitchen' | 'farm' | 'work' | 'wardrobe' | null
export type { Quality } from './performance'
export const touchDevice = () => matchMedia('(pointer: coarse)').matches
const key = 'that-son:settings:1'
const volumeKey = 'that-son:sound:1'
function readSound() {
  try {
    const config = JSON.parse(localStorage.getItem(volumeKey) || 'null')
    if (Number.isInteger(config?.volume) && config.volume > 0 && config.volume <= 100)
      return { volume: config.volume as number, muted: config.muted === true }
  } catch { /* Dùng âm lượng mặc định nếu không đọc được cài đặt. */ }
  return { volume: 65, muted: false }
}
function readMeter() {
  try { return localStorage.getItem('that-son:fps')==='on' } catch { return false }
}
function readQuality(): Preset {
  try {
    const value = localStorage.getItem(key)
    if (value === 'auto' || value === 'low' || value === 'medium' || value === 'high') return value
  } catch { /* Chơi tiếp nếu trình duyệt chặn lưu trữ. */ }
  return touchDevice() ? 'auto' : 'high'
}

const preset=readQuality()
export const defaults = { yaw: 0, pitch: 0.025, distance: 5.35 }
function restore() {
  try { return decode(localStorage.getItem(slot)) } catch { return fresh() }
}
const shelfId=(window as Window & {gameShelfProfile?:{id:string}}).gameShelfProfile?.id
const suffix=shelfId ? ':'+shelfId : ''
const slot=baseSlot+suffix
const worldSlot='that-son:world:1'+suffix
function restoreWorld() {
  try { return parseWorld(localStorage.getItem(worldSlot)) } catch { return parseWorld(null) }
}
const world=restoreWorld()
Object.assign(calendar,world.time)
Object.assign(weather,initialWeather(forecast(calendar,world.weatherMode)))
const saved=restore()
export const origin=saved.position
export const view = { ...defaults, yaw:origin.yaw, pitch:origin.pitch }
export const input = {
  dive:null as Dive|null,
  transfer: null as Place | null, keys: new Set<string>(), stickX: 0, stickY: 0, jump: false, action:false, reset: false,
}
export function clearInput() {
  input.keys.clear()
  input.stickX = input.stickY = 0
  input.jump = input.action = false
}

const initial = saved.tracked ? goalFor(nextTask(saved,saved.tracked)!) : placeById[saved.destination]
export const location = {
  speed:0, x:origin.x, y:floorAt(origin.x,origin.z), z:origin.z, yaw:view.yaw, meters:Math.round(distance(origin,initial)),
}

type Game = Progress & {
  cards:string[]
  give:()=>boolean
  giftTrip:(role:string,trip:Trip)=>void
  resting:boolean
  swimming:boolean
  pool:Pool|null
  dock:Dock|null
  waterAction:()=>void
  nearSeat:boolean
  toggleRest:()=>void
  room:'walk'|'decorate'|null
  layout:Layout
  draft:Piece|null
  enterHouse:()=>void
  changeRoom:(room:'walk'|'decorate'|null)=>void
  farm:Farm
  manage:(action:FarmAction,message?:string)=>boolean
  chore:Chore|null
  finishChore:()=>void
  outfit:Outfit
  wear:(outfit:Outfit)=>void
  harvest:Harvest
  fishing:Phase|null
  stopFishing:()=>void
  cook:(role:string)=>boolean
  pantry:Pantry
  purchase:()=>boolean
  eat:(role:string)=>boolean
  mode:Mode
  waterway:Waterway
  best:number
  record:boolean
  season:Season
  weatherMode:WeatherMode
  changeWorld:(hour:number,season:Season,weatherMode?:WeatherMode)=>void
  board:(waterway:Waterway)=>void
  toggleRide:()=>void
  startRace:()=>void
  finishRace:()=>void
  leaveRace:()=>void
  tracked:string|null
  nearby:string|null
  encounter:string|null
  notice:string
  saving:boolean
  track:(chapter:string, travel?:boolean)=>void
  interact:()=>void
  solve:(answer:number[])=>boolean
  visit:(ids:string[])=>void
  newGame:()=>void
  panel: Panel
  ready: boolean
  running: boolean
  toggleRun: () => void
  muted: boolean
  volume: number
  setVolume: (value: number) => void
  quality: Quality
  preset: Preset
  level: number
  meter:boolean
  setMeter:(enabled:boolean)=>void
  reached: boolean
  area: string
  target: Place
  navigate: (target: Place, travel?: boolean) => void
  showKeys: boolean
  open: (panel: Panel) => void
  setQuality: (preset: Preset) => void
  restart: () => void
}

export const useGame = create<Game>((set, get) => ({
  ...readSound(),
  pantry:saved.pantry,
  harvest:saved.harvest,
  farm:saved.farm,
  outfit:saved.outfit,
  wear(outfit) {
    if (get().panel==='wardrobe') set({outfit:readOutfit(outfit)})
  },
  chore:null,
  layout:saved.layout,
  draft:null,
  room:null,
  resting:false,
  swimming:false,pool:null,dock:null,
  waterAction() {
    const s=get()
    if (!s.ready || s.panel || s.room || s.chore || s.fishing || s.resting || input.dive || input.transfer || input.reset) return
    if (s.mode==='foot' && s.pool) {
      const approach=swimExit(s.pool,location)
      const look={x:location.x,z:location.z}
      input.transfer={...placeById.view,approach,look}
    } else if (s.mode==='boat' || (s.mode==='foot' && s.dock)) {
      input.dive=startDive(location,s.mode==='boat'?s.waterway:s.dock!)
    } else return
    clearInput()
    set({mode:'foot',pool:null,dock:null,swimming:false,nearby:null,notice:''})
  },
  nearSeat:false,
  toggleRest() {
    const s=get()
    if (!s.ready || s.room || s.panel || s.fishing || s.pool || input.dive || s.mode!=='foot' || input.transfer || input.reset) return
    if (!s.resting) clearInput()
    set({resting:!s.resting,notice:''})
  },
  enterHouse() {
    const s=get()
    if (!s.ready || s.room || s.panel || s.fishing || s.mode!=='foot' || input.transfer || input.reset ||
        farmAt(location)?.key!=='home' || s.nearby!=='farm-home') return
    clearInput()
    set({room:'walk',notice:'',resting:false})
  },
  changeRoom(room) {
    if (!get().room) return
    clearInput()
    set({room,draft:null})
  },
  cards:saved.cards,
  give() {
    const state=get()
    const role=state.encounter
    if (!role || role!==state.nearby || state.panel!=='encounter' || state.mode!=='foot' ||
        input.reset || input.transfer) return false
    const here=marketAction(location,calendar.hour) ?? closestSpot(state,location,state.target.id)?.id
    if (role!==here) return false
    const changes=present(state,role)
    if (!changes) return false
    set(changes)
    return true
  },
  giftTrip(role,trip) {
    const state=get()
    const card=cardFor(role)
    if (!card || state.mode==='race' || !(state.panel==='postcards' ||
        (state.panel==='encounter' && state.encounter===role))) return
    const stop=giftStop(card,trip)
    if (closed(stop,calendar.hour)) return state.open('activities')
    // Đi thăm người quen vẫn giữ nguyên đích và chương đang theo dõi.
    clearInput()
    input.reset=false
    input.transfer=stop
    set({mode:'foot',panel:null,nearby:null,notice:'',reached:false})
  },
  manage(action,message='') {
    const s=get()
    const site=farmAt(location)
    if (!site || s.panel!=='work' || s.chore || s.mode!=='foot' || input.transfer || input.reset) return false
    const changes=work(s,site.key,calendar.hour,action)
    if (!changes) return false
    const chore=changes.farm && farmChore(action,changes.farm,message)
    if (chore) {
      clearInput()
      beginChore()
      set({chore,panel:null,notice:'',farm:action.type==='adopt'?changes.farm:s.farm})
    } else set(changes)
    return true
  },
  finishChore() {
    const {chore}=get()
    if (!chore) return
    clearInput()
    const done={chore:null,notice:chore.message}
    if ('farm' in chore) set({...done,farm:chore.farm,panel:'work'})
    else set({...done,harvest:chore.harvest})
  },
  fishing:null,
  stopFishing() {
    if (!get().fishing) return
    releaseRod()
    set({fishing:null})
  },
  cook(role) {
    const s=get()
    if (s.panel!=='kitchen' || s.mode!=='foot' || siteAt(location)?.key!=='stove' || input.transfer) return false
    const meal=cookMeal(s.harvest,s.pantry,role)
    if (!meal) return false
    set(meal)
    return true
  },
  purchase() {
    const state=get()
    const role=state.encounter
    if (state.panel!=='encounter' || state.mode!=='foot' || !role ||
        marketAction(location,calendar.hour)!==role) return false
    const pantry=buyFood(state.pantry,role)
    if (!pantry) return false
    set({pantry})
    return true
  },
  eat(role) {
    const state=get()
    if (state.panel!=='bag' || state.mode==='race') return false
    const pantry=eatFood(state.pantry,role)
    if (!pantry) return false
    set({pantry})
    return true
  },
  mode:'foot', waterway:'trasu', best:world.best, record:false, season:calendar.season,
  weatherMode:world.weatherMode,
  changeWorld(hour,season,weatherMode=get().weatherMode) {
    Object.assign(calendar,{hour,season})
    set({season,weatherMode,panel:null})
  },
  board(waterway) {
    clearInput()
    input.dive=null
    const {x,z,yaw}=boatStarts[waterway]
    input.reset=false
    input.transfer={ ...placeById[waterway], approach:{x,z}, look:{x:x+Math.sin(yaw), z:z-Math.cos(yaw)} }
    set({resting:false,mode:'boat',waterway,swimming:false,pool:null,dock:null,panel:null,nearby:null,notice:'',reached:false})
  },
  toggleRide() {
    const {mode,waterway}=get()
    if (mode==='race' || input.transfer || input.reset || input.dive || get().pool) return
    clearInput()
    if (mode==='boat') {
      input.transfer={ ...placeById[waterway], approach:landing(waterway,location.z) }
    }
    const notice=mode==='foot' ? bikeRestricted(location) : ''
    set({resting:false,mode:mode==='foot' && !notice?'bike':'foot',panel:null,nearby:null,notice})
  },
  startRace() {
    clearInput()
    input.dive=null
    input.reset=false
    input.transfer=null
    Object.assign(heat,newHeat())
    set({resting:false,mode:'race',swimming:false,pool:null,dock:null,panel:null,record:false,nearby:null,notice:'',reached:false})
  },
  finishRace() {
    const {mode,panel,best,pantry}=get()
    if (mode!=='race' || panel || !heat.finished) return
    const record=!best || heat.time<best
    clearInput()
    set({panel:'result',record,best:record?heat.time:best,
      pantry:heat.rival<raceLength ? reward(pantry,raceBonus) : pantry})
  },
  leaveRace() {
    clearInput()
    input.transfer={...placeById.rice,approach:raceExit}
    set({mode:'foot',panel:null,record:false})
  },
  setVolume(value) {
    const sound = { volume: value > 0 ? Math.min(100, Math.round(value)) : get().volume, muted: value <= 0 }
    set(sound)
    try { localStorage.setItem(volumeKey, JSON.stringify(sound)) } catch { /* Giữ trong phiên. */ }
  },
  running: false,
  toggleRun: () => set(state => ({ running: !state.running })),
  panel: null, ready: false, quality: initialQuality(preset), preset, level:0, meter:readMeter(), reached: false, showKeys: true,
  target:initial, tracked:saved.tracked, area:'cam', visited:saved.visited, found:saved.found,
  pages:saved.pages, met:saved.met, saving:true, nearby:null, encounter:null, notice:'',
  track(chapter,travel=false) {
    const id=nextTask(get(),chapter)
    if (!id) return
    const target=goalFor(id)
    clearInput()
    input.reset=false
    input.transfer=travel ? target : null
    set({ resting:false, mode:travel?'foot':get().mode, target, tracked:chapter, panel:null, reached:false, nearby:null })
  },
  visit(ids) {
    const state=get()
    const visited=[...new Set([...state.visited,...ids])]
    const arrived=state.target.id==='view' && ids.includes('view')
    const changes=advance(state,{ visited })
    if (arrived) {
      clearInput()
      if (!changes.target) changes.reached=true
    }
    set({ ...changes, panel:arrived?'arrived':state.panel })
  },
  interact() {
    const state=get()
    if (state.mode!=='foot' || state.room || state.panel || state.fishing || state.chore || state.pool || input.dive || !state.ready || input.reset || input.transfer) return
    if (state.resting) return state.toggleRest()
    const farm=farmAt(location)
    if (farm && farm.id===state.nearby) return farm.key==='home' ? state.enterHouse() : state.open('work')
    const site=siteAt(location)
    if (site && state.nearby===site.id) {
      const key=site.key
      if (key==='fish') {
        clearInput()
        angler.line=readyLine(state.harvest.stock.fish>=limit)
        angler.clock=angler.orbit=angler.tilt=0
        fishingPose.active=true
        fishingPose.reel=0
        set({fishing:angler.line.phase,notice:''})
        return
      }
      if (key==='stove') return state.open('kitchen')
      const harvest=gather(state.harvest,key)
      if (!harvest) return state.open('kitchen')
      const amount=harvest.stock[key]-state.harvest.stock[key]
      clearInput()
      beginChore()
      set({chore:gardenChore(key,location,harvest,'+'+amount+' '+ingredientNames[key].toLocaleLowerCase('vi')),notice:''})
      return
    }
    const vendor=marketAction(location,calendar.hour)
    if (vendor && vendor===state.nearby) {
      if (vendor==='market-closed') return state.open('activities')
      clearInput()
      const met=state.met.includes(vendor)?state.met:[...state.met,vendor]
      set({met,encounter:vendor,panel:'encounter',notice:''})
      return
    }
    const current=closestSpot(state,location,state.target.id)
    if (!current || current.id!==state.nearby) return
    const id=current.id
    if (current.action==='pick') {
      const found=[...state.found,id]
      set({ ...advance(state,{found}), pantry:reward(state.pantry,keepsakeBonus), nearby:null, notice:current.name })
      return
    }
    clearInput()
    const met=current.person && !state.met.includes(id) ? [...state.met,id] : state.met
    set({ ...advance(state,{met}), encounter:id, panel:'encounter', notice:'' })
  },
  solve(answer) {
    const state=get()
    const id=state.encounter
    if (!id || state.panel!=='encounter' || spotById[id]?.action!=='page' ||
        nextTask(state,id)!==id || !correctAnswer(id,answer)) return false
    const pages=[...state.pages,id]
    const next=chapters.find(chapter=>!pages.includes(chapter.id))
    const target=next ? goalFor(nextTask({...state,pages},next.id)!) : placeById[id]
    set({ pages, target, pantry:reward(state.pantry,pageBonus), tracked:next?.id??null, reached:!next, nearby:null })
    return true
  },
  newGame() {
    clearInput()
    input.reset=true
    input.transfer=null
    Object.assign(calendar,{hour:8,season:'dry'})
    resetVillage()
    Object.assign(weather,initialWeather('clear'))
    set({ mode:'foot', best:0, season:'dry', weatherMode:'auto', ...emptyProgress(), cards:[], resting:false, room:null, draft:null, chore:null, outfit:newOutfit(), layout:newLayout(), pantry:newPantry(), harvest:newHarvest(), farm:newFarm(), target:goalFor('monk'), tracked:'cam', panel:null, reached:false,
      notice:'', encounter:null, nearby:null, running:false })
  },
  navigate(target, travel=false) {
    clearInput()
    input.reset = false
    input.transfer = travel ? target : null
    set({ resting:false, mode:travel?'foot':get().mode, target, tracked:null, panel:null, reached:false, nearby:null, notice:'' })
  },
  open(panel) {
    const s=get()
    if (s.chore || (s.room && !(s.room==='walk' && (panel==='wardrobe' || (!panel && s.panel==='wardrobe'))))) return
    if (get().panel==='result') return get().leaveRace()
    clearInput()
    releaseRod()
    set({ panel, resting:false, fishing:null, notice:'' })
  },
  setMeter(meter) {
    try { localStorage.setItem('that-son:fps',meter?'on':'off') } catch { /* Giữ trong phiên */ }
    set({meter})
  },
  setQuality(preset) {
    if (get().preset===preset) return
    try { localStorage.setItem(key, preset) } catch { /* Chỉ lưu trong phiên hiện tại. */ }
    set({ preset, quality:initialQuality(preset), level:0 })
  },
  restart() {
    clearInput()
    input.reset = true
    input.transfer = null
    set({ resting:false, mode:'foot', panel: null, reached: false, tracked:null, target:placeById.view, nearby:null, notice:'' })
  },
}))

// Đổi hướng chỉ khi bước đang theo dõi đã hoàn thành. Giữ nguyên đích đặt tay trên bản đồ.
function advance(state:Game,updates:Partial<Progress>):Partial<Game> {
  const merged={...state,...updates}
  const next=state.tracked && nextTask(merged,state.tracked)
  if (next && next!==state.target.id) return { ...updates, target:goalFor(next), reached:false }
  return updates
}

export function autoSave() {
  let previous='', lastWorld=''
  function save() {
    const state=useGame.getState()
    if (!state.ready) return
    const dest=input.transfer
    const pos=dest?.approach ?? location
    const pool=input.dive?.pool ?? state.pool
    const point=input.reset ? start : state.mode==='boat' ? landing(state.waterway,pos.z) :
      pool && !dest ? swimExit(pool,pos) :
      state.mode==='race' ? raceExit : pos
    const look=dest?.look ?? dest
    const yaw=input.reset?0:state.mode==='race'?Math.PI/2:state.mode==='boat'?boatStarts[state.waterway].yaw:look?Math.atan2(look.x-point.x,point.z-look.z):view.yaw
    const position={ x:point.x, z:point.z, yaw, pitch:input.reset?defaults.pitch:view.pitch }
    const raw=encode(state,state.tracked,state.target.id,position)
    const environment=JSON.stringify({...calendar,best:state.best,weatherMode:state.weatherMode})
    try {
      if (raw!==previous) {
        localStorage.setItem(slot,raw)
        previous=raw
      }
      if (environment!==lastWorld) {
        localStorage.setItem(worldSlot,environment)
        lastWorld=environment
      }
      if (!state.saving) useGame.setState({saving:true})
    } catch {
      if (state.saving) useGame.setState({saving:false})
    }
  }
  const unsubscribe=useGame.subscribe((a,b)=>{
    if (a.visited!==b.visited || a.found!==b.found || a.met!==b.met || a.pages!==b.pages || a.pantry!==b.pantry || a.cards!==b.cards || a.layout!==b.layout || a.room!==b.room ||
        a.outfit!==b.outfit || a.pool!==b.pool || a.harvest.stock!==b.harvest.stock || (a.farm!==b.farm && (!!a.panel || !!a.chore)) ||
        a.weatherMode!==b.weatherMode || a.season!==b.season || a.mode!==b.mode || a.target!==b.target ||
        a.tracked!==b.tracked || a.panel!==b.panel || a.ready!==b.ready) save()
  })
  const timer=window.setInterval(save,1800)
  window.addEventListener('pagehide',save)
  document.addEventListener('visibilitychange',save)
  return ()=>{
    unsubscribe()
    clearInterval(timer)
    window.removeEventListener('pagehide',save)
    document.removeEventListener('visibilitychange',save)
  }
}

// Chỉ lưu giai đoạn ở Zustand. Không buộc toàn bộ giao diện vẽ lại mỗi khung hình.
export const angler={
  line:readyLine(), held:new Set<string>(), clock:0, orbit:0, tilt:0,
}
function releaseRod() {
  angler.held.clear()
  fishingPose.active=false
}

export function pressRod(source:string) {
  const state=useGame.getState()
  if (!state.fishing || state.panel || angler.held.has(source)) return
  if (state.harvest.stock.fish>=limit) return state.stopFishing()
  angler.held.add(source)
  if (angler.held.size>1) return
  const line=pullLine(angler.line,false)
  if (line===angler.line) return
  angler.line=line
  useGame.setState({fishing:line.phase})
}
export function tickFishing(seconds:number) {
  const state=useGame.getState()
  if (!state.fishing || state.panel || document.hidden) return
  if (state.mode!=='foot' || input.reset || input.transfer || siteAt(location)?.key!=='fish') {
    state.stopFishing()
    return
  }
  const dt=Math.min(seconds,.10)
  angler.clock+=dt
  const line=advanceLine(angler.line,dt,angler.held.size>0)
  angler.line=line
  if (line.phase===state.fishing) return
  if (line.phase==='caught') {
    const harvest=gather(state.harvest,'fish')
    if (harvest) {
      useGame.setState({fishing:'caught',harvest})
      return
    }
    line.phase='full'
  }
  useGame.setState({fishing:line.phase})
}

export function turn(dx: number, dy: number) {
  if (useGame.getState().fishing) {
    angler.orbit=clamp(angler.orbit+dx*.003,-.34,.34)
    angler.tilt=clamp(angler.tilt+dy*.002,-.12,.18)
    return
  }
  view.yaw += dx * 0.005
  view.pitch = Math.min(1.04, Math.max(-0.26, view.pitch + dy * 0.004))
}

export function handleKeys() {
  const shortcuts:Record<string,Panel>={KeyN:'farm',KeyI:'bag',KeyV:'activities',KeyG:'kitchen',KeyM:'map',KeyJ:'journal',KeyP:'postcards',KeyH:'guide'}
  const move = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE',
    'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Space']
  function keydown(e: KeyboardEvent) {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    const { ready, mode, panel, open, restart, showKeys, toggleRide, fishing, stopFishing, room, chore, finishChore } = useGame.getState()
    if (!ready) return
    if (chore) {
      if (!e.repeat && e.code==='Escape') finishChore()
      return
    }
    if (e.isComposing || (e.target instanceof HTMLInputElement && e.target.type==='text' && e.code!=='Escape')) return
    if (panel==='wardrobe') {
      if (!e.repeat && (e.code==='Escape' || e.code==='KeyL')) open(null)
      return
    }
    if (e.code==='KeyL' && !e.repeat && mode!=='race' && (!panel || panel==='bag') && room!=='decorate') {
      open('wardrobe')
      return
    }
    if (room) {
      // RoomHUD nhận các phím riêng của phần trang trí.
      if (room==='walk' && move.includes(e.code)) {
        e.preventDefault()
        input.keys.add(e.code)
      }
      return
    }
    if (fishing) {
      if (e.code==='Escape') {
        e.preventDefault()
        if (!e.repeat) stopFishing()
        return
      }
      if (e.code==='Space' || e.code==='KeyF') {
        e.preventDefault()
        if (!e.repeat) pressRod(e.code)
        return
      }
      if (e.code==='KeyB'||e.code==='KeyR'||move.includes(e.code) && e.code!=='KeyQ' && e.code!=='KeyE') {
        if (e.repeat) return
        stopFishing()
      }
    }
    if (e.code === 'Escape' && !e.repeat) {
      open(panel ? null : 'pause')
      return
    }
    if (mode!=='race' && !e.repeat && Object.hasOwn(shortcuts,e.code)) {
      const name = shortcuts[e.code]
      open(panel === name ? null : name)
      return
    }
    if (panel) return
    if (e.code==='KeyX' && !e.repeat) return useGame.getState().waterAction()
    if (e.code==='KeyC' && !e.repeat) useGame.getState().toggleRest()
    if (e.code==='KeyU' && !e.repeat && mode==='foot' && useGame.getState().nearby==='farm-home') open('work')
    if (e.code==='KeyB' && !e.repeat) toggleRide()
    if (e.code==='KeyF' && !e.repeat) useGame.getState().interact()
    if (mode==='foot' && (e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      useGame.getState().toggleRun()
      return
    }
    if (mode!=='race' && e.code === 'KeyR' && !e.repeat) restart()
    if (e.code === 'KeyK' && !e.repeat) useGame.setState({ showKeys: !showKeys })
    if (move.includes(e.code)) {
      e.preventDefault()
      if (useGame.getState().resting && e.code!=='KeyQ' && e.code!=='KeyE') {
        useGame.setState({resting:false})
      } else if (mode==='foot' && !e.repeat && e.code === 'Space') input.jump = true
      input.keys.add(e.code)
    }
  }
  function keyup(e: KeyboardEvent) { input.keys.delete(e.code); angler.held.delete(e.code) }
  function blur() {
    const game = useGame.getState()
    clearInput()
    if (game.ready && !game.panel) game.open('pause')
  }
  function visibility() { if (document.hidden) blur() }
  window.addEventListener('keydown', keydown)
  window.addEventListener('keyup', keyup)
  window.addEventListener('blur', blur)
  document.addEventListener('visibilitychange', visibility)
  return () => {
    window.removeEventListener('keydown', keydown)
    window.removeEventListener('keyup', keyup)
    window.removeEventListener('blur', blur)
    document.removeEventListener('visibilitychange', visibility)
  }
}
