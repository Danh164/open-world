import type { Point } from './trails'
import { stalls, marketOpen } from './village.ts'

// Những kỷ niệm hư cấu bên lề hành trình, độc lập với bảy nhiệm vụ.
export const vendors = [
  {
    role:'baker', name:'Dì Bảy', work:'Sạp bánh bò', dish:'Bánh bò thốt nốt',
    greeting:'Khoan vén khăn nghen, bánh chưa nguội đâu! Hồi nhỏ con cũng hay rình ngay bên rổ vậy đó.',
    lines:[
      {ask:'Dì còn nhớ con hay vén trộm khăn hả?',
        reply:'Nhớ chớ. Cứ một chút con lại hé lên, hỏi “Dì ơi, bánh nở chưa?” Ông đứng sau lưng con cười hoài.'},
      {ask:'Sao trong sổ ông vẽ có ba cái bánh vậy dì?',
        reply:'Lúc đầu ông vẽ bốn cái lận. Con ăn hết một cái, rồi lấy bút sửa hình cái bánh đó thành cái miệng cười.'},
    ],
    taste:'Dì Bảy mở khăn. Chiếc bánh vàng ươm còn bốc hơi, xé đôi thấy những lỗ nhỏ li ti. Tôi bẻ một nửa để phần ông như ngày trước.',
  },
  {
    role:'orchard', name:'Chú Lộc', work:'Sạp trái cây', dish:'Xoài dầm muối ớt',
    greeting:'Nè, coi trái xoài cong cong này. Ông con mà thấy là ưng bụng lắm đây.',
    lines:[
      {ask:'Ông thích ăn xoài chua hả chú?',
        reply:'Chú cũng tưởng vậy. Ai dè ổng lựa trái cong để gọt thành chiếc thuyền cho con thả trong thau nước.'},
      {ask:'Thuyền xoài của con có buồm không chú?',
        reply:'Có, ông cắt một miếng lá chuối làm buồm. Thuyền vừa chìm là hai ông cháu đem xoài ra dầm muối ớt!'},
    ],
    taste:'Xoài giòn, chua đến nhíu mắt. Chú Lộc trộn một nhúm muối ớt rồi gói cho tôi mang đi bằng chiếc lá chuối.',
  },
  {
    role:'greens', name:'Cô Hạnh', work:'Sạp rau vườn', dish:'Gỏi bông điên điển',
    greeting:'Thấy bông điên điển là cô nhớ bữa hai ông cháu đứng trú mưa ở đây. Con nhớ hông?',
    lines:[
      {ask:'Hôm đó ông xin cô mấy bông này à?',
        reply:'Ông xin đúng một chùm bông vàng làm mẫu cho con vẽ. Sợ giấy bay, ông ngồi giữ chặt hai góc cho con.'},
      {ask:'Hôm đó con vẽ bông điên điển tới lúc tạnh mưa hả cô?',
        reply:'Tạnh từ lâu rồi! Con còn mải pha màu vàng. Ông ngồi bên cạnh, tay áo ướt nhẹp mà chẳng hối con tiếng nào.'},
    ],
    taste:'Trong đĩa gỏi của cô Hạnh, những bông vàng lẫn giữa rau thơm. Tôi nhớ mãi vị chua ngọt và tiếng đậu phộng giòn tan.',
  },
  {
    role:'broth', name:'Anh Tâm', work:'Gánh bún cá', dish:'Bún cá bông súng',
    greeting:'Em ngồi đây đi. Anh vẫn để cái ghế này sát nồi nước lèo, y như hồi ông còn ghé.',
    lines:[
      {ask:'Ngày trước ông hay ngồi đây làm gì anh?',
        reply:'Ăn xong tô bún cá là ông mở sổ ra vẽ. Từ gánh rau tới sạp bánh, cả cái chợ nằm gọn trên hai trang giấy.'},
      {ask:'Sao trong tranh lại có một cái ghế trống?',
        reply:'Anh cũng hỏi câu đó. Ông cười, bảo “Để dành cho cháu tôi. Chừng nào về, nó tự vẽ mình vô.”'},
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
