import { create } from 'zustand'
import { goal, spawnY, start } from './terrain'
import { placeById, type Place } from './trails'

export type Panel = 'pause' | 'guide' | 'map' | 'settings' | 'arrived' | null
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
export const view = { ...defaults }
export const input = {
  transfer: null as Place | null, keys: new Set<string>(), stickX: 0, stickY: 0, jump: false, reset: false,
}
export function clearInput() {
  input.keys.clear()
  input.stickX = input.stickY = 0
  input.jump = false
}

export const location = {
  ...start, y: spawnY, yaw: 0, meters: Math.round(Math.hypot(goal.x - start.x, goal.z - start.z)),
}

type Game = {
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
  visited: string[]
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
  target: placeById.view, area: 'cam', visited: [],
  navigate(target, travel=false) {
    clearInput()
    input.reset = false
    input.transfer = travel ? target : null
    set({ target, panel:null, reached:false })
  },
  open(panel) {
    clearInput()
    set({ panel })
  },
  setQuality(quality) {
    try { localStorage.setItem(key, quality) } catch { /* Chỉ lưu trong phiên hiện tại. */ }
    set({ quality })
  },
  restart() {
    clearInput()
    input.reset = true
    input.transfer = null
    set({ panel: null, reached: false, target:placeById.view })
  },
}))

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
    if (!e.repeat && (e.code === 'KeyM' || e.code === 'KeyH')) {
      const name = e.code === 'KeyM' ? 'map' : 'guide'
      open(panel === name ? null : name)
    }
    if (panel) return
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
