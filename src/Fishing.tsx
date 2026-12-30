import { useEffect, useRef } from 'react'
import { ArrowUp, Fish, Waves, Hand, RefreshCw, X } from 'lucide-react'
import { biteWindow, danger, loose, weight, type Phase } from './angling'
import { angler, pressRod } from './game'
import './fishing.css'

const text={
  casting:['Đang thả câu…','Đợi phao chạm nước.','Thả câu'],
  waiting:['Chờ cá cắn câu','Đợi phao chìm hẳn rồi giật cần.','Giật cần'],
  nibble:['Cá đang rỉa mồi','Khoan giật, phao vẫn còn nổi.','Giật cần'],
  bite:['Phao chìm rồi!','Giật cần ngay!','Giật cần'],
  fight:['Cá đã mắc câu','Giữ để kéo, nhả lúc dây căng.','Thu dây'],
  landing:['Đang nhấc cá lên…','Cá sắp vào giỏ.','Nhấc cá'],
  early:['Giật hơi sớm','Đợi phao chìm hẳn rồi giật.','Thả lại'],
  late:['Cá nhả mồi rồi','Giật ngay khi phao chìm.','Thả lại'],
  broken:['Dây bị đứt','Nhả tay khi lực kéo vào vạch đỏ.','Thả lại'],
  escaped:['Cá tuột lưỡi câu','Đừng để dây chùng quá lâu.','Thả lại'],
  caught:['Đã câu được cá!','Đã thêm một con cá vào giỏ.','Câu tiếp'],
  full:['Giỏ cá đã đầy','Hãy nấu ăn hoặc mang cá ra chợ.','Cất cần'],
}

type Props={phase:Phase;count:number;limit:number;onClose:()=>void}
export function Fishing({phase,count,limit,onClose}:Props) {
  const panel=useRef<HTMLDivElement>(null!)
  const gauge=useRef<HTMLSpanElement>(null!)
  const progress=useRef<HTMLSpanElement>(null!)
  const advice=useRef<HTMLElement>(null!)
  const [title,hint,action]=text[phase]
  const full=count>=limit, fight=phase==='fight', bite=phase==='bite'
  const Icon=full?X:fight?Hand:phase==='casting'?Waves:['waiting','nibble','bite'].includes(phase)?ArrowUp:RefreshCw
  useEffect(()=>{
    if (!fight && !bite) return
    let frame=0
    const update=()=>{
      const {line,held}=angler
      const active=panel.current
      if (!active || !gauge.current || line.phase!==phase) return
      if (bite) gauge.current.style.transform='scaleX('+Math.max(0,1-line.time/biteWindow)+')'
      else if (progress.current && advice.current) {
        const warning=line.tension>=danger
        const slack=line.tension<loose
        const tip=warning?'Nhả tay! Dây quá căng':slack?'Kéo ngay! Dây sắp chùng':held.size?'Đang thu dây · Nhả khi căng':'Giữ để kéo · Nhả khi căng'
        if (advice.current.textContent!==tip) advice.current.textContent=tip
        const state=warning?'high':slack?'low':'ok'
        if (active.dataset.pull!==state) active.dataset.pull=state
        if (active.dataset.held!==String(!!held.size)) active.dataset.held=String(!!held.size)
        gauge.current.style.left=(line.tension*100)+'%'
        progress.current.style.transform='scaleX('+line.progress+')'
      }
      frame=requestAnimationFrame(update)
    }
    update()
    return ()=>cancelAnimationFrame(frame)
  },[phase,bite,fight])

  return <div className="angling" ref={panel} data-phase={phase} role="group" aria-label="Câu cá tại ao">
    {bite && <span className="strike-pin" id="bite-pin" aria-hidden="true">!</span>}
    <div className="fish-strip">
      <div className="fish-copy" role="status">
        <div className="fish-lead"><Fish size={18}/><strong>{phase==='caught'?'Cá nặng '+weight(angler.line)+' g':title}</strong>
          <span aria-label="Số cá trong giỏ">{count}/{limit}</span>
        </div>
        {fight && <div className="rod-meter"><span>Độ căng</span><div className="pull-range"><span ref={gauge}/></div></div>}
        {fight && <div className="rod-meter"><span>Thu dây</span><div className="line-length"><span ref={progress}/></div></div>}
        <small ref={advice}>{full?'Giỏ đã đầy. Hãy mang cá về bếp.':hint}</small>
        {bite && <div className="bite-timer"><span ref={gauge}/></div>}
      </div>
      <div className="fishing-controls">
        <button className="cast-action" disabled={phase==='casting'||phase==='landing'}
          onContextMenu={e=>e.preventDefault()}
          onPointerDown={e=>{
            if (e.button!==0 || !e.isPrimary) return
            e.currentTarget.setPointerCapture(e.pointerId)
            pressRod('pointer')
          }}
          onLostPointerCapture={()=>angler.held.delete('pointer')}
          onPointerCancel={()=>angler.held.delete('pointer')}
          onPointerUp={()=>angler.held.delete('pointer')}
          onClick={e=>{
            if (e.detail===0) {pressRod('click');angler.held.delete('click')}
          }}>
          <Icon size={19}/><span className="rod-label">{full?'Cất cần':action}</span>
          {fight && <span className="release-label">Nhả tay!</span>}
          <kbd aria-hidden="true">Space</kbd>
        </button>
        {!full && <button className="stow-rod" onClick={onClose} aria-label="Cất cần"><X size={16}/>Cất cần<kbd aria-hidden="true">Esc</kbd></button>}
      </div>
    </div>
  </div>
}
