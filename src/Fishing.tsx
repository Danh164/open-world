import { memo, useEffect, useId, useRef, useState } from 'react'
import { ArrowUp, Fish, RefreshCw, Waves, X } from 'lucide-react'
import { advanceLine, biteWindow, pullLine, readyLine, type Line } from './angling'
import './fishing.css'

function Palm({x,y,size}:{x:number;y:number;size:number}) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path fill="#22483e" d="M-5 0Q-9-37-1-71L3-71Q-1-41 5 0Z"/>
    <path fill="#705439" d="M0-63Q-4-38 2-1H-1Q-6-35 0-63"/>
    {[0,36,75,112,152,214,251,286,328].map((angle,i)=><g key={angle} transform={`translate(0 -68) rotate(${angle}) scale(${i%2?.81:1})`}>
      <path fill="#194b40" d="M0 0L-7-10 -10-22 -4-17 -6-26 -2-23 1-30 5-20 8-24 8-14 12-17 9-8Z"/>
      <path fill="#487044" d="M0-3L2-21 3-10 8-14 7-9Z"/>
    </g>)}
  </g>
}

function Lotus({x,y,s}:{x:number;y:number;s:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse fill="#054541" opacity=".6" rx="39" ry="8" cy="5"/>
    <path fill="#569955" d="M-3 1L-34-4 -22-8 3-9 32-5 39 0 19 7 -15 8 -37 3 -32 0Z"/>
    <path fill="#8abc53" d="M-29-4L-5-8 30-5 37 0 9 2Z"/>
    <path fill="#184c3d" d="M0 1L-18 6 0 0 27 4Z"/>
    <path fill="#dd6b6b" d="M0 0Q-20-2-21-18Q-12-17-9-15Q-8-24 0-31Q9-24 9-15Q15-18 22-18Q18-2 0 0Z"/>
    <path fill="#ffb7a4" d="M0-3Q-9-15 0-30Q9-17 0-3M-2 0Q-17-2-20-16Q-7-15-2 0M2 0Q7-14 21-17Q15-6 2 0"/>
    <path fill="#ffe4be" d="M-8-7L0-15 9-7 0-2Z"/>
    <ellipse fill="#ffba43" cy="-5" rx="6" ry="3"/>
  </g>
}

function PondFish() {
  return <>
    <path fill="#ad502d" d="M-22-11L-13-24 3-18 12-10L12 9 1 22 -9 13ZM23 1Q34-13 48-16L43 0 48 13Q34 13 23 1"/>
    <path fill="#f99330" d="M-36 0Q-23-22-4-16Q11-15 30 0Q7 17-10 15Q-27 13-36 0"/>
    <path fill="#ffce60" d="M-36 0Q-16-14 0-11Q19-6 30 0Q-9 26-36 0"/>
    <path fill="#fff2c6" d="M-32 2Q-4 10 28 0Q-13 27-32 2"/>
    <path fill="#dc6f27" d="M-13-10Q-4 0-14 11Q-8 1-13-10M-10 2Q0 17 9 10Q1 0-10 2M1-11L5-6 10-8 7-4 4-4Z"/>
    <circle cx="-22" cy="-3" r="5" fill="#fff8dc"/>
    <circle cx="-22" cy="-3" r="3.6" fill="#173931"/>
    <circle cx="-23" cy="-4" r="1.3" fill="#fff8dc"/>
  </>
}

// Các lớp tranh tĩnh dùng chung cho cả lượt câu. CSS điều khiển các nhóm chuyển động.
const PondScene=memo(function PondScene() {
  const id=useId()
  return <svg className="pond-view" viewBox="0 0 680 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={id+'sky'} x2="0" y2="1">
        <stop stopColor="#80c7c4"/><stop offset=".64" stopColor="#ffe4a7"/><stop offset="1" stopColor="#fbb579"/>
      </linearGradient>
      <linearGradient id={id+'pond'} x2=".14" y2="1">
        <stop stopColor="#7ccfc0"/><stop offset=".42" stopColor="#318f89"/><stop offset="1" stopColor="#0b595d"/>
      </linearGradient>
      <radialGradient id={id+'glow'}><stop stopColor="#fff4ad"/><stop offset="1" stopColor="#ffe19d" stopOpacity="0"/></radialGradient>
      <clipPath id={id+'surface'}><rect width="680" height="211"/></clipPath>
    </defs>
    <path fill={`url(#${id}sky)`} d="M0 0H680V142H0Z"/>
    <circle fill={`url(#${id}glow)`} cx="436" cy="62" r="107"/>
    <circle fill="#fffbcd" cx="436" cy="62" r="30"/>
    <g fill="#fff5d1" opacity=".78">
      <path d="M0 28L83 25 101 16 118 23 149 20 170 29 227 31 90 33H0ZM461 31L504 29 521 23 536 27 577 24 627 35H500ZM217 62L253 56 276 58 288 54 353 62Z"/>
      <path d="M380 49L450 47 484 51 431 52ZM182 48L203 44 216 47 243 50Z"/>
    </g>
    <path fill="#407e85" opacity=".58" d="M0 72L80 46 150 96 197 84 233 93 295 65 364 101 414 94 440 101 521 58 558 79 585 65 680 88V138H0Z"/>
    <path fill="#467672" d="M0 87L60 66 84 68 136 92 149 86 168 92 242 109 267 98 320 115 376 100 407 111 462 99 501 102 553 82 603 97 640 77 680 94V138H0Z"/>
    <path fill="#48794f" d="M0 73L65 91 90 88 108 101 135 99 155 116 202 114 238 123 307 118 369 127 402 124 433 128 475 118 506 119 538 104 565 111 680 86V139H0Z"/>
    <path fill="#9bb156" d="M0 127L68 122 194 128 261 125 308 131 431 130 517 124 555 130 612 119 680 126V140H0Z"/>
    <g fill="#295e51">
      <path d="M276 36Q283 31 289 37Q295 29 302 33Q294 33 289 41Q284 36 276 36ZM304 22Q310 19 314 24Q318 18 325 21Q317 22 314 27Q310 22 304 22M254 31Q259 29 262 31Q267 27 272 30Q264 31 262 34Q258 31 254 31"/>
      <path d="M0 117L132 124 193 132 285 136 376 134 461 137 513 129 680 118V142H0Z"/>
    </g>
    <Palm x={92} y={126} size={1.21}/><Palm x={141} y={129} size={.87}/>
    <Palm x={183} y={131} size={.45}/><Palm x={479} y={134} size={.47}/>
    <Palm x={556} y={128} size={.85}/><Palm x={586} y={128} size={1.33}/>
    <g transform="translate(476 130)">
      <path fill="#ba7041" d="M20-23H67V1H20Z"/><path fill="#ffca72" d="M13-20L29-38 45-20V1H13Z"/>
      <path fill="#8c3a27" d="M27-38H59L76-20H44Z"/><path fill="#df6131" d="M8-18L28-40H61L77-22H44L28-36 12-18Z"/>
      <path fill="#79432c" d="M25 1V-16H35V1ZM49-14H56V-6H49ZM61-14H66V-6H61Z"/>
    </g>
    <path fill={`url(#${id}pond)`} d="M0 138H680V300H0Z"/>
    <path fill="#2b6f60" opacity=".62" d="M0 138H271L185 149 218 152 101 156 142 168 75 166 114 175 0 200ZM680 138H493L569 146 539 152 650 155 584 166 680 179Z"/>
    <path fill="#e6e594" opacity=".35" d="M287 138H497L462 143 494 149 391 148 426 152 298 146 377 144Z"/>
    <g className="pond-shimmer" fill="#fff3ae">
      {Array.from({length:18},(_,i)=><rect key={i} x={405+(i*53)%42} y={139+i*3.3} width={8+(i*29)%38} height="1.8" rx=".9"/>)}
    </g>
    <g fill="none" stroke="#b7ebc9" strokeWidth="1.6" opacity=".58">
      <path d="M176 151h49M250 141h31M219 161h54M504 160h50M486 177h15M534 179h80M140 206h102M228 202h30M451 235h59M484 239h38M290 270h56M271 275h18M169 248h53M531 202h42M420 259h37"/>
    </g>
    <g opacity=".52" className="pond-shadow">
      <path fill="#154d51" d="M474 229Q505 209 548 228L570 218 565 231 568 242 545 233Q506 247 474 229"/>
      <path fill="#0f4746" d="M192 230L210 238Q242 227 263 242Q234 254 212 243L192 249 199 239Z"/>
    </g>
    <path fill="#ebbd70" d="M0 129L129 133 178 138 51 142 0 159ZM680 119L639 132 513 135 471 138 617 142 680 139Z"/>
    <path fill="#143f39" d="M0 73L53 79 71 124 119 131 152 136 62 137 52 153 0 165ZM680 75L622 104 596 122 559 126 542 132 680 132Z"/>
    <g fill="#12483c">
      <path d="M0 300V194L28 231 19 149 65 239 58 191 101 250 93 219 130 282 179 300ZM680 300V169L665 190 657 100 629 186 612 164 619 238 595 202 576 232 555 216 567 263 532 276 511 300Z"/>
      <path fill="#6a9e48" d="M11 166L55 242 42 231ZM43 181L61 229 71 238ZM680 122L673 192 658 230ZM553 210L580 272 591 284ZM657 138L637 229 620 266ZM597 199L603 275 590 249Z"/>
    </g>
    {[[98,249,.71],[171,278,1.04],[565,263,1.28],[509,216,.65]].map(([x,y,s])=><Lotus key={x} x={x} y={y} s={s}/>)}
    <path fill="#0e3b37" d="M0 300V259L44 271 61 260 89 283 136 289 157 300ZM680 300V228L641 263 606 262 574 288 482 300Z"/>
    <g className="pond-line">
      <path stroke="#463728" strokeWidth="1.9" fill="none" d="M365 59Q362 120 374 198"/>
      <path stroke="#fff2c7" strokeWidth=".9" fill="none" d="M366 59Q363 120 375 198"/>
    </g>
    <path className="pond-hook" stroke="#463728" strokeWidth="1.9" fill="none" d="M363 59Q360 79 350 100"/>
    <g>
      <path fill="#633c24" d="M43 313Q228 74 365 57L366 62Q226 81 67 313Z"/>
      <path fill="#d79343" d="M51 312Q229 76 364 58Q233 79 62 312Z"/>
      <path stroke="#1d413a" strokeWidth="6" d="M95 249L110 262M157 184L169 196M219 136L226 144M273 97L278 105M320 74L322 81M354 59L356 66"/>
      <path stroke="#fee494" strokeWidth="2" d="M91 253L106 266M153 188L165 200M215 139L222 147M269 99L274 107M316 76L318 83M350 60L352 67"/>
      <path fill="#9e461f" d="M31 302L79 260 95 277 74 305Z"/>
      <circle cx="363" cy="61" r="4" fill="#583423"/>
    </g>
    <g transform="translate(374 208)" fill="none" stroke="#def9ce" strokeWidth="2">
      <ellipse className="pond-ripple" rx="45" ry="9"/>
      <ellipse className="pond-ripple" rx="45" ry="9" style={{animationDelay:'-.9s'}}/>
    </g>
    <g clipPath={`url(#${id}surface)`}>
      <g className="pond-float">
        <path fill="#213d34" d="M372 164H376V213H372Z"/>
        <circle cx="374" cy="165" r="5" fill="#ff6237"/>
        <path fill="#ff5528" stroke="#51271b" strokeWidth="1.8" d="M374 175C390 180 393 203 381 210H367C355 203 358 180 374 175Z"/>
        <path fill="#fff7d9" d="M361 192Q374 196 387 192Q390 202 380 209H368Q359 202 361 192"/>
        <ellipse cx="369" cy="185" rx="3" ry="5" fill="#ffcc82"/>
        <path stroke="#fff7b7" strokeWidth="2" d="M352 208Q373 214 397 208"/>
      </g>
    </g>
    <g className="pond-bite">
      <path fill="#fffbd9" d="M352 201Q331 196 333 174ZM393 199Q401 177 419 182ZM345 206L319 199 331 194ZM400 205L420 195 426 203Z"/>
      <circle cx="374" cy="135" r="26" fill="#ffd65b" stroke="#fff7d7" strokeWidth="3"/>
      <path fill="#5b3117" d="M369 118H379L377 138H371Z"/>
      <circle cx="374" cy="146" r="4.6" fill="#5b3117"/>
    </g>
    <g className="pond-catch">
      <g transform="translate(374 150) rotate(65) scale(1.55)"><PondFish/></g>
      <path fill="#fff5a2" d="M313 119L317 133 330 136 317 140 313 152 310 140 296 136 310 133ZM428 144L431 154 442 157 431 160 428 170 425 160 415 157 425 154ZM404 92L407 101 416 104 407 107 404 117 401 107 392 104 401 101Z"/>
    </g>
  </svg>
})

const instructions={
  idle:['Thử vận may bên ao','Thả câu rồi chờ phao chìm. Khi thấy dấu chấm than, giật cần ngay!','Thả câu'],
  waiting:['Chờ cá cắn câu…','Để ý chiếc phao đỏ. Chờ dấu chấm than xuất hiện rồi mới giật cần.','Giật cần'],
  bite:['Cá cắn câu!','Nhanh tay giật cần trước khi cá bơi mất.','Giật cần'],
  early:['Bạn giật cần sớm quá','Đợi phao chìm và dấu chấm than xuất hiện rồi hãy giật cần.','Thả lại'],
  late:['Cá bơi mất rồi','Lần sau, hãy giật cần ngay khi phao chìm nhé.','Thả lại'],
  caught:['Câu được một con cá!','Đã thêm cá vào giỏ nguyên liệu. Bạn có thể mang về bếp nấu ăn.','Câu tiếp'],
  full:['Giỏ cá đã đầy','Hãy mang cá về bếp nấu ăn rồi quay lại ao.','Rời ao'],
}

type FishingProps={onCatch:()=>boolean;onClose:()=>void;count:number;limit:number}
export function Fishing({onCatch,onClose,count,limit}:FishingProps) {
  const line=useRef(readyLine())
  const [phase,show]=useState<Line['phase']>('idle')
  const full=count>=limit
  const stage=full && phase!=='caught' ? 'full' : phase
  const [title,hint,label]=instructions[stage]
  const action=useRef<HTMLButtonElement>(null)
  const pond=useRef<HTMLDivElement>(null)
  const bar=useRef<HTMLSpanElement>(null)

  useEffect(()=>{
    let frame=0
    let last=performance.now()
    function animate(now:number) {
      const current=line.current
      const next=advanceLine(current,now-last)
      line.current=next
      last=now
      if (next.phase!==current.phase) show(next.phase)
      if (next.phase==='bite' && bar.current) bar.current.style.transform='scaleX('+next.remaining/biteWindow+')'
      frame=requestAnimationFrame(animate)
    }
    function visibility() {
      cancelAnimationFrame(frame)
      if (pond.current) pond.current.dataset.hidden=String(document.hidden)
      last=performance.now()
      if (!document.hidden) frame=requestAnimationFrame(animate)
    }
    function space(e:KeyboardEvent) {
      if (e.code!=='Space' || e.ctrlKey || e.altKey || e.metaKey) return
      e.preventDefault()
      if (!document.hidden && !e.repeat) action.current?.click()
    }
    visibility()
    document.addEventListener('visibilitychange',visibility)
    window.addEventListener('keydown',space)
    return ()=>{
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange',visibility)
      window.removeEventListener('keydown',space)
    }
  },[])

  function act() {
    if (full || stage==='full') return onClose()
    const next=pullLine(line.current,full)
    line.current=next
    if (next.phase==='caught' && !onCatch()) line.current={phase:'full',remaining:0}
    show(line.current.phase)
  }

  const Icon=stage==='idle' ? Waves : stage==='waiting'||stage==='bite' ? ArrowUp : RefreshCw
  return <div className="angling" ref={pond} data-phase={stage}>
    <div className="fishing-title">
      <Fish size={25}/><h2 id="title">Câu cá</h2>
      <b>Giỏ cá · {count}/{limit}</b>
      <button className="close" aria-label="Đóng" onClick={onClose}><X size={21}/></button>
    </div>
    <PondScene/>
    <div className="bite-timer"><span ref={bar}/></div>
    <section className="fishing-body">
      <div role="status">
        <h3>{title}</h3>
        <p>{stage==='caught' && full ? 'Đã thêm cá vào giỏ. Giỏ đã đầy, cùng mang cá về bếp nhé!' : hint}</p>
      </div>
      <button ref={action} className="cast-action" onClick={act}>
        {!full && <Icon size={20}/>}<span>{full ? 'Rời ao' : label}</span><kbd aria-hidden="true">Space</kbd>
      </button>
    </section>
  </div>
}
