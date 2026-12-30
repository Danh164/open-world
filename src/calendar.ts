import { readWeather, type WeatherMode } from './weather.ts'

export type Season = 'dry' | 'flood'
export type Calendar = { hour:number; season:Season }
export const calendar:Calendar = { hour:8, season:'dry' }
export const daySeconds=720
export const floodLevel=.47

// Một ngày chơi dài 12 phút. Hai mùa luân phiên vào nửa đêm.
export function tick(time:Calendar,seconds:number) {
  const total=time.hour+seconds*24/daySeconds
  if (Math.floor(total/24)%2===1) time.season=time.season==='dry'?'flood':'dry'
  time.hour=total%24
}
export function clockText(hour:number) {
  const minutes=Math.floor(hour*60)%1440
  return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}
export function seasonName(season:Season) {
  return season==='dry'?'Mùa khô':'Mùa nước nổi'
}
export function parseWorld(raw:string|null) {
  const time:Calendar={hour:8,season:'dry'}
  let best=0
  let weatherMode:WeatherMode='auto'
  try {
    const v=JSON.parse(raw||'null')
    if (Number.isFinite(v?.hour) && v.hour>=0 && v.hour<24) time.hour=v.hour
    if (v?.season==='flood') time.season='flood'
    weatherMode=readWeather(v?.weatherMode)
    if (Number.isFinite(v?.best) && v.best>0 && v.best<120) best=v.best
  } catch { /* Tách thời tiết khỏi dữ liệu sổ tay. */ }
  return {time,best,weatherMode}
}
