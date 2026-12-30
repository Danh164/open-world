import { location, useGame } from './game'
import { onDeck } from './terrain'

// Một lớp mưa xa đã lọc bớt tiếng rít, xen tiếng giọt nước rơi trên lá.
// Tạo một lần vào cơn mưa đầu tiên, dùng lại cả ở các mùa sau.
function shower(ctx: AudioContext) {
  const rate = 22050
  const buffer = ctx.createBuffer(1, rate*9, rate)
  const samples = buffer.getChannelData(0)
  let cloud = 0, leaf = 0, patter = 0
  for (let i = 0; i < samples.length; i++) {
    const noise = Math.random()*2-1
    cloud += (noise-cloud)*.046
    leaf += (noise-leaf)*.48
    if (Math.random() < .007) patter += Math.random() ** 3
    patter *= .992
    samples[i] = cloud*.26 + leaf*(.059+.108*patter)
  }
  return buffer
}

// Tạo sẵn vài biến thể tiếng đế giày. Có một tiếng chạm ngắn, sau đó là
// tiếng sỏi vụn hoặc cộng hưởng của tấm ván. Chỉ cấp phát bộ đệm khi mở âm thanh.
function sole(ctx: AudioContext, wood: boolean) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .24), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  const pitch = .93 + Math.random() * .14
  let low = 0, mid = 0, grain = 0
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate
    const n = Math.random() * 2 - 1
    low += (n - low) * .045
    mid += (n - mid) * .34
    if (Math.random() < .003) grain = Math.random()
    grain *= .993
    const phase = Math.PI * 2 * t * pitch
    const impact = Math.sin(phase * (94 + 64 * Math.exp(-45*t))) * .25 + low * 1.6
    const surface = wood
      ? .24 * Math.sin(phase * 261) + .12 * Math.sin(phase * 496) + mid * .5
      : (mid - low) * (.21 + grain * .7)
    samples[i] = Math.min(1, t * 500) * (
      impact * Math.exp(-30*t) + surface * Math.exp((wood ? -29 : -18)*t)
    )
  }
  return buffer
}

type FishingCue = 'cast' | 'plop' | 'nibble' | 'bite' | 'hook' | 'reel' | 'land' | 'snap' | 'stroke'

// Tiếng nước gồm một bọt khí lớn lúc chạm mặt ao và những giọt nhỏ rơi muộn hơn.
// Dùng bộ đệm đơn kênh ngắn, chỉ tạo khi hiệu ứng được nghe lần đầu.
function fishingBuffer(ctx: AudioContext, kind: FishingCue) {
  const rate = 24000
  const seconds = {cast:.32, plop:.33, nibble:.16, bite:.46, hook:.23, reel:.125, land:.62, snap:.19, stroke:.52}
  const buffer = ctx.createBuffer(1, Math.ceil(seconds[kind]*rate), rate)
  const samples = buffer.getChannelData(0)

  function burst(start: number, duration: number, level: number, air = false) {
    let low = 0, mid = 0
    const first = Math.round(rate*start)
    const count = Math.min(samples.length-first, Math.round(rate*duration))
    for (let j = 0; j < count; j++) {
      const x = j/count
      const noise = Math.random()*2-1
      low += (noise-low)*.06
      mid += (noise-mid)*(air ? .11+.25*x : .44)
      const envelope = air ? Math.sin(Math.PI*x)**2 : Math.min(1,j/26)*Math.exp(-6*x)
      samples[first+j] += (mid-low)*envelope*level
    }
  }

  function pulse(start: number, hz: number, level: number, decay: number) {
    const first = Math.round(rate*start)
    const end = Math.min(samples.length, first+Math.ceil(rate*decay*6))
    for (let j = first; j < end; j++) {
      const t = (j-first)/rate
      const phase = Math.PI*2*hz*t*(1+.09*t/decay)
      samples[j] += Math.sin(phase)*Math.min(1,t*900)*Math.exp(-t/decay)*level
    }
  }

  switch (kind) {
    case 'stroke':
      burst(0,.42,.11,true)
      burst(.17,.34,.062,true)
      pulse(.17,215,.025,.033)
      pulse(.255,302,.019,.022)
      break
    case 'cast':
      burst(0,.3,.22,true)
      burst(.126,.15,.08)
      break
    case 'hook':
      burst(0,.15,.26,true)
      burst(.014,.06,.17)
      pulse(.01,265,.11,.014)
      break
    case 'reel':
      // Hai nấc nhỏ của guồng, có tiếng gõ đục xen với tiếng trượt.
      for (const t of [0,.057]) {
        burst(t,.028,.105)
        pulse(t,730,.045,.005)
      }
      break
    case 'snap':
      burst(0,.068,.24)
      pulse(0,490,.095,.023)
      break
    default: {
      const strength = {nibble:.32, plop:.62, bite:.9, land:1}[kind]
      const duration = seconds[kind]
      pulse(0,390-212*strength,.19*strength,.026)
      burst(0,duration*.74,.25*strength)
      if (kind==='land') burst(.17,.42,.18)
      const drops = Math.round(14*strength**2)
      for (let i=0; i<drops; i++) {
        const at = duration*(.08+.65*(i+Math.random())/drops)
        pulse(at,440+Math.random()*960,.056*strength*(1-i/drops),.009)
      }
    }
  }
  return buffer
}

function makeEngine(ctx: AudioContext) {
  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(ctx.destination)
  // Làm dịu tiếng sỏi và tiếng gõ ván riêng cho bước đi bộ.
  const softSteps = ctx.createBiquadFilter()
  softSteps.type = 'lowpass'
  softSteps.frequency.value = 1400
  softSteps.Q.value = -3
  softSteps.connect(master)
  const dirt = Array.from({ length: 4 }, () => sole(ctx, false))
  const planks = Array.from({ length: 3 }, () => sole(ctx, true))
  const fishingBank: Partial<Record<FishingCue,AudioBuffer>> = {}
  function fish(kind: FishingCue) {
    const { ready, muted, panel } = useGame.getState()
    if (!ready || muted || panel || document.hidden || ctx.state !== 'running') return
    const source = ctx.createBufferSource()
    source.buffer = fishingBank[kind] ??= fishingBuffer(ctx,kind)
    source.playbackRate.value = .92 + Math.random()*.16
    source.connect(master)
    source.onended = () => source.disconnect()
    source.start()
  }
  let index = 0
  const request = new AbortController()
  async function loadLoop(name: string, ready: (buffer: AudioBuffer) => void) {
    const response = await fetch(import.meta.env.BASE_URL + name, { signal: request.signal })
    if (!response.ok) return
    const buffer = await ctx.decodeAudioData(await response.arrayBuffer())
    if (!request.signal.aborted) ready(buffer)
  }
  function startLoop(buffer: AudioBuffer, level: number, fade: number, rate = 1) {
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.playbackRate.value = rate
    const gain = ctx.createGain()
    gain.gain.value = 0
    gain.gain.setTargetAtTime(level, ctx.currentTime, fade)
    source.connect(gain).connect(master)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    source.start()
    return { source, gain, rate, level }
  }
  let motorBuffer: AudioBuffer | undefined
  let motor: ReturnType<typeof startLoop> | undefined
  function syncMotor() {
    const { ready, mode, panel, muted } = useGame.getState()
    if (ready && mode === 'bike' && !panel && !muted && !document.hidden) {
      if (motorBuffer && !motor) motor = startLoop(motorBuffer, .30, .045, .88)
    } else if (motor) {
      motor.gain.gain.setTargetAtTime(0, ctx.currentTime, .018)
      motor.source.stop(ctx.currentTime + .1)
      motor = undefined
    }
  }
  function rev(speed: number, throttle: number) {
    if (!motor) return
    // Tay ga phản hồi ngay, vận tốc giữ tiếng máy khi xe còn trôi.
    const travel = Math.min(1, speed / 15)
    const gas = throttle < 0 ? -throttle * .4 : throttle
    const rate = .88 + .91 * travel + .33 * gas
    const level = .30 + .17 * travel + .19 * gas
    if (Math.abs(motor.rate - rate) < .01 && Math.abs(motor.level - level) < .005) return
    motor.rate = rate
    motor.level = level
    motor.source.playbackRate.setTargetAtTime(rate, ctx.currentTime, .1)
    motor.gain.gain.setTargetAtTime(level, ctx.currentTime, .09)
  }
  let forest: ReturnType<typeof startLoop> | undefined
  let rain: ReturnType<typeof startLoop> | undefined
  let rainBuffer: AudioBuffer | undefined
  let intensity = 0
  function setRain(amount: number) {
    if (amount === intensity || (amount > 0 && amount < 1 && Math.abs(intensity-amount) < .025)) return
    if (amount && useGame.getState().muted) return
    intensity = amount
    const now = ctx.currentTime
    forest?.gain.gain.setTargetAtTime(.82-.54*amount, now, .12)
    if (amount) {
      rain ??= startLoop(rainBuffer ??= shower(ctx), 0, .1)
      rain.gain.gain.setTargetAtTime(.57*amount, now, .09)
    } else if (rain) {
      rain.gain.gain.setTargetAtTime(0, now, .04)
      rain.source.stop(now+.25)
      rain = undefined
    }
  }
  // Tải độc lập để lỗi ở một tệp không làm mất các âm thanh còn lại.
  void loadLoop('an-giang.mp3', buffer => {
    forest = startLoop(buffer, .82-.54*intensity, .4)
  }).catch(() => {})
  void loadLoop('xe-may.mp3', buffer => {
    motorBuffer = buffer
    syncMotor()
  }).catch(() => {})

  function play(kind: 'step' | 'jump' | 'land', speed: number) {
    const { panel, running, room } = useGame.getState()
    if (ctx.state !== 'running' || panel || document.hidden) return
    const bank = room || onDeck(location.x, location.z) ? planks : dirt
    const source = ctx.createBufferSource()
    source.buffer = bank[index++ % bank.length]
    const gain = ctx.createGain()
    const level = kind === 'land' ? .98 : kind === 'jump' ? .42 : .39 + Math.min(7, speed) * .05
    const walking = kind === 'step' && (!!room || !running)
    if (walking) {
      const now = ctx.currentTime
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(level * .25, now + .012)
    } else gain.gain.value = level
    source.playbackRate.value = (kind === 'land' ? .76 : kind === 'jump' ? 1.38 : 1) * (.94 + Math.random() * .12)
    source.connect(gain).connect(walking ? softSteps : master)
    source.start()
  }
  function update() {
    const { muted, volume, panel, ready } = useGame.getState()
    const audible = ready && !muted && !document.hidden && (!panel || panel === 'settings')
    master.gain.setTargetAtTime(audible ? volume / 100 : 0, ctx.currentTime, .025)
    syncMotor()
    if (document.hidden && ctx.state === 'running') void ctx.suspend().catch(() => {})
    else if (audible && ctx.state !== 'running') void ctx.resume().catch(() => {})
  }
  return { play, rev, fish, setRain, update, ctx, close() { request.abort(); void ctx.close().catch(() => {}) } }
}

let engine: ReturnType<typeof makeEngine> | undefined
export function fishingSound(kind: FishingCue) {
  engine?.fish(kind)
}

export function rainSound(strength: number) {
  engine?.setRain(strength)
}

export function motorSound(speed: number, throttle: number) {
  engine?.rev(speed, throttle)
}

export function footfall(kind: 'step' | 'jump' | 'land', speed = 0) {
  if (!useGame.getState().muted) engine?.play(kind, speed)
}

export function connectAudio() {
  // Việc mở AudioContext phải nằm trong thao tác của người chơi, nhất là trên iOS.
  function unlock() {
    if (!window.AudioContext || useGame.getState().muted || engine?.ctx.state === 'running') return
    try {
      engine ??= makeEngine(new AudioContext())
      engine.update()
    } catch { /* Thiết bị không hỗ trợ âm thanh vẫn chơi được. */ }
  }
  const gestures = ['pointerdown', 'keydown', 'touchend', 'click']
  for (const event of gestures) window.addEventListener(event, unlock, true)
  const unsubscribe = useGame.subscribe((current, previous) => {
    if (previous.muted && !current.muted) unlock()
    if (current.mode !== previous.mode || current.volume !== previous.volume || current.muted !== previous.muted ||
        current.panel !== previous.panel || current.ready !== previous.ready) engine?.update()
  })
  function visibility() { engine?.update() }
  document.addEventListener('visibilitychange', visibility)
  return () => {
    unsubscribe()
    for (const event of gestures) window.removeEventListener(event, unlock, true)
    document.removeEventListener('visibilitychange', visibility)
    engine?.close()
    engine = undefined
  }
}
