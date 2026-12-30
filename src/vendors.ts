import type { Point } from './trails'
import { stalls, marketOpen } from './village.ts'

// Những kỷ niệm hư cấu bên lề hành trình, độc lập với bảy nhiệm vụ.
export const vendors = [
  {
    role:'baker', name:'Dì Bảy', work:'Sạp bánh bò', dish:'Bánh bò thốt nốt',
    lines:[
      'Còn nhớ cái rổ đậy khăn bông này hông? Hồi nhỏ, con cứ rón rén vén một góc lên coi bánh nở tới đâu.',
      'Ông con vẽ bốn cái bánh lên mép sổ. Lúc về còn ba. Con lấy bút vẽ thêm cái miệng cười vô chỗ trống đó.',
    ],
    taste:'Dì Bảy mở khăn. Chiếc bánh vàng ươm còn bốc hơi, xé đôi thấy những lỗ nhỏ li ti. Tôi bẻ một nửa để phần ông như ngày trước.',
  },
  {
    role:'orchard', name:'Chú Lộc', work:'Sạp trái cây', dish:'Xoài dầm muối ớt',
    lines:[
      'Ông cháu hay ghé lựa mấy trái xoài cong cong. Chú cứ tưởng ổng thích ăn chua, ai dè mua về làm thuyền cho cháu.',
      'Chú còn nhớ cái buồm bằng lá chuối. Tới khi thuyền chìm trong thau nước, hai ông cháu đem xoài ra dầm muối ớt.',
    ],
    taste:'Xoài giòn, chua đến nhíu mắt. Chú Lộc trộn một nhúm muối ớt rồi gói cho tôi mang đi bằng chiếc lá chuối.',
  },
  {
    role:'greens', name:'Cô Hạnh', work:'Sạp rau vườn', dish:'Gỏi bông điên điển',
    lines:[
      'Năm đó hai ông cháu núp mưa dưới mái sạp. Ông xin cô một chùm bông vàng để con ngồi vẽ.',
      'Mưa tạnh hồi nào hai ông cháu cũng không hay. Con cứ lo tô cho đúng màu, còn ông giữ tờ giấy khỏi bay.',
    ],
    taste:'Trong đĩa gỏi của cô Hạnh, những bông vàng lẫn giữa rau thơm. Tôi nhớ mãi vị chua ngọt và tiếng đậu phộng giòn tan.',
  },
  {
    role:'broth', name:'Anh Tâm', work:'Gánh bún cá', dish:'Bún cá bông súng',
    lines:[
      'Hồi anh còn phụ má dọn hàng, ông em thường ngồi cái ghế sát nồi nước lèo. Ăn xong, ông lật sổ ra vẽ cả chợ.',
      'Chỉ có cái ghế bên cạnh là ông để trống. Ông nói chừa chỗ để cháu tự vẽ mình vô, khi nào cháu về.',
    ],
    taste:'Anh Tâm bẻ từng cọng bông súng vào tô. Dưới làn hơi ấm, tôi nhìn sang chiếc ghế nhỏ cạnh nồi nước lèo.',
  },
]
export function marketAction(p:Point,hour:number) {
  if (p.x<78 || p.x>98 || p.z<37 || p.z>54.5) return null
  if (!marketOpen(hour)) return 'market-closed'
  const index=stalls.findIndex(({x,z,face})=>{
    const front=(p.x-x)*face
    return front>1.5 && front<4.5 && Math.abs(p.z-z)<2.58
  })
  return vendors[index]?.role ?? null
}
