import { useState } from 'react'
import {
  ArrowRight, Bird, Check, ChevronLeft, Coins, Droplets, Footprints, Hammer, House, MapPin,
  ShoppingBasket, Sprout, Store, Wheat, X, PawPrint,
} from 'lucide-react'
import { calendar } from './calendar'
import { location, useGame } from './game'
import { marketOpen } from './village'
import { farmAt, farmPlaces, type FarmStop } from './homestead'
import {
  goods, growthStage, growTime, henPrice, houses, layingTime, maximum, names, prices, quantity,
  waterBonus, type Farm, type FarmAction, type Good,
} from './farm'
import { FarmArt } from './FarmArt'
import { DogArt, PetCare } from './PetCare'
import { IngredientArt } from './IngredientArt'
import './farm.css'

const houseArt=['house1','house2','house3'] as const
const cropArt=['seed','sprout','green','corn'] as const
const icons={home:House,field:Sprout,coop:Bird,trade:Store,dog:PawPrint}
type Act=(action:FarmAction,message:string)=>void

export function farmTip(f:Farm,key:FarmStop) {
  if (key==='home') return houses[f.level-1].name
  if (key==='dog') return f.dog ? f.dog.name+' · '+(f.dog.fed?'Đã ăn no':'Đang chờ bạn') : 'Đón cún về nhà'
  if (key==='trade') return marketOpen(calendar.hour)?'Mở đến 18:00':'Mở lại lúc 05:00'
  if (key==='coop') return f.nest ? f.nest+' trứng chờ nhặt' : f.feed ? 'Gà đẻ sau '+f.feed+' giây' : f.hens+' gà mái · Chờ ăn'
  const ready=f.plots.filter(p=>p?.left===0).length
  if (ready) return ready+' luống đã chín'
  const growing=f.plots.flatMap(p=>p?[p.left]:[])
  return growing.length?'Còn '+Math.min(...growing)+' giây':'3 luống đất trống'
}

export function FarmPrompt() {
  const {nearby,interact,farm,open}=useGame()
  const site=farmPlaces.find(s=>s.id===nearby)
  if (!site) return null
  const Icon=icons[site.key]
  if (site.key==='home') return <div className="interaction house-actions">
    <button className="farm-action" onClick={interact}><kbd>F</kbd><House size={18}/>Vào nhà</button>
    <button className="upgrade-house" onClick={()=>open('work')}><kbd>U</kbd><Hammer size={17}/>
      {farm.level===houses.length?'Cấp nhà':'Nâng cấp'}
    </button>
  </div>
  return <button className="interaction farm-action" onClick={interact}>
    <kbd>F</kbd><Icon size={19}/>{site.alias}
  </button>
}

function Stock() {
  const store=useGame(s=>s.farm.store)
  return <div className="farm-stock" aria-label="Kho nhà">
    {(['seed','corn','egg'] as const).map(k=><span key={k}>
      <FarmArt kind={k}/>{k==='seed'?'Hạt':names[k]} <b>{store[k]}/{maximum(k)}</b>
    </span>)}
  </div>
}

function Destinations() {
  const {farm,navigate}=useGame()
  const [travel,setTravel]=useState(true)
  const art={home:houseArt[farm.level-1],field:'corn',coop:'hen',trade:'basket'} as const
  return <>
    <div className="farm-switch">
      <button aria-pressed={travel} onClick={()=>setTravel(true)}><MapPin/>Đến ngay</button>
      <button aria-pressed={!travel} onClick={()=>setTravel(false)}><Footprints/>Dẫn đường</button>
    </div>
    <div className="farm-locations">
      {farmPlaces.map(site=><button key={site.key} data-farm={site.key} onClick={()=>navigate(site,travel)}>
        <span className="farm-art">{site.key==='dog'?<DogArt/>:<FarmArt kind={art[site.key]}/>}</span>
        <span><strong>{site.key==='home'?'Nhà cấp '+farm.level:site.name}</strong>
          <small>{farmTip(farm,site.key)}</small>
        </span>
        <ArrowRight size={17}/>
      </button>)}
    </div>
    <Stock/>
    <small className="farm-note">{travel?'Chọn một nơi rồi nhấn F hoặc chạm nút hiện khi đến.':'Chọn đích và theo vạch vàng trên bản đồ nhỏ.'}</small>
  </>
}

function Renovate({act}:{act:Act}) {
  const {farm:{level},pantry:{coins}}=useGame()
  const current=houses[level-1], next=houses[level]
  const price=current.upgrade
  return <section className="farm-feature">
    <div className="farm-picture"><FarmArt kind={houseArt[level-1]}/></div>
    <div>
      <b>Cấp {level} / {houses.length}</b>
      <h3>{current.name}</h3>
      <small>Mỗi luống cho {level+1} bắp. Chuồng nuôi được {level} gà mái.</small>
      {next ? <>
        <p>{next.name} cho thêm 1 bắp mỗi luống và chỗ nuôi thêm 1 con gà.</p>
        <button className="farm-do" data-act="upgrade" disabled={coins<price}
          onClick={()=>act({type:'upgrade'},'Đã lên cấp '+(level+1)+'. Ra sân ngắm nhà mới nhé!')}>
          <Hammer size={16}/>Nâng cấp · {price} xu
        </button>
        {coins<price && <small className="farm-short">Còn thiếu {price-coins} xu. Mang nông sản ra chợ bán nhé!</small>}
      </> : <p className="farm-complete"><Check size={18}/>Đã đạt cấp cao nhất</p>}
    </div>
  </section>
}

function Plots({act}:{act:Act}) {
  const {store,plots,level}=useGame(s=>s.farm)
  const space=maximum('corn')-store.corn
  const full=space<level+1 && plots.some(p=>p?.left===0)
  return <>
    <div className="plots">
      {plots.map((plot,index)=>{
        const type=!plot?'sow':plot.left?'water':'pick'
        const water=type==='water'
        const blocked=!plot?!store.seed:water?plot.watered:full
        const label=!plot?'Gieo hạt':water?(plot.watered?'Đã tưới':'Tưới nước'):'Thu hoạch'
        const info=!plot?'Đất trống':plot.left?'Còn '+plot.left+' giây':'Chín · '+(level+1)+' bắp'
        const result=!plot?'Đã gieo một hạt.':water?'Đã tưới nước.':'Đã cất '+(level+1)+' bắp vào kho.'
        return <article key={index} className={type==='pick'?'ripe':''}>
          <h3>Luống {index+1}</h3>
          <div className="farm-art"><FarmArt kind={cropArt[growthStage(plot)]}/></div>
          <small>{info}</small>
          <progress value={plot?growTime-plot.left:0} max={growTime} aria-label={'Luống '+(index+1)}/>
          <button className="farm-do" data-act={type} data-plot={index} disabled={blocked}
            onClick={()=>act({type,index},'Luống '+(index+1)+' · '+result)}>
            {water?<Droplets/>:plot?<Wheat/>:<Sprout/>}{label}
          </button>
        </article>
      })}
    </div>
    <Stock/>
    <small className="farm-note">{full?'Kho chưa đủ chỗ cho cả luống. Hãy bán bắp hoặc cho gà ăn.'
      :!store.seed && plots.includes(null)?'Hết hạt giống. Mua thêm tại quầy nông sản.'
      :'Bắp chín sau '+growTime+' giây chơi. Tưới một lần để rút ngắn '+waterBonus+' giây.'}</small>
  </>
}

function Coop({act}:{act:Act}) {
  const {farm,pantry}=useGame()
  const {hens,nest,feed,store,level}=farm
  const take=Math.min(nest,maximum('egg')-store.egg)
  const help=nest ? take?'Nhặt trứng trước khi cho ăn tiếp.':'Kho trứng đầy. Đến quầy nông sản để bán trứng.'
    :feed?'Ra sân để tiếp tục chờ gà đẻ.':!store.corn?'Hết bắp. Thu hoạch ngoài luống hoặc mua ở chợ.'
      :'Một bắp cho cả đàn. Sau '+layingTime+' giây chơi, mỗi gà mái đẻ một trứng.'
  return <>
    <section className="farm-feature">
      <div className="farm-picture"><FarmArt kind={nest?'egg':'hen'}/></div>
      <div>
        <b>{hens}/{level} gà mái</b>
        <h3>{nest?nest+' trứng trong ổ':feed?'Còn '+feed+' giây':'Gà đang chờ ăn'}</h3>
        <small>{help}</small>
        <div className="coop-actions">
          {nest ? <button className="farm-do" data-act="collect" disabled={!take}
            onClick={()=>act({type:'collect'},'Đã nhặt '+take+' trứng.')}>Nhặt trứng</button>
            : <button className="farm-do" data-act="feed" disabled={!store.corn || !!feed}
              onClick={()=>act({type:'feed'},'Đã cho cả đàn ăn một bắp.')}>{feed?'Đã cho ăn':'Cho ăn · 1 bắp'}</button>}
          {hens<level && <button className="farm-do extra" data-act="hen" disabled={pantry.coins<henPrice || !!feed}
            onClick={()=>act({type:'hen'},'Đã đón thêm một gà mái.')}>Mua gà · {henPrice} xu</button>}
        </div>
        {hens===level && level<houses.length && <small>Nâng cấp nhà để nuôi thêm gà.</small>}
      </div>
    </section>
    <Stock/>
  </>
}

function Trade({act}:{act:Act}) {
  const s=useGame()
  const [side,select]=useState<'sell'|'buy'>('sell')
  if (!marketOpen(calendar.hour)) return <section className="farm-feature">
    <div className="farm-picture"><FarmArt kind="basket"/></div>
    <div><h3>Chợ đã nghỉ</h3><small>Quầy nông sản mở từ 05:00 đến trước 18:00.</small>
      <button className="farm-do" onClick={()=>s.open('activities')}>Đổi giờ</button></div>
  </section>
  const buying=side==='buy'
  function row(k:Good) {
    const price=prices[k][side]
    if (!price) return null
    const n=quantity(s,k)
    const short=buying?s.pantry.coins<price:!n
    const full=buying && n>=maximum(k)
    const label=full?'Đã đầy':(buying?'Mua':'Bán')+' · '+price+' xu'
    const result='Đã '+(buying?'mua':'bán')+' 1 '+names[k].toLocaleLowerCase('vi')+' · '+(buying?'−':'+')+price+' xu'
    return <article key={k}>
      <span className="farm-art">{k==='seed'||k==='corn'||k==='egg'?<FarmArt kind={k}/>:<IngredientArt kind={k}/>}</span>
      <div><strong>{names[k]}</strong><small>Có {n}/{maximum(k)}</small></div>
      <button className="farm-do" data-good={k} disabled={short || full} aria-label={(buying?'Mua ':'Bán ')+names[k]+' giá '+price+' xu'}
        onClick={()=>act({type:side,good:k},result)}>{label}</button>
    </article>
  }
  return <>
    <div className="farm-switch">
      <button aria-pressed={!buying} onClick={()=>select('sell')}><Store/>Bán hàng</button>
      <button aria-pressed={buying} onClick={()=>select('buy')}><ShoppingBasket/>Mua hàng</button>
    </div>
    <div className="produce">{goods.map(row)}
      <small>{buying?'Một hạt giống cho một luống bắp.':'Mỗi lần bán một phần. Bắp cũng dùng để nuôi gà.'}</small>
    </div>
  </>
}

export function FarmPanel() {
  const {panel,pantry,open,manage,notice}=useGame()
  const site=panel==='work'?farmAt(location):undefined
  const [message,say]=useState(notice)
  const act:Act=(action,text)=>say(manage(action,text)?text:'Chưa thể thực hiện thao tác này.')
  const section=site?.key
  const hint=section==='dog'?'Chăm sóc và chơi cùng cún để thân thiết hơn.':section==='trade'?'Chợ mở từ 05:00 đến trước 18:00.':section==='home'?'Bán nông sản để dành xu sửa nhà.':'Ra sân để thời gian trôi tiếp.'
  return <>
    <div className="farm-top">
      {site?<button aria-label="Về bảng Nhà mình" className="farm-back" onClick={()=>open('farm')}><ChevronLeft/></button>:<House/>}
      <h2 id="title">{site?.name ?? 'Nhà mình'}</h2>
      <strong><Coins size={18}/>{pantry.coins} xu</strong>
      <button aria-label="Đóng" className="close" onClick={()=>open(null)}><X size={21}/></button>
    </div>
    <div className="farm-body">
      {!site?<Destinations/>:section==='home'?<Renovate act={act}/>:section==='field'?<Plots act={act}/>
        :section==='dog'?<PetCare act={act}/>:section==='coop'?<Coop act={act}/>:<Trade act={act}/>}
      {site && <div className="farm-return">
        <span role="status">{message || hint}</span>
        <button onClick={()=>open(null)}>{section==='trade'?'Rời quầy':'Ra sân'}<ArrowRight size={16}/></button>
      </div>}
    </div>
  </>
}
