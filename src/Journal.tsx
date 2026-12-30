import { useEffect, useState } from 'react'
import {
  ArrowRight, BookOpen, BookMarked, Check, CheckCircle2, Circle, Compass, CookingPot,
  Feather, Footprints, Gem, Lightbulb, LockKeyhole, MapPin, MessageCircle, Navigation,
  NotebookPen, RotateCcw, Sparkles, X,
} from 'lucide-react'
import { useGame } from './game'
import { placeById, places } from './trails'
import { chapters, chapterById, ending, isDone, nextTask, notes, objectives, people,
  spotById, spots, taskName } from './story'
import { vendors } from './vendors'
import { FarmPrompt } from './FarmUI'
import { GardenPrompt } from './Kitchen'
import { Offer } from './Bag'
import { keepsakeBonus, pageBonus } from './pantry'
import { Panorama } from './Panorama'
import './journal.css'

function Close() {
  return <button className="close" aria-label="Đóng" onClick={()=>useGame.getState().open(null)}><X size={22}/></button>
}
function Painting({id}:{id:string}) {
  return <div className="painting"><Panorama id={id}/></div>
}
function Diary({id}:{id:string}) {
  const {pages}=useGame()
  return <div className="diary">
    <div className="ink"><Feather size={16}/> Nhật ký của ông · Hư cấu</div>
    <p>{chapterById[id].page}</p>
    {pages.length===chapters.length && <div className="finale">
      <h3>Đủ bảy trang · Ngày trở về</h3><p>{ending}</p>
    </div>}
  </div>
}

function Steps({id}:{id:string}) {
  const game=useGame()
  const next=nextTask(game,id)
  return <ol className="steps">{objectives[id].map(step=>{
    const done=isDone(game,step)
    const Icon=done?CheckCircle2:step===next?Compass:Circle
    return <li key={step} className={done?'checked':step===next?'current':''}>
      <Icon size={16}/>{taskName(step)}
    </li>
  })}</ol>
}

const tabs=[
  {label:'Nhiệm vụ',icon:NotebookPen},
  {label:'Địa danh',icon:MapPin},
  {label:'Món ăn',icon:CookingPot},
  {label:'Chuyện kể',icon:MessageCircle},
  {label:'Kỷ vật',icon:Gem},
]

function Entries({tab}:{tab:number}) {
  const {visited,met,found,navigate}=useGame()
  const entries=tab===1 ? places.map(p=>({
    id:p.id, name:p.name, tag:p.alias, text:notes[p.id], known:visited.includes(p.id),
  })) : tab===4 ? spots.filter(s=>s.action==='pick').map(s=>({
    id:s.id,name:s.name,tag:s.alias,text:s.clue, known:found.includes(s.id),
  })) : [...people,...vendors].map(p=>({
    id:p.role, name:tab===2?p.dish:p.name, tag:tab===2?p.name:p.work,
    text:tab===2?p.taste:p.lines.join(' '), known:met.includes(p.role),
  }))
  const {label,icon:Icon}=tabs[tab]
  const unlocked=entries.filter(e=>e.known)
  return <div className="entries">
    <div className="entry-heading"><h3>{label} · {unlocked.length}/{entries.length}</h3>
      <span>{tab===3?'Lời kể hư cấu của nhân vật':'Ghi chép trong chuyến đi'}</span></div>
    <div className="entry-cards">
      {[...unlocked,...entries.filter(e=>!e.known)].map(e=><article key={e.id} className={e.known?'':'locked'}>
        <div className="ink">{e.known?<Icon size={16}/>:<LockKeyhole size={14}/>}{e.tag}</div>
        <h4>{e.known || tab===1 ? e.name : tab===4?'Kỷ vật chưa tìm thấy':tab===2?'Món ăn chưa biết':'Chưa nghe kể'}</h4>
        {e.known && <p>{e.text}</p>}
        {tab===1 && <button onClick={()=>navigate(placeById[e.id])}>Chỉ đường <ArrowRight size={14}/></button>}
      </article>)}
    </div>
  </div>
}

export function Journal() {
  const game=useGame()
  const [tab,setTab]=useState(0)
  const latest=game.pages.at(-1)
  const [id,select]=useState(game.tracked ?? spotById[game.target.id]?.chapter ??
    chapters.find(c=>!game.pages.includes(c.id))?.id ?? latest ?? 'cam')
  const active=chapterById[id]
  const done=game.pages.includes(id)
  return <div className="notebook">
    <div className="book-head">
      <BookMarked size={25}/><h2 id="title">Sổ tay khám phá</h2>
      <span><Feather size={15}/>{game.pages.length}/7 trang</span><Close/>
    </div>
    <div className="book-tabs">{tabs.map(({label,icon:Icon},i)=>
      <button key={label} aria-pressed={tab===i} onClick={()=>setTab(i)}><Icon size={17}/>{label}</button>
    )}</div>
    {tab===0 ? <div className="chapters">
      <div className="chapter-index">
        {chapters.map((c,i)=><button key={c.id} aria-pressed={c.id===id} onClick={()=>select(c.id)}>
          <b>{game.pages.includes(c.id)?<Check size={15}/>:i+1}</b>
          <span>{placeById[c.id].alias}<small>{c.title}</small></span>
          {game.tracked===c.id && <Compass size={17}/>}
        </button>)}
      </div>
      <select className="chapter-picker" aria-label="Chọn nhiệm vụ" value={id} onChange={e=>select(e.target.value)}>
        {chapters.map((c,i)=><option key={c.id} value={c.id}>{i+1}. {placeById[c.id].alias} · {c.title} {game.pages.includes(c.id)?'✓':''}</option>)}
      </select>
      <div className="chapter-detail" key={id}>
        <div className="chapter-scroll">
          <Painting id={id}/>
          <div className="chapter-text">
            <div className="ink">{placeById[id].name} · {done?'Đã tìm thấy trang':game.tracked===id?'Đang theo dõi':'Nhiệm vụ chính'}</div>
            <h3>{active.title}</h3>
            {done?<Diary id={id}/>:<><p>{active.aim}</p><Steps id={id}/></>}
          </div>
        </div>
        {!done && <div className="journal-actions">
          <button onClick={()=>game.track(id)}><Footprints size={17}/>Theo dõi</button>
          <button onClick={()=>game.track(id,true)}><Navigation size={17}/>Đến gần</button>
        </div>}
      </div>
    </div> : <Entries tab={tab} key={tab}/>}
  </div>
}

function Riddle({id}:{id:string}) {
  const {question,options,solution,hint,finds}=chapterById[id]
  const [answer,setAnswer]=useState<number[]>([])
  const [mistake,setMistake]=useState(false)
  const [showHint,setShowHint]=useState(false)
  const {solve}=useGame()
  const sequence=solution.length>1
  function choose(i:number) {
    const next=sequence && !mistake ? [...answer,i] : [i]
    setAnswer(next)
    setMistake(next.length===solution.length && !solve(next))
  }
  return <>
    <p className="question">{question}</p>
    {sequence && <small>Chạm từng ô theo thứ tự bạn chọn.</small>}
    <div className="choices">
      {options.map((option,i)=>{
        const index=answer.indexOf(i)
        return <button key={i} disabled={!mistake && index!==-1}
          className={index===-1?'':mistake?'missed':'chosen'} onClick={()=>choose(i)}>
          <b>{sequence ? index!==-1?index+1:'·' : String.fromCharCode(65+i)}</b>{option}
        </button>
      })}
    </div>
    {mistake && <p className="wrong" role="status">Chưa đúng rồi. {sequence?'Chọn lại từ đầu nhé.':'Thử đáp án khác nhé.'}</p>}
    <div className="clue-buttons">
      <button aria-expanded={showHint} onClick={()=>setShowHint(!showHint)}><Lightbulb size={16}/>{showHint?'Ẩn gợi ý':'Gợi ý'}</button>
      {sequence && <button onClick={()=>{setAnswer([]);setMistake(false)}}><RotateCcw size={15}/>Xếp lại</button>}
    </div>
    {showHint && <div className="clues"><strong>{hint}</strong>{finds.map(([kind,name,text])=>
      <p key={kind}><b>{name}</b> · {text}</p>)}</div>}
  </>
}

export function Encounter() {
  const game=useGame()
  const vendor=vendors.find(v=>v.role===game.encounter)
  if (vendor) return <div className="conversation">
    <Painting id="market"/><Close/>
    <div className="dialogue">
      <div className="ink"><MessageCircle size={16}/>{vendor.work} · Lời kể hư cấu</div>
      <h2 id="title">{vendor.name}</h2>
      {vendor.lines.map(line=><p key={line}>{line}</p>)}
      <Offer vendor={vendor}/>
    </div>
  </div>
  const spot=spotById[game.encounter!]!
  const {person,chapter:id}=spot
  const done=game.pages.includes(id)
  const next=nextTask(game,id)
  const solved=!person && done
  const title=person?.name ?? (solved ? chapters.length===game.pages.length?'Ngày trở về':'Tìm thấy trang nhật ký' :
    next===id?chapterById[id].title:'Trang giấy còn niêm phong')
  return <div className="conversation" key={title}>
    <Painting id={id}/><Close/>
    <div className="dialogue">
      <div className="ink">{person ? <MessageCircle size={16}/> : <Feather size={16}/>}
        {person?person.work+' · Lời kể hư cấu':placeById[id].alias+' · '+(solved?game.pages.length+'/7 trang':'Câu đố của ông')}</div>
      <h2 id="title">{title}</h2>
      {person ? <>
        {person.lines.map(line=><p key={line}>{line}</p>)}
        <div className="recorded"><BookOpen size={18}/><span>Đã ghi vào sổ tay · {person.dish}</span></div>
        <button className="primary" onClick={()=>done?game.open(null):game.track(id)}>
          {done?'Chào tạm biệt':'Theo dấu ông'}<ArrowRight size={17}/>
        </button>
      </> : solved ? <>
        <Diary id={id}/>
        <div className="recorded"><Sparkles size={16}/>Thưởng mở trang · {pageBonus} xu</div>
        <button className="primary" onClick={()=>game.open('journal')}><BookOpen size={18}/>Mở sổ tay</button>
        <button className="text-action" onClick={()=>game.open(null)}>Tiếp tục khám phá</button>
      </> : next!==id ? <>
        <p>Trang giấy có nét chữ của ông. Mình cần tìm đủ manh mối để đọc được lời nhắn.</p>
        <Steps id={id}/>
        <button className="primary" onClick={()=>game.track(id)}>Theo dõi nhiệm vụ <ArrowRight size={17}/></button>
      </> : <Riddle id={id}/>}
    </div>
  </div>
}

export function Prompt() {
  const {nearby,interact,notice,found}=useGame()
  const spot=nearby && spotById[nearby]
  useEffect(()=>{
    if (!notice) return
    const timer=setTimeout(()=>useGame.setState({notice:''}),2400)
    return ()=>clearTimeout(timer)
  },[notice])
  if (nearby?.startsWith('farm-')) return <FarmPrompt/>
  if (nearby?.startsWith('garden-')) return <GardenPrompt/>
  const vendor=vendors.find(v=>v.role===nearby)
  if (vendor || nearby==='market-closed') return <button className="interaction" onClick={interact}>
    <kbd>F</kbd><MessageCircle size={19}/>
    {vendor?'Trò chuyện · '+vendor.name:'Chợ nghỉ · Đổi giờ'}
  </button>
  if (spot) {
    const Icon=spot.person?MessageCircle:spot.action==='page'?Feather:Sparkles
    return <button className="interaction" onClick={interact}
      onPointerDown={e=>{if (e.pointerType==='touch' && !e.isPrimary) interact()}}>
      <kbd>F</kbd><Icon size={19}/>
      {spot.person?'Trò chuyện · '+spot.name:spot.action==='page'?'Mở trang nhật ký':'Nhặt · '+spot.name}
    </button>
  }
  if (notice) return <div className="interaction collected" role="status"><CheckCircle2 size={18}/>{notice}{found.some(id=>spotById[id]?.name===notice) && <> · {found.length}/14 · +{keepsakeBonus} xu</>}</div>
  return null
}
