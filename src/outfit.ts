// Thứ tự các món là chỉ số trong bản lưu. Mỗi nhóm bắt đầu bằng món mặc định.
export const wardrobe = {
  shirt: [
    { name:'Kem sữa', color:'#fff0cb', trim:'#e5c995' },
    { name:'Lá tràm', color:'#38b799', trim:'#156356' },
    { name:'Chàm sọc', color:'#365f9c', trim:'#97ccec' },
    { name:'Sen hồng', color:'#e57788', trim:'#a83b5c' },
    { name:'Lúa chín', color:'#f3b631', trim:'#ae552f' },
  ],
  pants: [
    { name:'Xanh đậm', color:'#28495a', trim:'#517481' },
    { name:'Nâu đất', color:'#794638', trim:'#af7360' },
    { name:'Rêu non', color:'#567546', trim:'#91a368' },
    { name:'Cát vàng', color:'#dba069', trim:'#965a3a' },
    { name:'Than chì', color:'#383243', trim:'#685e75' },
  ],
  scarf: [
    { name:'Đỏ son', color:'#e73c2b', trim:'#af2221', edge:'#ff8e52' },
    { name:'Xanh ngọc', color:'#1cb6b1', trim:'#0c6069', edge:'#a7e6cd' },
    { name:'Cam mật', color:'#ffaf2b', trim:'#c35325', edge:'#fff0a4' },
    { name:'Tím sim', color:'#9252bc', trim:'#633a85', edge:'#e4a6fe' },
    { name:'Không quàng', color:'', trim:'', edge:'' },
  ],
  hat: [
    { name:'Nón lá', color:'#ffd48b', trim:'#ae3927' },
    { name:'Rộng vành', color:'#edbd78', trim:'#167e76' },
    { name:'Lưỡi trai', color:'#278e85', trim:'#134b46' },
    { name:'Khăn buộc', color:'#c44941', trim:'#ffe494' },
    { name:'Không đội', color:'', trim:'' },
  ],
  pack: [
    { name:'Da nâu', color:'#c47a3c', trim:'#743c27', flap:'#e1984e' },
    { name:'Vải rêu', color:'#628c59', trim:'#314d40', flap:'#9cb868' },
    { name:'Biển xanh', color:'#3f80ba', trim:'#304267', flap:'#6cbed2' },
    { name:'Đỏ gạch', color:'#c04943', trim:'#79312e', flap:'#ef825b' },
    { name:'Không đeo', color:'', trim:'', flap:'' },
  ],
} as const

export type Outfit = Record<keyof typeof wardrobe,number>
export const slots = Object.keys(wardrobe) as (keyof Outfit)[]

export function newOutfit():Outfit {
  return {shirt:0,pants:0,scarf:0,hat:0,pack:0}
}

export function readOutfit(raw:unknown):Outfit {
  const result=newOutfit()
  if (!raw || typeof raw!=='object' || Array.isArray(raw)) return result
  for (const key of slots) {
    const index=(raw as Partial<Outfit>)[key]
    if (typeof index==='number' && Number.isInteger(index) && index>=0 && index<wardrobe[key].length) result[key]=index
  }
  return result
}
