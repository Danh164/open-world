import { create } from 'zustand'
import { floorAt, start } from './terrain'
import { chapters, closestSpot, correctAnswer, emptyProgress, goalFor, nextTask, spotById, type Progress } from './story'
import { decode, encode, fresh, slot } from './save'
import { distance, placeById, type Place } from './trails'

export type Panel = 'pause' | 'guide' | 'map' | 'settings' | 'arrived' | 'journal' | 'encounter' | 'reset' | null
export type Quality = 'low' | 'medium' | 'high'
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
function readQuality(): Quality {
  try {
    const value = localStorage.getItem(key)
    if (value === 'low' || value === 'medium' || value === 'high') return value
  } catch { /* Chơi tiếp nếu trình duyệt chặn lưu trữ. */ }
  return touchDevice() ? 'medium' : 'high'
}

export const defaults = { yaw: 0, pitch: 0.025, distance: 5.35 }
function restore() {
  try { return decode(localStorage.getItem(slot)) } catch { return fresh() }
}
const saved=restore()
export const origin=saved.position
export const view = { ...defaults, yaw:origin.yaw, pitch:origin.pitch }
export const input = {
  transfer: null as Place | null, keys: new Set<string>(), stickX: 0, stickY: 0, jump: false, reset: false,
}
export function clearInput() {
  input.keys.clear()
  input.stickX = input.stickY = 0
  input.jump = false
}

const initial = saved.tracked ? goalFor(nextTask(saved,saved.tracked)!) : placeById[saved.destination]
export const location = {
  x:origin.x, y:floorAt(origin.x,origin.z), z:origin.z, yaw:view.yaw, meters:Math.round(distance(origin,initial)),
}

type Game = Progress & {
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
  reached: boolean
  area: string
  target: Place
  navigate: (target: Place, travel?: boolean) => void
  showKeys: boolean
  open: (panel: Panel) => void
  setQuality: (quality: Quality) => void
  restart: () => void
}

export const useGame = create<Game>((set, get) => ({
  ...readSound(),
  setVolume(value) {
    const sound = { volume: value > 0 ? Math.min(100, Math.round(value)) : get().volume, muted: value <= 0 }
    set(sound)
    try { localStorage.setItem(volumeKey, JSON.stringify(sound)) } catch { /* Giữ trong phiên. */ }
  },
  running: false,
  toggleRun: () => set(state => ({ running: !state.running })),
  panel: null, ready: false, quality: readQuality(), reached: false, showKeys: true,
  target:initial, tracked:saved.tracked, area:'cam', visited:saved.visited, found:saved.found,
  pages:saved.pages, met:saved.met, saving:true, nearby:null, encounter:null, notice:'',
  track(chapter,travel=false) {
    const id=nextTask(get(),chapter)
    if (!id) return
    const target=goalFor(id)
    clearInput()
    input.reset=false
    input.transfer=travel ? target : null
    set({ target, tracked:chapter, panel:null, reached:false, nearby:null })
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
    if (state.panel || !state.ready || input.reset || input.transfer) return
    const current=closestSpot(state,location,state.target.id)
    if (!current || current.id!==state.nearby) return
    const id=current.id
    if (current.action==='pick') {
      const found=[...state.found,id]
      set({ ...advance(state,{found}), nearby:null, notice:current.name })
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
    set({ pages, target, tracked:next?.id??null, reached:!next, nearby:null })
    return true
  },
  newGame() {
    clearInput()
    input.reset=true
    input.transfer=null
    set({ ...emptyProgress(), target:goalFor('monk'), tracked:'cam', panel:null, reached:false,
      notice:'', encounter:null, nearby:null, running:false })
  },
  navigate(target, travel=false) {
    clearInput()
    input.reset = false
    input.transfer = travel ? target : null
    set({ target, tracked:null, panel:null, reached:false, nearby:null })
  },
  open(panel) {
    clearInput()
    set({ panel, notice:'' })
  },
  setQuality(quality) {
    try { localStorage.setItem(key, quality) } catch { /* Chỉ lưu trong phiên hiện tại. */ }
    set({ quality })
  },
  restart() {
    clearInput()
    input.reset = true
    input.transfer = null
    set({ panel: null, reached: false, tracked:null, target:placeById.view, nearby:null, notice:'' })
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
  let previous=''
  function save() {
    const state=useGame.getState()
    if (!state.ready) return
    const dest=input.transfer
    const point=input.reset ? start : dest?.approach ?? location
    const look=dest?.look ?? dest
    const yaw=input.reset?0:look?Math.atan2(look.x-point.x,point.z-look.z):view.yaw
    const position={ x:point.x, z:point.z, yaw, pitch:input.reset?defaults.pitch:view.pitch }
    const raw=encode(state,state.tracked,state.target.id,position)
    if (raw===previous) return
    try {
      localStorage.setItem(slot,raw)
      previous=raw
      if (!state.saving) useGame.setState({saving:true})
    } catch {
      if (state.saving) useGame.setState({saving:false})
    }
  }
  const unsubscribe=useGame.subscribe((a,b)=>{
    if (a.visited!==b.visited || a.found!==b.found || a.met!==b.met || a.pages!==b.pages ||
        a.target!==b.target || a.tracked!==b.tracked || a.panel!==b.panel || a.ready!==b.ready) save()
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

export function turn(dx: number, dy: number) {
  view.yaw += dx * 0.005
  view.pitch = Math.min(1.04, Math.max(-0.26, view.pitch + dy * 0.004))
}

export function handleKeys() {
  const move = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE',
    'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Space']
  function keydown(e: KeyboardEvent) {
    if (e.metaKey || e.altKey || e.ctrlKey) return
    const { ready, panel, open, restart, showKeys } = useGame.getState()
    if (!ready) return
    if (e.code === 'Escape' && !e.repeat) {
      open(panel ? null : 'pause')
      return
    }
    if (!e.repeat && ['KeyM','KeyH','KeyJ'].includes(e.code)) {
      const name = e.code === 'KeyM' ? 'map' : e.code==='KeyJ' ? 'journal' : 'guide'
      open(panel === name ? null : name)
    }
    if (panel) return
    if (e.code==='KeyF' && !e.repeat) useGame.getState().interact()
    if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      useGame.getState().toggleRun()
      return
    }
    if (e.code === 'KeyR' && !e.repeat) restart()
    if (e.code === 'KeyK' && !e.repeat) useGame.setState({ showKeys: !showKeys })
    if (move.includes(e.code)) {
      e.preventDefault()
      if (!e.repeat && e.code === 'Space') input.jump = true
      input.keys.add(e.code)
    }
  }
  function keyup(e: KeyboardEvent) { input.keys.delete(e.code) }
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
