// Thời gian tính bằng giây trong cảnh 3D. Từng lượt có nhịp rỉa mồi và phản lực riêng.
export type Phase='casting'|'waiting'|'nibble'|'bite'|'fight'|'landing'|'caught'|'early'|'late'|'broken'|'escaped'|'full'
export type Line={
  phase:Phase
  time:number
  seed:number
  tension:number
  progress:number
  slack:number
}
export const castTime=.82, nibbleTime=.86, biteWindow=1.7, landTime=.84
export const danger=.74, loose=.12
export const waitingTime=(line:Line)=>1.28+line.seed*2.55
export const weight=(line:Line)=>Math.round(350+line.seed*1050)
export function readyLine(full=false,random=Math.random):Line {
  return {phase:full?'full':'casting',time:0,seed:random(),tension:0,progress:0,slack:0}
}

export function pullLine(line:Line,full:boolean,random=Math.random):Line {
  if (full) return {...line,phase:'full',time:0}
  switch (line.phase) {
    case 'waiting': case 'nibble': return {...line,phase:'early',time:0}
    case 'bite': return {...line,phase:'fight',time:0,tension:.32}
    case 'casting': case 'fight': case 'landing': return line
    default: return readyLine(false,random)
  }
}

// Cá giằng từng đợt, xen giữa là lúc có thể thu dây nhanh hơn.
export function pullForce(t:number,seed:number) {
  const pulse=Math.sin(t*(2.92+.55*seed)+seed*5)+.24*Math.sin(5.63*t+.34)
  return Math.min(1,Math.max(0,pulse)**2)
}

export function advanceLine(line:Line,dt:number,reeling=false):Line {
  if (!Number.isFinite(dt) || dt<=0) return line
  const next={...line}
  while (dt>0) {
    if (next.phase==='fight') {
      // Chia nhỏ bước tích phân để độ căng và quãng dây không phụ thuộc FPS.
      const step=Math.min(dt,1/90)
      const force=pullForce(next.time+step*.5,next.seed)
      const change=reeling ? .258+.49*force+.046*next.seed : -.54+.255*force
      next.tension=Math.max(0,Math.min(1,next.tension+change*step))
      next.slack=next.tension<loose ? next.slack+step : 0
      const speed=reeling ? (.415-.045*next.seed)*(1-.58*force) : -.028-.078*force
      next.progress=Math.min(1,Math.max(0,next.progress+speed*step))
      next.time+=step
      dt-=step
      if (next.tension>=1) next.phase='broken'
      else if (next.slack>=1.45) next.phase='escaped'
      else if (next.progress>=1) next.phase='landing'
      if (next.phase!=='fight') next.time=0
      continue
    }
    let duration:number, after:Phase
    switch (next.phase) {
      case 'casting': duration=castTime;after='waiting';break
      case 'waiting': duration=waitingTime(next);after='nibble';break
      case 'nibble': duration=nibbleTime;after='bite';break
      case 'bite': duration=biteWindow;after='late';break
      case 'landing': duration=landTime;after='caught';break
      default: return next
    }
    if (next.time+dt<duration) {
      next.time+=dt
      break
    }
    dt-=duration-next.time
    next.time=0
    next.phase=after
  }
  return next
}

// Tọa độ cục bộ tính từ bàn chân. Tay và cán cần dùng chung đúng một điểm nắm.
export const fishingPose={
  active:false, pitch:.31, grip:{x:.10,y:1.12,z:-.37}, strain:0, reel:0,
}
