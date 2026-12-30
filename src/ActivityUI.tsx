import { useEffect, useState } from 'react'
import { ArrowUpFromLine, CloudFog, CloudRain, Flag, Footprints, House, MoonStar, Motorbike, Pause, Play,
  RefreshCw, RotateCcw, Ship, Sprout, Store, Sun, Sunrise, Sunset, Trees, Trophy, Waves, Zap } from 'lucide-react'
import { useGame, location } from './game'
import { marketOpen } from './village'
import { raceBonus } from './pantry'
import { placeById } from './trails'
import { calendar, clockText, seasonName } from './calendar'
import { forecast, weatherNames, weatherOptions } from './weather'
import { bikeRestricted, gateRadius, gates, heat, raceLength } from './activities'
import './activity.css'

function useRefresh(ms:number) {
  const [,set]=useState(0)
  useEffect(()=>{
    const timer=window.setInterval(()=>set(n=>n+1),ms)
    return ()=>clearInterval(timer)
  },[ms])
}
const time=(seconds:number)=>seconds.toFixed(2).replace('.',',')+' s'

export function DayButton() {
  useRefresh(240)
  const open=useGame(s=>s.open)
  const {hour,season}=calendar
  const condition=forecast(calendar,useGame(s=>s.weatherMode))
  const Icon=condition==='rain' ? CloudRain : condition==='fog' ? CloudFog
    : hour<5.5 || hour>=18.5 ? MoonStar : hour<7 ? Sunrise : hour>=17 ? Sunset : Sun
  return <button className="day-button" title={weatherNames[condition]+' · Hoạt động và thời tiết (V)'}
    aria-label="Hoạt động và thời tiết" aria-description={clockText(hour)+' · '+seasonName(season)+' · '+weatherNames[condition]}
    onClick={()=>open('activities')}>
    <Icon size={18}/><b>{clockText(hour)}</b><span>{seasonName(season)}</span><em/>Hoạt động<kbd>V</kbd>
  </button>
}

export function RidingStatus() {
  useRefresh(160)
  const {mode,waterway,toggleRide}=useGame()
  const bike=mode==='bike'
  const Icon=bike?Motorbike:Ship
  return <button className="objective aboard" onClick={toggleRide}>
    <Icon size={28} color="var(--gold)"/>
    <div>
      <h2>{bike?'Xe máy':waterway==='trasu'?'Xuồng Trà Sư':'Xuồng hồ Tà Pạ'}</h2>
      <p>{Math.round(location.speed*3.6)} km/h · {bike?'Xuống xe':'Lên bờ'} <kbd>B</kbd></p>
    </div>
  </button>
}

const hours=[6,8,17.5,22]
const icons=[Sunrise,Sun,Sunset,MoonStar]
const labels=['Bình minh','Ban ngày','Hoàng hôn','Đêm trăng']
const weatherIcons={auto:RefreshCw,clear:Sun,fog:CloudFog,rain:CloudRain}

export function Activities() {
  const {mode,toggleRide,board,open,changeWorld,best,weatherMode,navigate,pool}=useGame()
  const walking=mode==='foot'
  const blocked=pool?'Về bờ để đi xe':walking && bikeRestricted(location)
  const [hour,setHour]=useState(calendar.hour)
  const [season,setSeason]=useState(calendar.season)
  const [option,setOption]=useState(weatherMode)
  const selected=forecast({hour,season},option)
  const Icon=walking?Motorbike:Footprints
  return <>
    <div className="excursions">
      <button className="road" onClick={toggleRide} disabled={!!blocked}>
        <Icon/><span>{walking?'Xe máy':mode==='bike'?'Xuống xe':'Lên bờ'}</span>
        <small>{blocked || (walking?'Lái từ đây · B':'Đi bộ · B')}</small>
      </button>
      <button className="field" onClick={()=>open('raceIntro')}><Flag/>
        <span>Đua bò Bảy Núi</span><small>{best?'Kỷ lục '+time(best):'Thi đấu · 112 m'}</small>
      </button>
      <button className="grove" onClick={()=>board('trasu')}><Trees/>
        <span>Xuồng Trà Sư</span><small>Chèo dọc rừng tràm</small>
      </button>
      <button className="lake" onClick={()=>board('tapa')}><Ship/>
        <span>Xuồng hồ Tà Pạ</span><small>Khám phá lòng hồ</small>
      </button>
      <button className="market-trip" onClick={()=>navigate(placeById.market,true)}><Store/>
        <span>Ghé chợ quê</span><small>{marketOpen(calendar.hour)?'05:00–18:00':'Chợ nghỉ'}</small>
      </button>
      <button className="garden-trip" onClick={()=>open('kitchen')}><Sprout/>
        <span>Vườn và bếp</span><small>Câu cá · Nấu ăn</small>
      </button>
      <button className="farm-trip" onClick={()=>open('farm')}><House/>
        <span>Nhà mình</span><small>Trồng bắp · Nuôi gà · Chăm cún</small>
      </button>
    </div>
    <section className="weather-panel">
      <div className="day-pick"><h3>Thời gian</h3><b>{clockText(hour)} · {seasonName(season)}</b></div>
      <div className="quality times">{hours.map((value,i)=>{
        const DayIcon=icons[i]
        return <button key={value} onClick={()=>setHour(value)} aria-pressed={hour===value}>
          <DayIcon size={19}/>{labels[i]}
        </button>
      })}</div>
      <div className="quality seasons">
        <button onClick={()=>setSeason('dry')} aria-pressed={season==='dry'}><Sun size={17}/>Mùa khô</button>
        <button onClick={()=>setSeason('flood')} aria-pressed={season==='flood'}><Waves size={17}/>Mùa nước nổi</button>
      </div>
      <div className="day-pick"><h3>Thời tiết</h3><b aria-live="polite">{weatherNames[selected]}</b></div>
      <div className="quality times weather-pick">{weatherOptions.map(value=>{
        const WeatherIcon=value==='clear' && (hour<5.5 || hour>=18.5) ? MoonStar : weatherIcons[value]
        return <button key={value} onClick={()=>setOption(value)} aria-pressed={option===value}>
          <WeatherIcon size={19}/>{weatherNames[value]}
        </button>
      })}</div>
      <small>{option==='auto'?'Thời tiết đổi theo giờ và mùa trong game.':'Thời tiết giữ nguyên đến khi bạn đổi lựa chọn.'}</small>
      <button className="primary" onClick={()=>changeWorld(hour,season,option)}>Áp dụng thay đổi</button>
    </section>
  </>
}

export function RaceIntro() {
  const {best,startRace}=useGame()
  return <>
    <div className="race-illustration"><Flag/><b>112 m</b><em/>5 cổng vàng</div>
    <p>Bạn cầm cương đôi bò trắng đeo khăn đỏ. Sau ba giây đếm ngược, hai đội tự xuất phát trên ruộng bùn.</p>
    <p><strong>Rẽ trái, phải</strong> bằng A, D hoặc cần cảm ứng để đi giữa hai cọc vàng. Mỗi cổng hồi thêm sức. Lỡ cổng sẽ mất đà.</p>
    <p><strong>Giữ Space hoặc nút Tăng tốc</strong> khi còn sức. Thả ra để hồi sức. Đội về đích trước sẽ thắng.</p>
    <small>Về nhất nhận {raceBonus} xu. Đường đua và luật chơi được sáng tạo riêng cho trò chơi.</small>
    <button className="primary" onClick={startRace}><Play size={18}/>Vào đường đua</button>
    {!!best && <div className="personal-best">Kỷ lục của bạn · {time(best)}</div>}
  </>
}

export function RaceOptions({result=false}:{result?:boolean}) {
  const {record,best,leaveRace,startRace}=useGame()
  return <>
    {result && <div className="result-box">
      <Trophy size={38}/><strong>{time(heat.time)}</strong>
      <span>{heat.cleared}/{gates.length} cổng vàng · {heat.rival<raceLength?'Hạng nhất':'Hạng nhì'}</span>
      <b>{record?'Kỷ lục cá nhân mới!':'Kỷ lục của bạn · '+time(best)}</b>
      {heat.rival<raceLength && <b>Thưởng về nhất · +{raceBonus} xu</b>}
    </div>}
    <button className={result?'primary':''} onClick={startRace}><RotateCcw/>Đua lại</button>
    <button onClick={leaveRace}><Footprints/>Rời đường đua</button>
  </>
}

export function RaceHUD() {
  useRefresh(60)
  const {open,showKeys}=useGame()
  const {countdown,run,rival,energy,boost,flash,hit}=heat
  const signal=countdown>0 ? Math.ceil(countdown) : heat.time<.7 ? 'Xuất phát!' : ''
  const next=gates[heat.gate]
  const delta=next ? next.offset-heat.offset : 0
  return <>
    <button className="icon race-pause" aria-label="Tạm dừng" onClick={()=>open('pause')}><Pause/></button>
    <div className="timing">
      <div className="race-top"><strong>{run>=rival?'1':'2'} / 2</strong>
        <span>{Math.floor(run)} / {raceLength} m</span><b>{time(heat.time)}</b></div>
      <div className="race-line">
        <i style={{left:rival/raceLength*100+'%'}}/>
        <i style={{left:run/raceLength*100+'%'}}/>
      </div>
      <div className="endurance">
        <Zap size={17} fill={boost?'currentColor':'none'}/>
        <div><i style={{width:energy*100+'%'}}/></div>
        <span>{heat.cleared}/{gates.length} cổng</span>
      </div>
    </div>
    {signal ? <strong className="countdown">{signal}</strong> :
      <div className="race-flash">{flash>.38 ? hit?'Qua cổng · +30% sức':'Lỡ cổng · Mất đà':
        next?(Math.abs(delta)<=gateRadius?'↑  Giữ hướng':delta<0?'←  Rẽ trái':'Rẽ phải  →'):'Về đích!'}</div>}
    {showKeys && <div className="hints race-hints">
      <span><kbd>A</kbd><kbd>D</kbd> Đổi hướng</span><span><kbd>Space</kbd> Giữ để tăng tốc</span>
      <span><ArrowUpFromLine size={16}/> Thả để hồi sức</span>
    </div>}
  </>
}
