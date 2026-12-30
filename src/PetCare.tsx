import { useState } from 'react'
import { Bone, CircleDot, HandHeart, Heart, PawPrint, Pencil } from 'lucide-react'
import { friendship, maxBond, petName, type FarmAction } from './farm'
import { useGame } from './game'

export function DogArt() {
  return <svg viewBox="0 0 136 112" aria-hidden="true" className="dog-art">
    <ellipse cx="67" cy="101" rx="51" ry="7" fill="#786231" opacity=".16"/>
    <path fill="#d57227" d="M83 83Q105 89 111 65T123 62Q136 95 86 99Z"/>
    <path fill="#fff6d8" d="M109 71Q117 41 124 65L125 77Z"/>
    <path fill="#dc7a2a" d="M37 91Q30 68 49 51H83Q98 61 98 95L85 101H40Z"/>
    <path fill="#fff4d4" d="M48 63H78L70 95H60Z"/>
    <path fill="#14776c" d="M40 61L91 57L88 68L64 85L42 68Z"/>
    <path fill="#82d1ab" d="M44 65L64 78L90 62L88 66L64 81L44 68Z"/>
    <circle cx="64" cy="71" r="5" fill="#ffd15d"/>
    {[0,1].map(i=><g key={i} transform={i?'translate(129 0) scale(-1 1)':''}>
      <path fill="#ffad43" d="M39 72L54 78L56 99H37Z"/>
      <path fill="#fff5d6" d="M33 99Q35 89 49 92Q58 94 56 103H33Z"/>
    </g>)}
    <g transform="rotate(-6 64 34)">
      {[0,1].map(i=><g key={i} transform={i?'translate(129 0) scale(-1 1)':''}>
        <path fill="#b45720" d="M30 39Q22 -3 35 5L61 24Z"/>
        <path fill="#ef947a" d="M35 33L32 12L50 23Z"/>
      </g>)}
      <path fill="#f3a039" d="M30 31L46 17Q62 10 84 17L100 33L104 48L92 60Q65 77 35 60L25 48Z"/>
      <path fill="#fff2d1" d="M26 46Q34 45 52 53L65 36L77 52Q97 42 103 48L93 60Q65 77 35 60Z"/>
      {[45,84].map(x=><g key={x}>
        <ellipse cx={x} cy="40" rx="4.4" ry="5.5" fill="#37251e"/>
        <circle cx={x+1.2} cy="38" r="1.5" fill="white"/>
        <ellipse cx={x} cy="29" rx="5" ry="2.5" fill="#ffe7b1"/>
      </g>)}
      <path fill="#482e23" d="M51 53Q65 57 78 53Q65 75 51 53"/>
      <path fill="#fa7c75" d="M58 58Q64 55 71 58L70 64Q64 73 59 64Z"/>
      <path fill="#392820" d="M57 47Q64 43 72 47Q68 54 64 54Q59 53 57 47"/>
    </g>
  </svg>
}

export function PetCare({act}:{act:(action:FarmAction,message:string)=>void}) {
  const dog=useGame(s=>s.farm.dog)
  const [editing,edit]=useState(!dog)
  const [draft,write]=useState(dog?.name ?? 'Mít')
  const name=petName(draft)
  return <section className="farm-feature dog-care">
    <div className="farm-picture"><DogArt/></div>
    {editing ? <form onSubmit={e=>{
      e.preventDefault()
      if (!name) return
      act({type:dog?'rename':'adopt',name},dog?'Đã đổi tên cho cún.':name+' đã có nhà mới!')
      edit(false)
    }}>
      <b>{dog?'Đổi tên cho cún':'Một người bạn mới'}</b>
      <h3>{dog?dog.name:'Đón cún về nhà'}</h3>
      <label htmlFor="pet-name">Tên cún</label>
      <input id="pet-name" type="text" autoComplete="off" maxLength={14} value={draft}
        onFocus={e=>e.currentTarget.select()} onChange={e=>write(e.target.value)}/>
      <small>{!name?'Nhập tên cho cún nhé.':dog?'Tên mới vẫn giữ nguyên độ thân thiết.':'Cún sẽ sống trong sân. Nhà và thức ăn đã có sẵn.'}</small>
      <div className="coop-actions">
        <button className="farm-do" data-act={dog?'rename':'adopt'} disabled={!name}><PawPrint size={16}/>{dog?'Lưu tên':'Nhận nuôi'}</button>
        {dog && <button type="button" className="farm-do extra" onClick={()=>edit(false)}>Hủy</button>}
      </div>
    </form> : dog && <div>
      <h3>{dog.name}<button aria-label="Đổi tên" onClick={()=>{write(dog.name);edit(true)}}><Pencil size={16}/></button></h3>
      <div className="bond"><Heart size={16} fill="currentColor"/>{friendship(dog)}<strong>{dog.bond}/{maxBond}</strong></div>
      <progress max={maxBond} value={dog.bond} aria-label="Độ thân thiết"/>
      <small>{dog.fed?'Đã ăn no. Bữa sau còn '+dog.fed+' giây chơi.':'Cún đang chờ bữa ăn.'}</small>
      <div className="pet-actions">
        <button className="farm-do" data-act="treat" disabled={!!dog.fed}
          onClick={()=>act({type:'treat'},dog.name+' đã ăn no.')}>
          <Bone/>{dog.fed?'Đã no':'Cho ăn'}</button>
        <button className="farm-do" data-act="pet" onClick={()=>act({type:'pet'},dog.name+' vẫy đuôi thích thú.')}><HandHeart/>Xoa đầu</button>
        <button className="farm-do" data-act="play" onClick={()=>act({type:'play'},dog.name+' đem bóng về rồi!')}><CircleDot/>Ném bóng</button>
      </div>
    </div>}
  </section>
}
