// Chỉ mức Tự động đổi cấu hình trong khi chơi. Giữ nguyên mức người chơi đặt tay.
export type Quality = 'low' | 'medium' | 'high'
export type Preset = Quality | 'auto'
export const labels = { auto:'Tự động', low:'Thấp', medium:'Vừa', high:'Cao' }
export const initialQuality = (preset:Preset):Quality => preset==='auto'?'medium':preset
export const autoLevels = [
  { quality:'medium', dpr:1 },
  { quality:'low', dpr:.9 },
  { quality:'low', dpr:.75 },
  { quality:'low', dpr:.6 },
] as const
export const newBudget=()=>({level:0, slow:0, fast:0, hold:0})

// Hạ sau hai giây chậm liên tục. Chỉ tăng lại khi dư hiệu năng đủ lâu.
// Nếu vừa tăng đã phải hạ ngay, kéo dài thời gian chờ cho lần thử tiếp theo.
export function adapt(budget:ReturnType<typeof newBudget>,fps:number) {
  if (budget.hold>0) budget.hold--
  budget.slow=fps<32 ? budget.slow+1 : 0
  budget.fast=fps>=49 && !budget.hold ? budget.fast+1 : 0
  const before=budget.level
  if (budget.slow>=2 && before<autoLevels.length-1) {
    budget.level++
    budget.hold=budget.hold>0?45:8
  } else if (budget.fast>=10 && before>0) {
    budget.level--
    budget.hold=6
  }
  if (before===budget.level) return false
  budget.slow=budget.fast=0
  return true
}

export function pixelRatio(preset:Preset,level:number,width:number,height:number,deviceRatio:number) {
  const max=preset==='auto' ? autoLevels[level].dpr : {low:.76,medium:1,high:1.5}[preset]
  // Giới hạn tổng số điểm ảnh 3D trên màn hình lớn. Giao diện HTML luôn sắc nét.
  const pixels=preset==='high'?3200000:preset==='medium'?1250000:preset==='low'?620000:850000
  return Math.min(deviceRatio,max,Math.sqrt(pixels/Math.max(1,width*height)))
}

export function viewRange(quality:Quality,base:number) {
  return base*({high:1, medium:.85, low:.7}[quality])
}

export const readings={fps:0,ms:0}
