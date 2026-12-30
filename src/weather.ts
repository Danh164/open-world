import type { Calendar } from './calendar'

export const weatherOptions = ['auto','clear','fog','rain'] as const
export type WeatherMode = typeof weatherOptions[number]
export type Condition = Exclude<WeatherMode,'auto'>
export const weatherNames = { auto:'Tự động', clear:'Trời quang', fog:'Sương mù', rain:'Mưa rào' }

export function readWeather(value: unknown): WeatherMode {
  return weatherOptions.find(key => key === value) ?? 'auto'
}

// Lịch thời tiết hư cấu theo đồng hồ của game. Cùng giờ và mùa cho cùng kết quả khi tải lại.
export function forecast({ hour, season }: Calendar, mode: WeatherMode): Condition {
  if (mode !== 'auto') return mode
  const flood = season === 'flood'
  if (hour >= 4.5 && hour < (flood ? 7.75 : 6.75)) return 'fog'
  if (flood && ((hour >= 8.5 && hour < 10) || (hour >= 20 && hour < 21.5))) return 'rain'
  if (hour >= (flood ? 13 : 15) && hour < (flood ? 16 : 15.75)) return 'rain'
  return 'clear'
}

const targets = {
  clear: { rain: 0, fog: 0 },
  fog: { rain: 0, fog: 1 },
  rain: { rain: 1, fog: .4 },
}
export function initialWeather(condition: Condition) {
  const { rain, fog } = targets[condition]
  return { rain, fog, wet: rain, elapsed: 0 }
}

// Dùng chung một trạng thái cho ánh sáng, địa hình, nhân vật và âm thanh.
// Không cập nhật cây React ở từng khung hình.
export const weather = initialWeather('clear')
function approach(from: number, to: number, amount: number) {
  return from < to ? Math.min(to, from + amount) : Math.max(to, from - amount)
}

export function evolveWeather(current: typeof weather, condition: Condition, dt: number) {
  const target = targets[condition]
  current.elapsed += dt
  current.rain = approach(current.rain, target.rain, dt / 2.5)
  current.fog = approach(current.fog, target.fog, dt / 3)
  // Đường khô chậm hơn khi mưa vừa dứt.
  current.wet = approach(current.wet, current.rain, dt / (current.rain > current.wet ? 3 : 32))
}
