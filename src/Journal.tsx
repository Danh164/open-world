import { useEffect, useState } from 'react'
import {
  ArrowRight, BookOpen, BookMarked, Check, CheckCircle2, Circle, Compass, CookingPot,
  Feather, Footprints, Gem, Gift, Lightbulb, LockKeyhole, Mail, MapPin, MessageCircle, Navigation,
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
import { Speaker } from './Speaker'
import { cardFor, giftReady } from './postcards'
import { CardDetail } from './Album'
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
    id:p.id, name:p.name, tag:p.alias, text:notes[p.id], known:visited.includes(p.id), exchanges:null,
  })) : tab===4 ? spots.filter(s=>s.action==='pick').map(s=>({
    id:s.id,name:s.name,tag:s.alias,text:s.clue, known:found.includes(s.id), exchanges:null,
  })) : [...people,...vendors].map(p=>({
    id:p.role, name:tab===2?p.dish:p.name, tag:tab===2?p.name:p.work,
    text:tab===2?p.taste:p.greeting, known:met.includes(p.role), exchanges:tab===3?p.lines:null,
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
        {e.known && e.exchanges?.map(({ask,reply})=>
          <div className="recollection" key={ask}><b>{ask}</b><p>{reply}</p></div>
        )}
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
    )}<button onClick={()=>game.open('postcards')} title="Bưu thiếp của ông (P)"><Mail size={17}/>Bưu thiếp</button></div>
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

type Contact=typeof people[number] | typeof vendors[number]

function Talk({person}:{person:Contact}) {
  const game=useGame()
  const {pages,open,track}=game
  const [gift,setGift]=useState(false)
  const [asked,setAsked]=useState<number[]>([])
  const {lines,role,name}=person
  const card=cardFor(role)
  const owned=game.cards.includes(role)
  const last=asked.at(-1)
  const turn=last===undefined?null:lines[last]
  const chapter='chapter' in person ? person.chapter : undefined
  const follow=chapter && !pages.includes(chapter)
  useEffect(()=>{
    if (gift) return
    function choose(e:KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
      const index=e.key==='1'?0:e.key==='2'?1:-1
      if (!lines[index]) return
      e.preventDefault()
      setAsked(prev=>prev.includes(index)?prev:[...prev,index])
    }
    window.addEventListener('keydown',choose)
    return ()=>window.removeEventListener('keydown',choose)
  },[lines,gift])

  return <div className={'dialogue talk'+(gift?' gifting':'')}>
    <div className="talk-title">
      <Painting id={chapter ?? 'market'}/>
      <div>
        <h2 id="title">{name}</h2>
        <span className="ink">{person.work} · Lời kể hư cấu</span>
      </div>
      <Close/>
      {card && <button className={'gift-open'+(giftReady(game,role)?' prepared':'')} aria-expanded={gift}
        onClick={()=>setGift(!gift)}>
        {gift?<><MessageCircle size={16}/>Trò chuyện</>:owned?<><Mail size={16}/>Bưu thiếp</>:<><Gift size={16}/>Tặng quà</>}
      </button>}
    </div>
    {gift && card ? <CardDetail card={card} here/> : <div className="talk-body">
      <div aria-live="polite" aria-atomic="true">
        <div className="exchange" key={last ?? 'hello'}>
          {turn && <div className="speech mine">
            <span className="portrait"><Speaker role="player"/></span>
            <p><strong>Bạn</strong>{turn.ask}</p>
          </div>}
          <div className="speech theirs">
            <span className="portrait"><Speaker role={role}/></span>
            <p><strong>{name}</strong>{turn?.reply ?? person.greeting}</p>
          </div>
        </div>
      </div>
      <div className="responses" aria-label="Chọn lời đáp" role="group">
        {lines.map(({ask},i)=>!asked.includes(i) &&
          <button key={ask} aria-keyshortcuts={String(i+1)} onClick={()=>setAsked([...asked,i])}>
            <kbd aria-hidden="true">{i+1}</kbd>{ask}<ArrowRight size={15}/>
          </button>)}
        {asked.length===lines.length && <button className="again" onClick={()=>setAsked([])}>
          <RotateCcw size={15}/>Hỏi lại
        </button>}
      </div>
      {'chapter' in person ? <div className="talk-footer">
        <span><BookOpen size={16}/>Sổ tay · {person.dish}</span>
        <button onClick={()=>follow?track(person.chapter):open(null)}>
          {follow?'Theo dấu ông':'Chào tạm biệt'}<ArrowRight size={16}/>
        </button>
      </div> : <Offer vendor={person}/>}
    </div>}
  </div>
}

export function Encounter() {
  const game=useGame()
  const spot=spotById[game.encounter!]
  const contact=spot?.person ?? vendors.find(v=>v.role===game.encounter)
  if (contact) return <Talk key={contact.role} person={contact}/>
  if (!spot) return null
  const id=spot.chapter
  const solved=game.pages.includes(id)
  const next=nextTask(game,id)
  const title=solved ? chapters.length===game.pages.length?'Ngày trở về':'Tìm thấy trang nhật ký' :
    next===id?chapterById[id].title:'Trang giấy còn niêm phong'
  return <div className="conversation" key={title}>
    <Painting id={id}/><Close/>
    <div className="dialogue">
      <div className="ink"><Feather size={16}/>{placeById[id].alias} · {solved?game.pages.length+'/7 trang':'Câu đố của ông'}</div>
      <h2 id="title">{title}</h2>
      {solved ? <>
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
