import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import {
  ArrowUp, BookOpen, Check, ChevronLeft, Footprints, Map as MapIcon, MapPin, Mouse, Pause, Play, RotateCcw,
  Settings2, Volume2, VolumeX, X,
} from 'lucide-react'
import { connectAudio } from './audio'
import { Atlas, MiniMap } from './Map'
import { placeById } from './trails'
import { handleKeys, input, location, turn, useGame, view } from './game'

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

function TouchControls() {
  const { running, toggleRun } = useGame()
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
    <button className="run" aria-pressed={running}
      onPointerDown={e => { if (e.button === 0) toggleRun() }}
      onClick={e => { if (e.detail === 0) toggleRun() }}>
      <Footprints />Chạy
    </button>
    <button className="jump" onPointerDown={() => { input.jump = true }}><ArrowUp />Nhảy</button>
  </div>
}

function Keys({ children, name }: { children: ReactNode; name: string }) {
  return <span><span className="keys">{children}</span>{name}</span>
}

function Hints() {
  const running = useGame(s => s.running)
  return <div className="hints">
    <Keys name="Di chuyển">{['W','A','S','D'].map(letter => <kbd key={letter}>{letter}</kbd>)}</Keys>
    <Keys name={running ? 'Tắt chạy' : 'Bật chạy'}><kbd className={running ? 'enabled' : ''}>Shift</kbd></Keys>
    <Keys name="Nhảy"><kbd>Space</kbd></Keys>
    <Keys name="Xoay góc nhìn"><Mouse size={20} strokeWidth={1.85} /></Keys>
  </div>
}

export function Hud() {
  const { ready, reached, panel, open, showKeys, target, area } = useGame()
  useEffect(handleKeys, [])
  useEffect(connectAudio, [])
  if (!ready) return null
  if (panel) return <Menu />
  return <main className="hud">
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
      <button className="icon" aria-label="Sổ hướng dẫn" title="Sổ hướng dẫn (H)" onClick={() => open('guide')}><BookOpen /></button>
      <button className="icon settings" aria-label="Cài đặt" title="Cài đặt" onClick={() => open('settings')}><Settings2 /></button>
      <button className="icon" aria-label="Tạm dừng" title="Tạm dừng (Esc)" onClick={() => open('pause')}><Pause fill="currentColor" size={20} /></button>
    </nav>
    <section className="objective">
      <Diamond reached={reached} />
      <div>
        <h2>{target.id==='view' ? 'Dấu chân ông nội' : target.name}</h2>
        <p>{reached ? (target.id==='view'?'Đã đến điểm ngắm cảnh':'Đã đến nơi') : (target.id==='view'?'Đến điểm ngắm cảnh':target.alias)}</p>
      </div>
    </section>
    {!reached && <div id="destination"><Diamond /><span /></div>}
    <MiniMap />
    {showKeys && <Hints />}
    <TouchControls />
  </main>
}

const titles = {
  pause: 'Tạm dừng', guide: 'Sổ hướng dẫn', settings: 'Cài đặt', map: 'Bản đồ Thất Sơn', arrived: 'Điểm ngắm cảnh',
}
function Menu() {
  const { panel, open, restart, quality, setQuality, showKeys, volume, muted, setVolume } = useGame()
  const dialog = useRef<HTMLDialogElement>(null!)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  if (!panel) return null
  return <dialog ref={dialog} className={'panel ' + panel} aria-labelledby="title" onCancel={e => e.preventDefault()}
    onClick={e => { if (e.target === e.currentTarget) open(null) }}>
    {panel==='map' ? <Atlas /> : <div className="paper">
      {panel !== 'pause' && panel !== 'arrived' &&
        <button className="back" aria-label="Về menu tạm dừng" onClick={() => open('pause')}><ChevronLeft /></button>}
      <button className="close" aria-label="Đóng" onClick={() => open(null)}><X /></button>
      <div className="book-title">Thất Sơn Huyền Bí</div>
      <h2 id="title">{titles[panel]}</h2>
      <div className="divider"><em /></div>
      {panel === 'pause' && <div className="menu-items">
        <button className="primary" onClick={() => open(null)}><Play fill="currentColor" /> Tiếp tục</button>
        <button onClick={() => open('map')}><MapPin />Bản đồ Thất Sơn</button>
        <button onClick={() => open('guide')}><BookOpen />Sổ hướng dẫn</button>
        <button onClick={() => open('settings')}><Settings2 />Cài đặt</button>
        <button onClick={restart}><RotateCcw />Về đầu đường mòn</button>
      </div>}
      {panel === 'guide' && <>
        <p>Tôi về An Giang với cuốn nhật ký thiếu trang của ông nội. Theo lời ông dặn, tôi tìm đến chỗ ngắm cảnh trên đường lên núi Cấm.</p>
        <p>Mở bản đồ tròn, chọn Bảy núi hoặc Cảnh quan rồi chọn một địa danh. Dùng Đặt đích để đi theo vạch vàng hoặc Đến gần để chuyển nhanh đến đầu lối tham quan.</p>
        <dl className="controls">
          <dt>Di chuyển</dt><dd>W A S D hoặc phím mũi tên</dd>
          <dt>Bật/tắt chạy</dt><dd>Nhấn Shift một lần</dd>
          <dt>Nhảy</dt><dd>Space</dd>
          <dt>Xoay · Thu phóng</dt><dd>Kéo chuột hoặc Q/E · Lăn chuột</dd>
          <dt>Bản đồ · Hướng dẫn</dt><dd>M · H</dd>
          <dt>Tạm dừng · Ẩn phím</dt><dd>Esc · K</dd>
          <dt>Về đầu đường mòn</dt><dd>R</dd>
        </dl>
        <p className="touch-guide">Kéo cần trái để di chuyển. Chạm Chạy một lần để bật, chạm lại để đi bộ. Chạm Nhảy để bật lên. Vuốt vùng trống để xoay góc nhìn.</p>
        <small>Câu chuyện là hư cấu. Địa hình và kiến trúc đã được cách điệu. Xin giữ sự trang nghiêm khi tham quan nơi thờ tự.</small>
      </>}
      {panel === 'settings' && <>
        <h3>Chất lượng đồ họa</h3>
        <div className="quality">
          {(['low','medium','high'] as const).map((key,i) => <button key={key} aria-pressed={quality === key}
            onClick={() => setQuality(key)}>{quality === key && <Check size={16} />}{['Thấp','Vừa','Cao'][i]}</button>)}
        </div>
        <p>{quality === 'low' ? 'Tắt bóng động, giảm mật độ cỏ và độ phân giải để chạy nhẹ hơn.'
          : quality === 'medium' ? 'Bóng động và cỏ ở cự ly gần, phù hợp với màn hình nhỏ.'
          : 'Bóng động sắc nét, thảm cỏ xa hơn và độ phân giải cao.'}</p>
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
      </>}
      {panel === 'arrived' && <>
        <p>Tôi đã tới nơi ông kể. Nhìn xuống con đường nhỏ quanh co giữa những tán thốt nốt, tôi chợt nhớ những buổi chiều ông chở tôi về nhà.</p>
        <p>Từ chiếc ghế gỗ bên đường, tôi nhìn thấy tháp chùa thấp thoáng trên cao. Đi tiếp thôi.</p>
      </>}
      {panel !== 'pause' && <button className="primary" onClick={() => open(null)}>Tiếp tục khám phá</button>}
    </div>}
  </dialog>
}
