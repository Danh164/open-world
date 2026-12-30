import { RoomHUD } from './RoomHUD'
import { Wardrobe } from './Wardrobe'
import { ChoreBar } from './ChoreBar'
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowUp, BookMarked, BookOpen, Check, ChevronLeft, Footprints, Map as MapIcon, MapPin, Mouse, Pause, Play, RotateCcw,
  Compass as Explore, CircleStop, Sofa, Zap, Settings2, Volume2, VolumeX, Waves, X,
} from 'lucide-react'
import { Activities, DayButton, RaceHUD, RaceIntro, RaceOptions, RidingStatus } from './ActivityUI'
import { labels, readings } from './performance'
import { heat, raceLength } from './activities'
import { Encounter, Journal, Prompt } from './Journal'
import { Postcards } from './Album'
import { chapterById, taskName } from './story'
import { connectAudio } from './audio'
import { vendors } from './vendors'
import { FarmPanel, farmTip } from './FarmUI'
import { farmPlaces } from './homestead'
import { Kitchen } from './Kitchen'
import { Fishing } from './Fishing'
import { allSites, limit } from './harvest'
import { poolNames } from './swimming'
import { Bag, BagButton } from './Bag'
import { Atlas, MiniMap } from './Map'
import { placeById } from './trails'
import { autoSave, handleKeys, input, location, turn, useGame, view } from './game'

function Emblem() {
  return <svg viewBox="0 0 76 76" className="emblem" fill="none" aria-hidden="true">
    <circle cx="38" cy="38" r="34.5" fill="#183d33" stroke="#ffe8a1" strokeWidth="1.5" />
    <circle cx="38" cy="38" r="30.5" stroke="#f2cb72" strokeWidth=".8" />
    <g fill="#ffd478">
      <path d="m38 0 4 5-4 5-4-5zM38 66l4 5-4 5-4-5zM0 38l5-4 5 4-5 4zm66 0 5-4 5 4-5 4z"/>
      <circle cx="45" cy="26" r="7"/>
      <path d="m12 47 13-15 3 3 8-13 11 18 5-6 12 14-12-9-4 7-12-16-9 13-3-6zm7 2 17-16-5 11 6-2-2 5zm20-3 1-8 7 9z"/>
      <path d="M17 51q10-4 22-1t20 0q-9 6-21 3t-21-2m6 4q7-2 13 0t15 1q-9 4-16 1t-12-2"/>
    </g>
  </svg>
}

function Diamond({ reached = false }) {
  return <svg className="diamond" viewBox="0 0 40 48" fill="none" aria-hidden="true">
    <path d="M20 1 38 23 20 46 2 23Z" stroke="#ffe6a0" strokeWidth="1.8" fill="#674723" fillOpacity=".55" />
    <path d="M20 6 33 23 20 40 7 23Z" fill="#ffb422" stroke="#fff1a3" strokeWidth="1.5" />
    {reached ? <path d="m13 23 5 5 9-11" stroke="white" strokeWidth="3" /> :
      <path d="m20 9 2 11 8 3-8 3-2 10-2-10-8-3 8-3z" fill="#fffee3" />}
  </svg>
}

const headings = ['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB']
function Compass() {
  const strip = useRef<HTMLDivElement>(null!)
  useEffect(() => {
    let last = NaN, id = 0
    const update = () => {
      if (last !== location.yaw) {
        last = location.yaw
        const angle = (last * 180 / Math.PI % 360 + 360) % 360
        strip.current.style.transform = 'translateX(' + -(angle + 90) * 2.6 + 'px)'
      }
      id = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(id)
  }, [])
  return <div className="compass" aria-label="La bàn">
    <div ref={strip} className="compass-strip">
      {Array.from({length:109}, (_, i) => <span key={i} className={i%9 === 0 ? 'cardinal' : i%3 === 0 ? 'middle' : ''}>
        {i % 9 === 0 && <b>{headings[(i / 9 + 6) % 8]}</b>}
      </span>)}
    </div>
    <i />
  </div>
}

function Look() {
  const drag = useRef<{id:number; x:number; y:number} | null>(null)
  return <div className="look" aria-label="Kéo để xoay góc nhìn"
    onPointerDown={e => {
      if (drag.current !== null) return
      e.currentTarget.setPointerCapture(e.pointerId)
      drag.current = { id:e.pointerId, x:e.clientX, y:e.clientY }
    }}
    onPointerMove={e => {
      const d = drag.current
      if (d && d.id === e.pointerId) {
        const factor = e.pointerType === 'touch' ? 1.4 : 1
        turn((e.clientX - d.x) * factor, (e.clientY - d.y) * factor)
        d.x = e.clientX
        d.y = e.clientY
      }
    }}
    onLostPointerCapture={e => { if (drag.current?.id === e.pointerId) drag.current = null }}
    onWheel={e => { view.distance = Math.min(8.2, Math.max(3.4, view.distance + e.deltaY * 0.005)) }}
    onContextMenu={e => e.preventDefault()} />
}

function TouchControls({stickOnly=false}:{stickOnly?:boolean}) {
  const { running, toggleRun, mode, toggleRide, pool, waterAction } = useGame()
  const thumb = useRef<HTMLSpanElement>(null!)
  const active = useRef<number | null>(null)
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerId !== active.current) return
    const { x, y, width } = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - x - width / 2, dy = e.clientY - y - width / 2
    const limit = width * 0.32
    const distance = Math.max(limit, Math.hypot(dx,dy))
    input.stickX = dx / distance
    input.stickY = dy / distance
    thumb.current.style.transform = 'translate(' + input.stickX * limit + 'px,' + input.stickY * limit + 'px)'
  }
  return <div className="touch">
    <div aria-label="Cần di chuyển" className="stick"
      onPointerDown={e => {
        if (active.current !== null) return
        active.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={move}
      onLostPointerCapture={e => {
        if (active.current !== e.pointerId) return
        active.current = null
        input.stickX = input.stickY = 0
        thumb.current.style.transform = ''
      }}>
      <span ref={thumb} />
    </div>
    {stickOnly?null:mode==='foot' ? <>
    <button className="run" aria-pressed={running}
      onPointerDown={e => { if (e.button === 0) toggleRun() }}
      onClick={e => { if (e.detail === 0) toggleRun() }}>
      {pool?<><Waves/>Bơi nhanh</>:<><Footprints/>Chạy</>}
    </button>
    {pool?<button className="jump to-bank" onClick={waterAction}><Footprints/>Về bờ</button>:
      <button className="jump" onPointerDown={() => { input.jump = true }}><ArrowUp />Nhảy</button>}
    </> : <>
      {mode!=='race' && <button className="run" onClick={toggleRide}>
        <Footprints/>{mode==='bike'?'Xuống xe':'Lên bờ'}
      </button>}
      <button className="jump" onPointerDown={e=>{
        e.currentTarget.setPointerCapture(e.pointerId)
        input.action=true
      }} onLostPointerCapture={()=>{input.action=false}} onPointerUp={()=>{input.action=false}}>
        {mode==='race'?<><Zap/>Tăng tốc</>:<><CircleStop/>{mode==='boat'?'Dừng':'Phanh'}</>}
      </button>
    </>}
  </div>
}

function Keys({ children, name }: { children: ReactNode; name: string }) {
  return <span><span className="keys">{children}</span>{name}</span>
}

function RestButton() {
  const {resting,nearSeat,toggleRest}=useGame()
  return <button className="rest-button" aria-pressed={resting} onClick={toggleRest}
    title={resting?'Đứng dậy (C)':nearSeat?'Ngồi ghế (C)':'Ngồi nghỉ (C)'}>
    {resting?<Footprints/>:<Sofa/>}
    {resting?'Đứng dậy':nearSeat?'Ngồi ghế':'Ngồi'}<kbd>C</kbd>
  </button>
}

function Hints() {
  const {running,mode,pool}=useGame()
  if (mode!=='foot') return <div className="hints">
    <Keys name="Tiến · Lùi"><kbd>W</kbd><kbd>S</kbd></Keys>
    <Keys name="Rẽ"><kbd>A</kbd><kbd>D</kbd></Keys>
    <Keys name={mode==='bike'?'Phanh':'Dừng'}><kbd>Space</kbd></Keys>
    <Keys name={mode==='bike'?'Xuống xe':'Lên bờ'}><kbd>B</kbd></Keys>
  </div>
  return <div className="hints">
    <Keys name={pool?'Bơi':'Di chuyển'}>{['W','A','S','D'].map(letter => <kbd key={letter}>{letter}</kbd>)}</Keys>
    <Keys name={pool?(running?'Bơi chậm':'Bơi nhanh'):running?'Tắt chạy':'Bật chạy'}><kbd className={running ? 'enabled' : ''}>Shift</kbd></Keys>
    {!pool && <Keys name="Nhảy"><kbd>Space</kbd></Keys>}
    <Keys name="Xoay góc nhìn"><Mouse size={20} strokeWidth={1.85} /></Keys>
  </div>
}

function Meter() {
  const [sample,setSample]=useState(()=>({...readings}))
  const quality=useGame(s=>s.quality)
  useEffect(()=>{
    const interval=setInterval(()=>setSample({...readings}),500)
    return ()=>clearInterval(interval)
  },[])
  return <div className="fps-meter" aria-label="Hiệu năng">
    <b className={sample.fps && sample.fps<30?'slow':''}>{sample.fps||'…'} FPS</b>
    {sample.ms>0 && <span>{sample.ms} ms</span>}<span>{labels[quality]}</span>
  </div>
}

export function Hud() {
  const { ready, reached, panel, open, showKeys, target, area, tracked, pages, met, nearby, mode, meter, harvest, farm, fishing, stopFishing, room, resting, chore, pool, dock, waterAction, swimming, running } = useGame()
  useEffect(handleKeys, [])
  useEffect(connectAudio, [])
  useEffect(autoSave, [])
  if (!ready) return null
  if (chore) return <ChoreBar job={chore}/>
  if (panel==='wardrobe') return <Wardrobe/>
  if (room) return <RoomHUD>{room==='walk' && <TouchControls stickOnly/>}</RoomHUD>
  if (panel) return <Menu />
  if (mode==='race') return <main className="hud racing">{meter && <Meter/>}<RaceHUD/><TouchControls/></main>
  const field=target.kind==='farm' ? farmPlaces.find(site=>site.id===target.id) : undefined
  const garden=target.kind==='garden' ? allSites.find(site=>site.id===target.id) : undefined
  const gardenTip=garden && garden.key!=='stove' && harvest.stock[garden.key]>0
    ? 'Trong giỏ · '+harvest.stock[garden.key]+'/'+limit : target.alias
  const market=target.kind==='market'
  const chatted=market ? vendors.filter(v=>met.includes(v.role)).length : 0
  const marketTip=nearby==='market-closed' ? 'Chợ mở lại lúc 05:00'
    : chatted===vendors.length ? 'Đã gặp đủ người bán' : 'Đến sát sạp để trò chuyện'
  const objective=field?.key==='trade' ? '05:00 – 18:00' : field ? farmTip(farm,field.key) : garden ? gardenTip : tracked ? taskName(target.id) : market && reached ? marketTip
    : reached ? 'Đã đến nơi' : target.alias
  return <main className={fishing?'hud by-pond':'hud'}>
    <Look />
    <header>
      <Emblem />
      <div><h1>Thất Sơn Huyền Bí</h1>
        <div className="place"><MapPin size={16} strokeWidth={2.2} /> {placeById[area].name} <em /> An Giang</div>
      </div>
    </header>
    <Compass />
    <nav aria-label="Trò chơi">
      <button className="icon atlas-icon" aria-label="Bản đồ Thất Sơn" title="Bản đồ Thất Sơn (M)" onClick={() => open('map')}><MapIcon /></button>
      <BagButton/>
      <button className="icon" aria-label="Sổ tay khám phá" title="Sổ tay khám phá (J)" onClick={() => open('journal')}><BookMarked /></button>
      <button className="icon settings" aria-label="Cài đặt" title="Cài đặt" onClick={() => open('settings')}><Settings2 /></button>
      <button className="icon" aria-label="Tạm dừng" title="Tạm dừng (Esc)" onClick={() => open('pause')}><Pause fill="currentColor" size={20} /></button>
    </nav>
    <DayButton/>
    {meter && <Meter/>}
    {fishing ? <Fishing phase={fishing} count={harvest.stock.fish} limit={limit} onClose={stopFishing}/> : mode!=='foot'?<RidingStatus/>:pool?
      <div className="objective aboard swim-status" data-swimming={swimming} role="status">
        <Waves size={26} color="var(--gold)"/><div><h2>{poolNames[pool]}</h2>
          <p>{!swimming?'Lội nước':running?'Bơi nhanh':'Đang bơi'}</p>
        </div>
      </div>:<button className="objective" onClick={()=>open(field?'farm':garden?'kitchen':'journal')} title={field?'Nhà mình (N)':garden?'Vườn và bếp (G)':'Nhật ký nhiệm vụ (J)'}>
      <Diamond reached={reached} />
      <div>
        <h2>{tracked ? chapterById[tracked].title : target.name}</h2>
        <p>{objective}</p>
        <div className="progress-pages"><BookOpen size={13}/> {field ? 'Nhà cấp '+farm.level+' · '+farm.store.corn+' bắp' : garden ? 'Đã nấu '+harvest.cooked.length+'/'+vendors.length+' món' : market ? chatted+'/'+vendors.length+' người bán' : pages.length+'/7 trang'} <kbd>{field?'N':garden?'G':'J'}</kbd></div>
      </div>
    </button>}
    {!fishing && !resting && <Prompt/>}
    {!fishing && mode==='foot' && !pool && <RestButton/>}
    {!resting && !fishing && (dock || mode==='boat') && <button className={'rest-button enter-water'+(dock?' from-deck':'')} onClick={waterAction}>
      <Waves/>Xuống nước<kbd>X</kbd>
    </button>}
    {pool && <button className="rest-button leave-water" onClick={waterAction}><Footprints/>Về bờ<kbd>X</kbd></button>}
    {!fishing && !resting && mode!=='boat' && !reached && <div id="destination"><Diamond /><span /></div>}
    <MiniMap />
    {!fishing && !resting && showKeys && <Hints />}
    {!fishing && <TouchControls stickOnly={resting}/>}
  </main>
}

const titles = {
  bag:'Túi đồ',
  activities:'Hoạt động và thời tiết',raceIntro:'Đua bò Bảy Núi',result:'Kết quả cuộc đua',
  pause: 'Tạm dừng', guide: 'Sổ hướng dẫn', settings: 'Cài đặt', map: 'Bản đồ Thất Sơn', arrived: 'Điểm ngắm cảnh', reset:'Chơi lại từ đầu?',
}
function Menu() {
  const { panel, open, restart, preset, setQuality, meter, setMeter, showKeys, volume, muted, setVolume, saving, newGame, mode } = useGame()
  const dialog = useRef<HTMLDialogElement>(null!)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  if (!panel || panel==='wardrobe') return null
  return <dialog ref={dialog} className={'panel ' + panel} aria-labelledby="title" onCancel={e => e.preventDefault()}
    onClick={e => { if (e.target === e.currentTarget) open(null) }}>
    {panel==='farm' || panel==='work' ? <FarmPanel key={panel}/>
      : panel==='postcards' ? <Postcards/>
      : panel==='kitchen' ? <Kitchen/> : panel==='map' ? <Atlas /> : panel==='bag' ? <Bag/> : panel==='journal'? <Journal/> : panel==='encounter'? <Encounter/> : <div className="paper">
      {panel !== 'pause' && panel !== 'arrived' && panel!=='result' &&
        <button className="back" aria-label="Quay lại" onClick={() => open(panel==='raceIntro'?'activities':'pause')}><ChevronLeft /></button>}
      <button className="close" aria-label="Đóng" onClick={() => open(null)}><X /></button>
      <div className="book-title">Thất Sơn Huyền Bí</div>
      <h2 id="title">{panel==='result' && heat.rival<raceLength?'Bạn về nhất!':titles[panel]}</h2>
      <div className="divider"><em /></div>
      {panel==='activities' && <Activities/>}
      {panel==='raceIntro' && <RaceIntro/>}
      {panel==='result' && <div className="menu-items"><RaceOptions result/></div>}
      {panel === 'pause' && <div className="menu-items">
        <button className="primary" onClick={() => open(null)}><Play fill="currentColor" /> Tiếp tục</button>
        {mode==='race'?<RaceOptions/>:<>
        <button onClick={() => open('activities')}><Explore/>Hoạt động và thời tiết</button>
        <button onClick={() => open('map')}><MapPin />Bản đồ Thất Sơn</button>
        <button onClick={() => open('journal')}><BookMarked />Sổ tay khám phá</button>
        <button onClick={() => open('guide')}><BookOpen />Sổ hướng dẫn</button>
        <button onClick={() => open('settings')}><Settings2 />Cài đặt</button>
        <button onClick={restart}><RotateCcw />Về đầu đường mòn</button>
        <small className="save-status">{saving?'Tự động lưu trên trình duyệt này':'Không thể lưu. Tiến trình chỉ giữ trong phiên này.'}</small>
        <button className="erase" onClick={()=>open('reset')}>Chơi lại từ đầu</button>
        </>}
      </div>}
      {panel === 'reset' && <>
        <p>Chơi lại sẽ xóa các trang nhật ký, kỷ vật, ghi chép, bưu thiếp, xu, đồ ăn, nguyên liệu, các món đã nấu, nhà, nội thất, cây trồng, gà, kho nông sản, kỷ lục đua bò, thời gian và vị trí đã lưu trên trình duyệt này. Cài đặt đồ họa và âm thanh vẫn được giữ.</p>
        <button className="primary" onClick={()=>open('pause')}>Giữ hành trình hiện tại</button>
        <button className="text-action erase" onClick={newGame}>Xóa tiến trình và chơi lại</button>
      </>}
      {panel === 'guide' && <>
        <p>Tôi về An Giang với cuốn nhật ký thiếu trang của ông nội. Thầy An ở đầu đường lên núi Cấm có thể giúp tôi tìm trang đầu tiên.</p>
        <p>Đến gần một người rồi nhấn F hoặc chạm Trò chuyện. Nhấn 1, 2 hoặc chạm vào câu muốn hỏi. Bạn có thể đọc lại lời kể trong Sổ tay → Chuyện kể.</p>
        <p>Nhấn P hoặc mở Sổ tay → Bưu thiếp. Chọn một người để tìm món quà rồi ghé thăm họ. Khi trò chuyện, chọn Tặng quà và xác nhận. Chạm vào bưu thiếp để lật xem lời ông. Mỗi người giữ một tấm, bạn có thể sưu tập theo thứ tự tùy thích.</p>
        <p>Nhấn V rồi chọn Ghé chợ quê. Từ 05:00 đến 18:00, đi bộ đến sát từng sạp để hỏi chuyện hoặc mua món ăn.</p>
        <p>Đi bộ ngoài trời, nhấn C hoặc chọn Ngồi để nghỉ. Đến gần ghế gỗ ở điểm ngắm cảnh núi Cấm hay ghế đẩu ngoài hiên và hai bên sạp chợ để ngồi ghế. Nhấn C lần nữa hoặc di chuyển để đứng dậy.</p>
        <p>Đi từ bờ xuống nước để lội và tự chuyển sang bơi khi đủ sâu. Trên cầu gỗ Trà Sư, cầu câu cá hoặc xuồng, nhấn X hoặc chọn Xuống nước. Dùng cần cảm ứng hoặc W A S D để bơi, nhấn Shift để đổi tốc độ. Bơi vào chỗ cạn để lên bờ hoặc nhấn X để về bờ ngay.</p>
        <p>Nhấn N hoặc chọn Nhà mình trong Hoạt động. Trước hiên, nhấn F để vào nhà hoặc U để nâng cấp. Trong nhà, kéo chuột, vuốt hoặc giữ Q/E để nhìn quanh. Nhấn Z để đổi khoảng cách. Chạm ghế hoặc mép giường để ngồi. Nhấn C hoặc nhấn nhanh E để ngồi vào chỗ gần nhất hoặc đứng dậy.</p>
        <p>Nhấn T hoặc chọn Trang trí để nhìn cả phòng từ trên cao, kê đồ và đổi màu nhà. Chọn Xong để trở về góc nhìn sau nhân vật. Nhấn F để ra sân.</p>
        <p>Chọn Nhà cún trong bảng Nhà mình, tới sân và nhấn F để nhận nuôi. Đặt tên rồi cho cún ăn, xoa đầu hoặc ném bóng. Mỗi bữa cách nhau một phút chơi.</p>
        <p>Nhấn L, mở Tủ đồ trong túi hoặc chạm vào tủ áo trong nhà. Chọn áo, quần, khăn, nón và ba lô. Kéo nhân vật để xem các phía, rồi chọn Mặc bộ này để lưu.</p>
        <p>Đến luống bắp, nhấn F để gieo và tưới. Khi nhân vật đang làm việc, chọn Bỏ qua để nhận kết quả ngay. Cho gà ăn bắp, nhặt trứng rồi đem bán ở quầy nông sản dưới biển Chợ quê. Dùng xu nâng cấp nhà để hái thêm bắp và nuôi thêm gà. Đóng bảng để cây và gà tiếp tục lớn.</p>
        <p>Nhấn G hoặc mở Vườn và bếp trong ba lô. Chọn nguyên liệu để đến vườn hoặc ao. Nhấn F để thu hoạch hoặc câu cá. Tại ao, nhấn F để thả câu. Chờ phao chìm hẳn rồi nhấn Space hoặc chạm Giật cần. Giữ để thu dây, nhả khi dây căng, kéo tiếp khi lực giảm. Nhấn Esc hoặc chạm Cất cần để dừng. Chọn Đến bếp và nhấn F để nấu.</p>
        <p>Nhặt kỷ vật, mở trang nhật ký hoặc về nhất cuộc đua để nhận xu mua đồ ăn. Nhấn I hoặc chạm ba lô để mở túi đồ. Ăn một phần giúp chạy nhanh hơn 20%. Thời gian chỉ giảm khi bạn chạy.</p>
        <p>Mở bản đồ tròn, chọn Bảy núi hoặc Cảnh quan rồi chọn một địa danh. Dùng Đặt đích để đi theo vạch vàng hoặc Đến gần để chuyển nhanh đến đầu lối tham quan.</p>
        <p>Nhấn vào tên nhiệm vụ để mở sổ tay. Tìm hai kỷ vật trên mỗi núi rồi giải câu đố ở đỉnh. Các trang có thể tìm theo thứ tự bất kỳ.</p>
        <p>Nhấn đồng hồ để chọn xe máy, chèo xuồng, đua bò hoặc đổi giờ, mùa và thời tiết. Mỗi ngày dài 12 phút, mùa đổi lúc nửa đêm. Lên bờ hay xuống xe trước khi trò chuyện và tìm kỷ vật.</p>
        <dl className="controls">
          <dt>Hoạt động · Thời tiết</dt><dd>V</dd>
          <dt>Lên, xuống xe · Lên bờ</dt><dd>B</dd>
          <dt>Lái · Phanh</dt><dd>W A S D · Space</dd>
          <dt>Tương tác · Sổ tay</dt><dd>F · J</dd>
          <dt>Chọn câu hỏi</dt><dd>1 hoặc 2</dd>
          <dt>Bưu thiếp của ông</dt><dd>P</dd>
          <dt>Nhà mình · Nông sản</dt><dd>N</dd>
          <dt>Tủ đồ</dt><dd>L</dd>
          <dt>Túi đồ · Vườn và bếp</dt><dd>I · G</dd>
          <dt>Di chuyển</dt><dd>W A S D hoặc phím mũi tên</dd>
          <dt>Bật/tắt chạy</dt><dd>Nhấn Shift một lần</dd>
          <dt>Nhảy</dt><dd>Space</dd>
          <dt>Xoay · Thu phóng</dt><dd>Kéo chuột hoặc Q/E · Lăn chuột</dd>
          <dt>Bản đồ · Hướng dẫn</dt><dd>M · H</dd>
          <dt>Tạm dừng · Ẩn phím</dt><dd>Esc · K</dd>
          <dt>Về đầu đường mòn</dt><dd>R</dd>
        </dl>
        <p className="touch-guide">Chạm nút hiện ra khi đến gần để trò chuyện, nhặt kỷ vật hoặc mở trang giấy. Kéo cần trái để di chuyển. Chạm Chạy một lần để bật, chạm lại để đi bộ. Chạm Nhảy để bật lên. Vuốt vùng trống để xoay góc nhìn.</p>
        <small>Nhân vật và câu chuyện là hư cấu. Địa hình và kiến trúc đã được cách điệu. Hãy tôn trọng bà con Khmer, Kinh, Chăm, Hoa và giữ yên tĩnh ở nơi thờ tự.</small>
      </>}
      {panel === 'settings' && <>
        <section className="graphics-config">
        <h3>Chất lượng đồ họa</h3>
        <div className="quality profiles">
          {(['auto','low','medium','high'] as const).map(key=><button key={key} aria-pressed={preset === key}
            onClick={() => setQuality(key)}>{preset===key && <Check size={15}/>}{labels[key]}</button>)}
        </div>
        <p>{preset==='auto' ? 'Tự điều chỉnh bóng đổ, tầm nhìn và độ phân giải để hướng tới 30 FPS.'
          : preset==='low' ? 'Tắt bóng động, giảm mật độ cỏ, tầm nhìn và độ phân giải.'
          : preset==='medium' ? 'Bóng động và cỏ ở cự ly gần, phù hợp với màn hình nhỏ.'
          : 'Bóng động sắc nét, thảm cỏ xa hơn và độ phân giải cao.'}</p>
        <label className="meter-choice"><input type="checkbox" checked={meter}
          onChange={e=>setMeter(e.currentTarget.checked)}/> Hiện FPS khi chơi</label>
        </section>
        <section className="audio-config">
        <h3>Âm thanh</h3>
        <div className="sound-control">
          <button aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} onClick={() => setVolume(muted ? volume : 0)}>
            {muted ? <VolumeX size={21}/> : <Volume2 size={21}/>}
          </button>
          <input aria-label="Âm lượng" type="range" min="0" max="100" value={muted ? 0 : volume}
            onChange={e => setVolume(e.currentTarget.valueAsNumber)} />
          <output>{muted ? 0 : volume}%</output>
        </div>
        <label className="hint-choice"><input type="checkbox" checked={showKeys}
          onChange={() => useGame.setState({ showKeys: !showKeys })} /> Hiện phím điều khiển</label>
        </section>
      </>}
      {panel === 'arrived' && <>
        <p>Tôi đã tới nơi ông kể. Nhìn xuống con đường nhỏ quanh co giữa những tán thốt nốt, tôi chợt nhớ những buổi chiều ông chở tôi về nhà.</p>
        <p>Từ chiếc ghế gỗ bên đường, tôi nhìn thấy tháp chùa thấp thoáng trên cao. Đi tiếp thôi.</p>
      </>}
      {['settings','guide','arrived'].includes(panel) && <button className="primary" onClick={() => open(null)}>Tiếp tục khám phá</button>}
    </div>}
  </dialog>
}
