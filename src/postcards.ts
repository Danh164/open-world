import { people, spotById } from './story.ts'
import { vendors } from './vendors.ts'
import { marketOpen, stalls } from './village.ts'
import { sites, type Harvest } from './harvest.ts'
import { farmSites } from './homestead.ts'
import type { Place } from './trails'
import type { Farm } from './farm'
import type { Pantry } from './pantry'

// Mỗi bưu thiếp là một kỷ niệm hư cấu. Cùng một món có thể mua ở chợ hoặc tự nấu.
type Item='baker'|'orchard'|'broth'|'egg'|'corn'|'fish'|'mango'|'flower'
export type Card={
  role:string
  item:Item
  gift:string
  hint:string
  offer:string
  reply:string
  title:string
  note:string
}
export const postcards:Card[]=[
  {
    role:'monk',item:'baker',gift:'Bánh bò thốt nốt',
    hint:'Ghé sạp dì Bảy mua bánh, hoặc về bếp nấu với gạo và thốt nốt.',
    offer:'Thưa thầy, con có bánh bò. Con để trên bàn trà mời mọi người được không ạ?',
    reply:'Được chứ con. Con xem, ông vẽ cái ghế này rộng lắm, đủ chỗ cho cả hai ông cháu ngồi ăn bánh.',
    title:'Ghế gỗ lưng chừng núi',
    note:'Cháu ngồi lọt thỏm trên ghế, chân chưa chạm đất. Ông tính vẽ cả hai đứa mình, mà quay qua đã thấy cháu ngủ gục trên tay ông.',
  },
  {
    role:'herbalist',item:'corn',gift:'Bắp',
    hint:'Hành trình mới có sẵn một trái bắp. Hết bắp thì trồng thêm ở luống sau nhà hoặc mua tại quầy nông sản.',
    offer:'Dì Sáu ơi, con gửi dì trái bắp. Dì còn mang giỏ đi rừng không?',
    reply:'Còn chớ. Bữa dọn lại giỏ, dì kiếm được tấm này trong ngăn nhỏ. Ông vẽ cho con đó.',
    title:'Chiếc giỏ có cánh',
    note:'Dì Sáu gấp hoa giấy khéo quá. Cháu cứ sợ hoa héo, còn đòi tưới nước. May mà ông kịp đổi cho cháu một chiếc lông chim.',
  },
  {
    role:'sugar',item:'orchard',gift:'Xoài dầm muối ớt',
    hint:'Mua một phần ở sạp chú Lộc, hoặc về bếp dùng xoài và thốt nốt.',
    offer:'Con đem xoài dầm cho cô nè. Hồi đó ông hay xin cô chút đường để dầm xoài phải không?',
    reply:'Ừ, cứ nhắm ngay hũ nắp xanh mà múc. Con coi mặt sau tấm hình này, ông kể hết rồi!',
    title:'Nắp hũ màu xanh',
    note:'Hũ đường lúc nào cũng để ở giữa. Bàn tay nhỏ xíu của cháu với tới đâu, cô Ba lại âm thầm kéo cái hũ về phía đó.',
  },
  {
    role:'boat',item:'broth',gift:'Bún cá bông súng',
    hint:'Mua ở gánh bún của anh Tâm, hoặc mang cá và gạo đến bếp.',
    offer:'Chú Tư nghỉ tay ăn bún cá với con nghen. Hồi nhỏ con ngồi chỗ nào trên xuồng vậy chú?',
    reply:'Ngay mũi xuồng. Bữa đó có con cò cứ theo mình hoài. Ông vẽ kịp lúc nó vừa cất cánh nè.',
    title:'Theo bóng cò bay',
    note:'Cháu hỏi sao chú Tư chèo êm vậy. Ông nói nhỏ, dưới lớp bèo còn một trời mây nữa, chú sợ làm mây thức giấc.',
  },
  {
    role:'baker',item:'egg',gift:'Trứng',
    hint:'Đến chuồng gà, cho gà ăn bắp rồi ra sân. Chờ khoảng 18 giây và quay lại nhặt trứng.',
    offer:'Dì Bảy, con đem trứng qua biếu dì. Hôm nay con hứa không vén khăn nhìn bánh đâu!',
    reply:'Khỏi hứa, hồi nhỏ con cũng nói y chang vậy. Nhìn cái góc khăn ông vẽ coi, ai kéo lên kìa?',
    title:'Mẻ bánh đầu ngày',
    note:'Ông đếm được bốn cái bánh. Cháu đếm có ba. Đếm lại lần nữa vẫn chỉ có ba, mà chóp mũi ai dính đầy vụn bánh vàng vậy ta?',
  },
  {
    role:'orchard',item:'mango',gift:'Xoài',
    hint:'Đến cây xoài trong vườn để hái, hoặc ghé quầy nông sản mua một trái.',
    offer:'Con lựa được trái xoài cong cong rồi. Chú làm cho con chiếc thuyền như hồi xưa nghen?',
    reply:'Để chú kiếm tàu lá chuối đã. Con cầm tấm này coi thử, mình gắn buồm bên nào cho giống thuyền của ông?',
    title:'Buồm lá chuối',
    note:'Chiếc thuyền đi được hai vòng thau nước rồi chìm. Thuyền trưởng cười vang. Chắc tại chưa có chiếc thuyền nào vừa thơm vừa ăn được như vậy.',
  },
  {
    role:'greens',item:'flower',gift:'Bông điên điển',
    hint:'Hái bông ở luống điên điển trong vườn, hoặc mua tại quầy nông sản.',
    offer:'Cô Hạnh cầm giùm con mấy bông này với. Đúng màu vàng mình tìm hồi trú mưa rồi ha cô?',
    reply:'Đúng rồi con. Hôm đó con chỉ lo pha màu, đâu có thấy ông ngồi bên cạnh vẽ cả cầu vồng.',
    title:'Sau cơn mưa',
    note:'Cháu pha mãi không ra màu bông điên điển. Ông lén chấm thêm một chút nắng vào trang giấy. Lúc ngẩng lên, trời đã trong veo.',
  },
  {
    role:'broth',item:'fish',gift:'Cá',
    hint:'Ra cầu ván ở ao làng để câu, hoặc mua cá tại quầy nông sản.',
    offer:'Em mang cá qua cho anh nè. Cái ghế bên nồi nước lèo còn trống, em ngồi vẽ chút được không?',
    reply:'Ngồi đi em. Ông gửi anh giữ tấm này. Phần còn lại, ông dặn chờ em về vẽ tiếp.',
    title:'Chỗ ngồi để dành',
    note:'Bữa nào cháu về, cứ ngồi đây rồi vẽ tiếp cái chợ. Đừng lo nét mình khác nét ông. Nhìn vô vậy mới biết bức tranh có hai người vẽ.',
  },
]
export const contacts=[...people,...vendors]
export const cardFor=(role:string)=>postcards.find(c=>c.role===role)
type Collection={cards:string[];met:string[];pantry:Pantry;farm:Farm;harvest:Harvest}
type Inventory=Pick<Collection,'pantry'|'farm'|'harvest'>

export function giftCount(s:Inventory,{item}:Card) {
  if (item==='corn'||item==='egg') return s.farm.store[item]
  if (item==='fish'||item==='mango'||item==='flower') return s.harvest.stock[item]
  return s.pantry.items[item]
}
export function giftReady(s:Collection,role:string) {
  const card=cardFor(role)
  return !!card && !s.cards.includes(role) && giftCount(s,card)>0
}

// Chỉ trừ một phần, cùng lần cập nhật với thẻ mới. Không thay đổi xu hoặc hiệu ứng chạy.
export function present(s:Collection,role:string) {
  const card=cardFor(role)
  if (!card || !s.met.includes(role) || s.cards.includes(role)) return null
  const {item}=card, n=giftCount(s,card)
  if (!Number.isSafeInteger(n) || n<1) return null
  const cards=[...s.cards,role]
  if (item==='corn'||item==='egg') return {cards,farm:{...s.farm,store:{...s.farm.store,[item]:n-1}}}
  if (item==='fish'||item==='mango'||item==='flower') return {cards,harvest:{...s.harvest,stock:{...s.harvest.stock,[item]:n-1}}}
  return {cards,pantry:{...s.pantry,items:{...s.pantry.items,[item]:n-1}}}
}

function frontOf(role:string):Place {
  const spot=spotById[role]
  if (spot?.person) {
    const approach=role==='monk'?{x:0,z:31.5}:spot.approach
    // Nhìn lệch một chút để vành nón của người chơi không che người đối diện.
    const look={x:spot.x+(spot.z-approach.z)*.48,z:spot.z-(spot.x-approach.x)*.48}
    return {...spot,approach,look}
  }
  const i=vendors.findIndex(v=>v.role===role)
  const {x,z,face}=stalls[i]
  return {id:role,name:vendors[i].name,alias:vendors[i].work,kind:'market',x,z,
    approach:{x:x+face*3.45,z}}
}

export type Trip='recipient'|'supply'
export function giftStop(card:Card,trip:Trip):Place {
  if (trip==='recipient') return frontOf(card.role)
  const {item}=card
  if (item==='corn') return farmSites.field
  if (item==='egg') return farmSites.coop
  if (item==='mango'||item==='fish'||item==='flower') return sites[item]
  return frontOf(item)
}
export function closed(stop:Place,hour:number) {
  return stop.kind==='market' && !marketOpen(hour)
}
