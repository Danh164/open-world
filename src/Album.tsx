import { lazy, Suspense, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, Clock3, Feather, Gift, Images, Mail, MailOpen,
  MapPin, RotateCw, Send, X,
} from 'lucide-react'
import { useGame } from './game'
import { calendar } from './calendar'
import { closed, contacts, giftCount, giftStop, postcards, type Card, type Trip } from './postcards'
import { Speaker } from './Speaker'
import { IngredientArt } from './IngredientArt'
import { FarmArt } from './FarmArt'
import { FoodArt } from './FoodArt'
import './postcards.css'

// Tách các tranh ra khỏi phần tải khi bắt đầu chơi.
const Picture=lazy(()=>import('./CardPicture'))
function Print({card}:{card:Card}) {
  return <span className="card-print">
    <Suspense fallback={<span className="loading-print">Đang mở tranh…</span>}><Picture role={card.role}/></Suspense>
  </span>
}
function stampNumber(card:Card) {
  return String(postcards.indexOf(card)+1).padStart(2,'0')
}
function Stamp({role}:{role:string}) {
  return <span className="portrait-stamp"><Speaker role={role}/></span>
}

function GiftArt({item}:{item:Card['item']}) {
  if (item==='corn' || item==='egg') return <FarmArt kind={item}/>
  if (item==='mango' || item==='fish' || item==='flower') return <IngredientArt kind={item}/>
  return <FoodArt role={item}/>
}

function TripButton({card,trip,primary}:{card:Card;trip:Trip;primary:boolean}) {
  const giftTrip=useGame(s=>s.giftTrip)
  const stop=giftStop(card,trip)
  const off=closed(stop,calendar.hour)
  const label=trip==='recipient'?'Gặp ':stop.kind==='market'?'Ghé chỗ ':'Đến '
  return <button className={primary?'send-gift':'gift-link'} data-trip={trip} onClick={()=>giftTrip(card.role,trip)}>
    {off?<><Clock3 size={16}/>Chợ nghỉ · Đổi giờ</>:<><MapPin size={16}/>{label}{stop.name[0].toLocaleLowerCase('vi')+stop.name.slice(1)}</>}
  </button>
}

function Prepare({card,here}:{card:Card;here:boolean}) {
  const game=useGame()
  const count=giftCount(game,card)
  const name=contacts.find(p=>p.role===card.role)!.name
  const [error,setError]=useState(false)
  return <section className="prepare-gift">
    <div className="parcel">
      <div className="parcel-art"><GiftArt item={card.item}/></div>
      <div><small>Quà gửi {name}</small><b>{card.gift}</b>
        <span className={count?'enough':''}>{count?'Đang có '+count+' · Tặng 1':'Cần 1 · Chưa có'}</span>
      </div>
    </div>
    {!count && <p>{card.hint}</p>}
    {count>0 && <div className="speech mine">
      <span className="portrait"><Speaker role="player"/></span>
      <p><strong>Bạn</strong>{card.offer}</p>
    </div>}
    {error && <small role="status">Chưa tặng được. Hãy lại gần và trò chuyện khi có đủ quà.</small>}
    <div className="parcel-actions">
      {!count && <TripButton card={card} trip="supply" primary/>}
      {here ? count>0 && <button className="send-gift give-present" onClick={()=>setError(!game.give())}>
        <Gift size={17}/>Tặng 1 {card.gift.toLocaleLowerCase('vi')}
      </button> : <TripButton card={card} trip="recipient" primary={count>0}/>}
    </div>
  </section>
}

function KeepsakeCard({card}:{card:Card}) {
  const [back,flip]=useState(false)
  return <div className="keepsake-card">
    <button className="flip-card" aria-label={back?'Xem mặt tranh':'Lật xem lời ông'} onClick={()=>flip(!back)}>
      {back ? <span className="postcard-back" key="note">
        <span className="note-top"><Feather size={19}/>Gửi cháu của ông<Stamp role={card.role}/></span>
        <span className="note-text">{card.note}</span>
        <span className="note-foot">Thất Sơn · {stampNumber(card)}<b>Ông nội</b></span>
      </span> : <span className="postcard-front" key="print">
        <Print card={card}/>
        <span className="postmark" aria-hidden="true">THẤT SƠN<b>{stampNumber(card)}</b>AN GIANG</span>
        <span className="print-label">{card.title}<Feather size={18}/></span>
      </span>}
      <span className="turn-over"><RotateCw size={15}/>{back?'Xem mặt tranh':'Lật xem lời ông'}</span>
    </button>
  </div>
}

// Một trang dùng chung cho lần nhận thiếp và khi đọc lại từ sổ tay.
export function CardDetail({card,here=false}:{card:Card;here?:boolean}) {
  const {cards,open}=useGame()
  const unlocked=cards.includes(card.role)
  const name=contacts.find(p=>p.role===card.role)!.name
  return <div className={'card-detail'+(unlocked?' revealed':'')}>
    {!here && !unlocked && <div className="unopened">
      <Print card={card}/>
      <Stamp role={card.role}/>
      <div className="letter-flap"><Mail size={18}/>{card.title}</div>
    </div>}
    {unlocked && <KeepsakeCard card={card}/>}
    <div className="card-message">
      {unlocked ? <>
        {!here && <div className="speech mine">
          <span className="portrait"><Speaker role="player"/></span>
          <p><strong>Bạn</strong>{card.offer}</p>
        </div>}
        <div className="speech theirs">
          <span className="portrait"><Speaker role={card.role}/></span>
          <p><strong>{name}</strong>{card.reply}</p>
        </div>
        <span className="saved-card" role="status"><Check size={15}/>Đã lưu bưu thiếp · {cards.length}/{postcards.length}</span>
      </> : <Prepare card={card} here={here}/>}
      {here && <button className="gift-link" onClick={()=>open('postcards')}><Images size={16}/>Bộ sưu tập<ArrowRight size={15}/></button>}
    </div>
  </div>
}

export function Postcards() {
  const game=useGame()
  const [selected,select]=useState<Card|null>(null)
  const total=game.cards.length
  return <div className="album">
    <div className="album-header">
      <button className="album-return" aria-label={selected?'Về bộ sưu tập':'Về sổ tay'}
        onClick={()=>selected?select(null):game.open('journal')}><ChevronLeft/></button>
      <h2 id="title">{selected?selected.title:'Bưu thiếp của ông'}</h2>
      <span><MailOpen size={17}/>{total}/{postcards.length}</span>
      <button className="close" aria-label="Đóng" onClick={()=>game.open(null)}><X size={22}/></button>
    </div>
    <div className="album-paper" key={selected?.role ?? 'all'}>
      {selected ? <>
        <CardDetail card={selected}/>
        <button className="all-cards" onClick={()=>select(null)}><ArrowLeft size={15}/>Tất cả bưu thiếp</button>
      </> : <>
        {total===postcards.length
          ? <div className="album-finale"><Feather size={24}/><div><b>Trang thứ chín</b>
            <p>Tôi lật tấm cuối cùng. Bên dưới là một trang giấy trắng. Tôi kê sổ lên đầu gối, vẽ ông ngồi cạnh mình trên chiếc ghế gỗ.</p></div></div>
          : <div className="album-lead"><Send size={17}/><p>Chọn một người để chuẩn bị quà. Tặng quà khi trò chuyện để nhận tranh và lời nhắn của ông.</p></div>}
        <div className="stamp-grid">{postcards.map(card=>{
          const {role,gift}=card
          const unlocked=game.cards.includes(role)
          const ready=!unlocked && giftCount(game,card)>0
          const name=contacts.find(p=>p.role===role)!.name
          return <button key={role} data-card={role} onClick={()=>select(card)}
            className={'album-tile'+(unlocked?' collected':ready?' prepared':'')}>
            <span className="stamp-cover"><Print card={card}/><Stamp role={role}/><span className="plate-no">{stampNumber(card)}</span></span>
            <b>{name}</b>
            <span className="stamp-status">{unlocked?<><MailOpen size={14}/>Xem bưu thiếp</>
              : ready?<><Gift size={14}/>Sẵn quà · {gift}</>:<><Gift size={14}/>{gift}</>}</span>
          </button>
        })}</div>
      </>}
      <div className="album-credit"><span/>Thất Sơn · Kỷ niệm hư cấu<span/></div>
    </div>
  </div>
}
