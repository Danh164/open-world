import { useState } from 'react'
import { Backpack, BookOpenCheck, Coins, Footprints, Shirt, ShoppingBasket, Sprout, Store, X } from 'lucide-react'
import { inMarket } from './village'
import { location, useGame } from './game'
import { vendors } from './vendors'
import { capacity, itemCount, itemPrices, itemSeconds, keepsakeBonus, maxBoost, pageBonus, raceBonus } from './pantry'
import { FoodArt } from './FoodArt'
import { placeById } from './trails'
import './bag.css'

function clock(seconds:number) {
  const s=Math.ceil(seconds)
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
}

export function BagButton() {
  const {open,pantry}=useGame()
  const n=itemCount(pantry)
  return <button className="icon bag-icon" aria-label="Túi đồ" title={'Túi đồ (I) · '+pantry.coins+' xu'} onClick={()=>open('bag')}>
    <Backpack/>
    {pantry.boost>0 ? <span className="buff">{clock(pantry.boost)}</span> : n>0 && <span>{n}</span>}
  </button>
}

export function Offer({vendor}:{vendor:typeof vendors[number]}) {
  const {pantry,purchase,open}=useGame()
  const [bought,setBought]=useState(0)
  const {dish,role}=vendor
  const price=itemPrices[role]
  const full=itemCount(pantry)>=capacity
  const short=pantry.coins<price
  const reason=full ? 'Túi đã đầy' : short ? 'Thiếu '+(price-pantry.coins)+' xu' : ''
  const status=bought ? 'Đã mua '+bought+' phần'+(reason?' · '+reason:'') : reason || 'Đã ghi vào sổ tay'
  return <>
    <div className="vendor-offer">
      <div className="offer-dish"><FoodArt role={role}/></div>
      <div>
        <b>{dish}</b>
        <small>Chạy nhanh thêm {itemSeconds[role]} giây</small>
        <div className="offer-info" role="status">
          {bought ? <ShoppingBasket size={15}/> : reason ? <Backpack size={15}/> : <BookOpenCheck size={15}/>}
          {status}
        </div>
      </div>
      <button className="purchase" disabled={short||full} onClick={()=>{
        if (purchase()) setBought(n=>n+1)
      }}><ShoppingBasket size={17}/>Mua · {price} xu</button>
    </div>
    <div className="wallet">
      <span><Coins size={17}/>{pantry.coins} xu</span>
      <button onClick={()=>open('bag')}><Backpack size={16}/>Túi đồ · {itemCount(pantry)}/{capacity}</button>
      <button onClick={()=>open(null)}>Chào tạm biệt</button>
    </div>
  </>
}

export function Bag() {
  const {pantry,eat,open,navigate}=useGame()
  const [message,announce]=useState('')
  const {items,coins,boost}=pantry
  const n=itemCount(pantry)
  const here=inMarket(location)
  return <>
    <div className="bag-top">
      <Backpack size={25}/><h2 id="title">Túi đồ</h2>
      <span>{n}/{capacity} phần</span>
      <strong><Coins size={18}/>{coins} xu</strong>
      <button className="close" aria-label="Đóng" onClick={()=>open(null)}><X size={22}/></button>
    </div>
    <div className="bag-body">
      <div className="boost-line">
        <Footprints size={22}/><strong>Chạy nhanh hơn 20%</strong>
        <span className="boost-track"><i style={{width:100*boost/maxBoost+'%'}}/></span>
        <b>{clock(boost)} / {clock(maxBoost)}</b>
      </div>
      <p className="bag-message" role="status">{message || (n===0 ? 'Tự nấu ở bếp hoặc mua quà ở chợ quê.' :
        'Ăn một phần để lấy sức. Thời gian chỉ giảm khi chạy.')}</p>
      <div className="bag-items">
        {vendors.map(({role,dish,name})=>{
          const quantity=items[role]
          const duration=itemSeconds[role]
          const overflow=boost+duration>maxBoost
          return <article className={'bag-card '+role} key={role}>
            <div className="food-art"><FoodArt role={role}/></div>
            <div className="food-info">
              <h3>{dish}</h3>
              <small>{name} · {itemPrices[role]} xu</small>
              <span>{quantity} phần · +{duration} giây</span>
            </div>
            <button className="consume" disabled={!quantity || overflow} aria-label={'Ăn '+dish} onClick={()=>{
              if (eat(role)) announce('Đã ăn '+dish.toLocaleLowerCase('vi')+'. Thêm '+duration+' giây chạy nhanh.')
            }}>{!quantity?'Hết':overflow?'Đã no':'Ăn'}</button>
          </article>
        })}
      </div>
      <div className="bag-bottom">
        <small>Kỷ vật +{keepsakeBonus} xu · Trang nhật ký +{pageBonus} xu · Đua bò về nhất +{raceBonus} xu</small>
        <button data-wardrobe onClick={()=>open('wardrobe')}><Shirt size={17}/>Tủ đồ</button>
        <button className="bag-garden" onClick={()=>open('kitchen')}><Sprout size={17}/>Vườn và bếp</button>
        <button onClick={()=>here?open(null):navigate(placeById.market,true)}>
          <Store size={17}/>{here?'Về lại chợ':'Ghé chợ quê'}
        </button>
      </div>
    </div>
  </>
}
