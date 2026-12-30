// Thời gian tính bằng mili giây chơi trong bảng câu cá, tách khỏi đồng hồ thế giới.
export const biteWindow=1800
export type Line = { phase:'idle'|'waiting'|'bite'|'early'|'late'|'caught'|'full'; remaining:number }
export function readyLine():Line {
  return {phase:'idle',remaining:0}
}

export function advanceLine(line:Line,dt:number):Line {
  if (line.phase!=='waiting' && line.phase!=='bite') return line
  const left=line.remaining-Math.max(0,dt)
  if (left>0) return {...line,remaining:left}
  if (line.phase==='waiting' && left + biteWindow>0) return {phase:'bite',remaining:biteWindow+left}
  return {phase:'late',remaining:0}
}

export function pullLine(line:Line,full:boolean,random=Math.random):Line {
  if (full) return {phase:'full',remaining:0}
  if (line.phase==='waiting') return {phase:'early',remaining:0}
  if (line.phase==='bite') return {phase:'caught',remaining:0}
  return {phase:'waiting',remaining:1800+random()*2700}
}
