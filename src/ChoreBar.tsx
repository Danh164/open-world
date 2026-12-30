import { useEffect, useRef } from 'react'
import { Droplets, PawPrint, SkipForward, Sprout, Wheat, Bird } from 'lucide-react'
import { choreMotion, type Chore } from './chores'
import { useGame } from './game'

export function ChoreBar({job}:{job:Chore}) {
  const fill=useRef<HTMLDivElement>(null)
  const type=job.action.type
  const Icon=type==='water'?Droplets:type==='sow'?Sprout:type==='feed'||type==='collect'?Bird:
    'harvest' in job||type==='pick'?Wheat:PawPrint
  useEffect(()=>{
    let frame=0
    const tick=()=>{
      const m=choreMotion
      if (fill.current) fill.current.style.transform='scaleX('+(m.approach?.16+.84*m.progress:Math.min(.16,m.elapsed*.18))+')'
      frame=requestAnimationFrame(tick)
    }
    tick()
    return ()=>cancelAnimationFrame(frame)
  },[])
  return <main className="chore-view" data-chore={type}>
    <div className="chore-bar">
      <Icon size={22}/>
      <div role="status">{job.label}<div className="chore-track"><div ref={fill}/></div></div>
      <button onClick={useGame.getState().finishChore} title="Bỏ qua động tác (Esc)"><SkipForward size={16}/>Bỏ qua</button>
    </div>
  </main>
}
