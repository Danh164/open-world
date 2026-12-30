import { bridgeX, pathX, start } from './terrain.ts'
import { distance, placeById, places, type Place, type Point } from './trails.ts'
import { vendors } from './vendors.ts'
import type { RelicKind } from './Keepsake'

// Mọi nhân vật, lời thoại, kỷ vật và trang nhật ký dưới đây đều là hư cấu.
export type Role = 'monk' | 'herbalist' | 'sugar' | 'boat'
type Person = {
  role: Role
  name: string
  work: string
  chapter: string
  home: string
  position: Point
  greeting: string
  lines: {ask:string;reply:string}[]
  dish: string
  taste: string
}
export const people: Person[] = [
  {
    role:'monk', name:'Thầy An', work:'Sư thầy', chapter:'cam', home:'view', position:{x:1.42,z:30},
    greeting:'Con mang cuốn sổ bìa xanh về rồi à? Hồi đó, đi đâu ông con cũng kẹp nó dưới nách.',
    lines:[
      {ask:'Ông hay ngồi vẽ ở đâu, thưa thầy?',
        reply:'Ở chiếc ghế gỗ trên kia. Có lần ông ngồi vẽ miếng bánh bò thốt nốt, tỉ mẩn đến từng lỗ nhỏ trên mặt bánh.'},
      {ask:'Con nên tìm những trang còn thiếu ở đâu ạ?',
        reply:'Con ghé chỗ ngắm cảnh trước nhé. Từ đó lên đỉnh, để ý tìm cây bút chì đỏ với chiếc lá ép của ông.'},
    ],
    dish:'Bánh bò thốt nốt', taste:'Thầy An nhớ miếng bánh vàng xốp, thơm ngọt. Ông còn vẽ cả những lỗ nhỏ li ti trên lát bánh.',
  },
  {
    role:'herbalist', name:'Dì Sáu', work:'Người hái thuốc', chapter:'dai', home:'dai', position:{x:-193.6,z:-51.9},
    greeting:'Ủa, con về hồi nào vậy? Lại đây, dì còn giữ tờ giấy ông con vẽ mấy chiếc lá nè.',
    lines:[
      {ask:'Lá này nhìn quen quá. Ông dùng làm gì vậy dì?',
        reply:'Ông dùng lá đó gói xôi đậu xanh cho con đó. Mình ngắm thôi nghen, gặp cây lạ đừng tự hái.'},
      {ask:'Ai cài lông chim lên giỏ xôi vậy dì?',
        reply:'Ông gói xôi trong lá, rồi dì đặt bông hoa giấy màu vàng lên trên. Cuối cùng ông mới cài lông chim vào quai giỏ.'},
    ],
    dish:'Xôi đậu xanh', taste:'Dì Sáu gói xôi nóng trong lá. Khi mở gói, hơi nóng làm nhòe cả mắt kính của ông.',
  },
  {
    role:'sugar', name:'Cô Ba', work:'Người nấu đường thốt nốt', chapter:'nuoc', home:'rice', position:{x:63.2,z:148.22},
    greeting:'Mới nghe mùi đường là con tìm ra bếp cô rồi! Con còn nhớ ba cái hũ hồi đó hông?',
    lines:[
      {ask:'Có phải con vẽ ba cái hũ đó không cô?',
        reply:'Ừ, con lấy bút đỏ vẽ lên giấy gói đường. Ông vuốt tờ giấy cho phẳng rồi đem theo lên núi Nước.'},
      {ask:'Cái hũ nắp xanh nằm đâu vậy cô?',
        reply:'Ngay giữa đó con. Bên trái là hũ vẽ lá. Còn hũ vẽ hoa thì con đặt ở phía bên kia.'},
    ],
    dish:'Chè thốt nốt', taste:'Trong chén chè cô Ba múc cho hai ông cháu có những miếng thốt nốt mát và mềm, nước đường màu hổ phách.',
  },
  {
    role:'boat', name:'Chú Tư', work:'Người lái xuồng', chapter:'ket', home:'trasu', position:{x:bridgeX(7.5)+.89,z:7.5},
    greeting:'Khăn đỏ, sổ xanh… Chú biết ai về rồi! Bữa nay còn đem theo cái vỏ ốc hông con?',
    lines:[
      {ask:'Chú còn nhớ hồi đó con làm gì với nó à?',
        reply:'Nhớ chớ! Ngồi trên xuồng giữa rừng tràm, con cứ áp vỏ ốc vào tai rồi gọi ông nghe sóng biển.'},
      {ask:'Ông vẽ mũi tên này đi đâu vậy chú?',
        reply:'Lên núi Két đó. Từ cầu gỗ, con đi về phía bắc. Bữa ấy con ngồi gấp xuồng giấy, còn ông thì lúi húi đánh dấu đường về.'},
    ],
    dish:'Bún cá', taste:'Chú Tư kể về bữa sáng bên bến. Ông gắp miếng cá vào tô của cháu, còn cháu nhường ông nhúm rau thơm.',
  },
]

type Find = [kind: Exclude<RelicKind,'page'>, name: string, clue: string]
type Chapter = {
  id: string
  title: string
  aim: string
  visit?: string
  finds: [Find,Find]
  question: string
  options: string[]
  solution: number[]
  hint: string
  page: string
}
export const chapters: Chapter[] = [
  {
    id:'cam', title:'Dấu chân ông nội', visit:'view',
    aim:'Tìm lại nét vẽ đầu tiên của ông, từ lời thầy An đến chiếc ghế gỗ bên sườn núi.',
    finds:[['pencil','Bút chì đỏ','Trên thân bút khắc hai chữ “vẽ lá”.'],['leaf','Lá ép trong sổ','Mép lá in một đường chì đỏ.']],
    question:'Ông viết “Càng vẽ đường dài, thân mình càng ngắn”. Ông đang tả vật nào?',
    options:['Chiếc lá ép','Cây bút chì','Con đường mòn'], solution:[1], hint:'Tìm vật đã để lại đường viền đỏ trên chiếc lá.',
    page:'Con hỏi đường về nhà xa bao nhiêu. Ông đưa con cây bút chì, bảo vẽ từ chiếc ghế này về đến cửa bếp. Đường con vẽ vòng vèo, ghé từng nhà một. Ông thích con đường dài ấy.',
  },
  {
    id:'dai', title:'Chiếc giỏ lên rừng',
    aim:'Gặp dì Sáu bên đường dài. Những món nhỏ trên quai giỏ sẽ giúp mình nhớ cách ông gói quà.',
    finds:[['goldFlower','Hoa vàng bằng giấy','Dì đặt hoa lên gói lá.'],['feather','Lông chim xanh','Chiếc lông chim được cài sau cùng.']],
    question:'Xếp ba dấu hiệu theo thứ tự dì Sáu và ông đã đặt vào giỏ.',
    options:['Lông chim','Lá gói xôi','Hoa vàng'], solution:[1,2,0], hint:'Ông gói xôi trước, cài chiếc lông chim cuối cùng.',
    page:'Dì Sáu bật cười khi thấy ông nhặt một chiếc lông chim. Ông bảo, để con biết có một con chim đã bay qua đây. Tối đó con đem khoe cả nhà rằng ông đã gói cho con một khoảng trời.',
  },
  {
    id:'coto', title:'Mặt hồ trong túi áo', visit:'tapa',
    aim:'Ghé bờ hồ Tà Pạ, rồi lần theo dấu chiếc xuồng giấy trong bản vẽ núi Cô Tô.',
    finds:[['boat','Xuồng giấy màu ngà','Bên mạn xuồng có vẽ một ngọn núi lộn ngược.'],['shell','Vỏ ốc vân nâu','Ông ghi “Một ngọn núi dưới chân mình”.']],
    question:'Đứng bên hồ, ông thấy hai đỉnh núi chạm nhau ở chân. Đỉnh ở dưới tan đi khi có gió. Vì sao?',
    options:['Mây trôi qua đỉnh','Ông gấp đôi tờ giấy','Đó là bóng núi trên mặt hồ'], solution:[2], hint:'Gió làm mặt nước gợn sóng.',
    page:'Hôm ấy túi áo ông có một con thuyền giấy. Con xin thả nó xuống hồ rồi lại thôi, sợ giấy ướt. Về nhà, con vẽ thêm nước quanh thuyền. Cả mặt hồ theo ông về trong túi áo.',
  },
  {
    id:'tuong', title:'Cánh hoa bên lối nhỏ', visit:'khmer',
    aim:'Dừng chân ở lối ngoài chùa Khmer. Tìm hai kỷ vật trên núi Tượng để ghép lại câu thơ.',
    finds:[['leaf','Lá xanh hình tim','Nửa dòng thơ “Lá xanh…”'],['flower','Cánh hoa hồng','Cuối dòng có hai chữ “cánh hồng”.']],
    question:'Ghép lại dòng thơ của ông. Dòng thơ mở đầu bằng màu lá và kết thúc bằng màu hoa.',
    options:['Lá xanh','cánh hồng','nâng nhẹ'], solution:[0,2,1], hint:'Bắt đầu bằng “Lá xanh”, kết bằng “cánh hồng”.',
    page:'Qua lối ngoài chùa, con khẽ kéo tay ông để cả hai đi chậm lại. Một cánh hoa vừa rơi trên lá. Con ghé tai ông đọc một câu thơ ngắn. Cả buổi chiều ông chỉ nhớ giọng con thì thầm.',
  },
  {
    id:'nuoc', title:'Ba hũ đường',
    aim:'Hỏi cô Ba ở hàng thốt nốt về bức vẽ trên giấy gói đường, rồi theo lối lên núi Nước.',
    finds:[['pencil','Bút màu mòn đầu','Trên nhãn có ba ô, ô giữa màu xanh.'],['flower','Hoa trên giấy gói','Hũ vẽ lá ở bên trái hũ xanh.']],
    question:'Có ba hũ xếp liền nhau. Hũ nắp xanh ở giữa, hũ vẽ lá ở bên trái. Hũ vẽ hoa ở đâu?',
    options:['Bên phải','Ở giữa','Bên trái'], solution:[0], hint:'Chỉ còn một chỗ trống sau khi xếp hũ lá và hũ nắp xanh.',
    page:'Con canh cho ba cái hũ trên giấy cao bằng nhau. Cô Ba hỏi hũ nào ngọt nhất. Con chỉ cái hũ méo nhất vì trong đó có dấu tay của ông. Ông giữ tờ giấy ấy lâu hơn cả ba hũ đường.',
  },
  {
    id:'nguho', title:'Năm vòng nước', visit:'rice',
    aim:'Qua con đường giữa đồng lúa, tìm ký hiệu cho năm vũng nước trong trò đếm của ông.',
    finds:[['shell','Vỏ ốc năm vân','Các vân được tô xen kẽ màu nâu và trắng.'],['compass','La bàn khắc số','Mặt sau khắc các số 1, 3 và 5.']],
    question:'Trên bản vẽ năm vũng nước, ông đánh dấu vũng thứ nhất rồi cách một vũng lại đánh dấu. Có mấy dấu tất cả?',
    options:['Hai dấu','Ba dấu','Năm dấu'], solution:[1], hint:'Đếm cả dấu ở vũng đầu tiên và vũng thứ năm.',
    page:'Ông vẽ năm vòng nước vào sổ. Con nhảy cóc từ vòng này sang vòng kia bằng hai đầu ngón tay. Những vòng tròn mực tím ngày đó giờ đã nhòe, còn ngón tay con chắc đã dài bằng tay ông.',
  },
  {
    id:'ket', title:'Mũi xuồng chỉ lối',
    aim:'Tìm chú Tư trên cầu gỗ Trà Sư. Lần theo hướng chú chỉ tới mỏm đá núi Két.',
    finds:[['boat','Xuồng giấy gấp đôi','Mũi xuồng chỉ về phía bắc.'],['compass','La bàn nhỏ của ông','Trên vành có dòng chữ “Quay phải hai lần”.']],
    question:'Mũi xuồng hướng bắc. Sau mỗi lần rẽ phải một góc vuông, mũi xuồng chỉ hướng nào? Xếp từ lúc bắt đầu đến sau hai lần rẽ.',
    options:['Đông','Nam','Bắc'], solution:[2,0,1], hint:'Từ bắc, một lần rẽ phải sẽ hướng về phía mặt trời mọc.',
    page:'Chiếc la bàn con làm bằng bìa đâu chỉ đúng hướng. Mũi kim cứ nghiêng về phía ông. Ông cất nó chung với cuốn sổ. Có những ngày đi thật xa, người ta chỉ cần biết mình muốn về bên ai.',
  },
]
export const ending = 'Tôi xếp bảy trang giấy theo những nếp gấp cũ. Ở gáy sổ còn một khoảng trống vừa đủ cho một trang mới. Tôi viết dòng đầu tiên bằng nét chữ của mình. “Ông ơi, hôm nay con đã về.”'

export const notes: Record<string,string> = {
  cam:'Từ lối lên núi Cấm, tôi nhìn thấy tháp chùa giữa hai tầng mây.',
  dai:'Hoa vàng dọc sống núi Dài giống những chấm màu trên bản vẽ của ông.',
  coto:'Qua những tán lá cam, tôi nhớ màu nước hồ dưới chân núi Cô Tô.',
  tuong:'Những tán cây hồng làm tôi chậm bước trên đường lên núi Tượng.',
  nuoc:'Từ ngọn đồi thấp, hàng thốt nốt trông như một hàng bút chì.',
  nguho:'Tôi đếm những hốc đá đọng nước trên đỉnh núi Dài Năm Giếng.',
  ket:'Nhìn từ đường mòn, mỏm đá nhô ra như đang dõi theo con xuồng.',
  view:'Chiếc ghế gỗ trên đường lên núi Cấm là nơi tôi bắt đầu nhớ lại những chuyến đi cùng ông.',
  vanlinh:'Tôi đứng ngoài ngắm các mái tháp chùa Vạn Linh và khẽ bước để giữ yên tĩnh.',
  dilac:'Tôi dừng chân từ xa, ngước nhìn nụ cười của tượng Phật Di Lặc trên núi Cấm.',
  tapa:'Một khoảng nước xanh lọt giữa những vách đá. Tôi ngồi yên đợi bóng núi hiện lên.',
  khmer:'Tôi ngắm mái chùa từ lối vào, nhường đường và giữ im lặng.',
  rice:'Từ căn chòi nhỏ, một đàn cò trắng bay qua con đường giữa hai hàng thốt nốt.',
  market:'Giữa hai dãy mái hiên là một lối nhỏ dẫn vào chợ. Tôi nhận ra mùi bánh mới, tiếng xe qua và những gương mặt quen trong nét vẽ của ông.',
  trasu:'Dọc cầu gỗ qua rừng tràm, tôi nhìn thấy bèo xanh và chiếc xuồng nép bên bờ.',
}

export type Progress = { visited:string[]; met:string[]; found:string[]; pages:string[] }
export const emptyProgress = (): Progress => ({ visited:[], met:[], found:[], pages:[] })
export type Spot = Place & {
  chapter:string
  home:string
  action:'talk'|'pick'|'page'
  model?:RelicKind
  person?:Person
  clue?:string
}
export const spots:Spot[] = []
export const objectives:Record<string,string[]> = {}
for (const chapter of chapters) {
  const id = chapter.id, peak = placeById[id], from = peak.approach
  const route:string[] = []
  const person = people.find(p=>p.chapter === id)
  if (person) {
    const home = placeById[person.home]
    spots.push({ ...home, ...person.position, id:person.role, chapter:id, home:home.id, name:person.name,
      action:'talk', alias:person.work, person, approach:person.role==='monk'?start:home.approach, look:person.role==='monk'?{x:0,z:30}:home })
    route.push(person.role)
  }
  if (chapter.visit) route.push(chapter.visit)
  chapter.finds.forEach(([model,name,clue],i)=>{
    const t = i===0 ? .29 : .65
    const z = from.z + (peak.z-from.z)*t
    const x = id==='cam' ? pathX(z) : from.x + (peak.x-from.x)*t
    const token = id+'-'+i
    spots.push({ ...peak, x, z, id:token, name, chapter:id, home:id, model, clue, alias:peak.alias, action:'pick' })
    route.push(token)
  })
  spots.push({ ...peak, chapter:id, home:id, model:'page', action:'page' })
  objectives[id]=[...route,id]
}

export const spotById = Object.fromEntries(spots.map(s=>[s.id,s])) as Record<string,Spot | undefined>
export const chapterById = Object.fromEntries(chapters.map(c=>[c.id,c])) as Record<string,Chapter>
export const actionRange = 2.8
export function goalFor(id:string):Place {
  return spotById[id] ?? placeById[id]
}
export function taskName(id:string) {
  const spot=spotById[id]
  const name=goalFor(id).name
  const label=name[0].toLocaleLowerCase('vi')+name.slice(1)
  if (!spot) return 'Đến '+label
  if (spot.action==='talk') return 'Gặp '+label
  if (spot.action==='pick') return 'Nhặt '+spot.name.toLocaleLowerCase('vi')
  return 'Giải đố trên '+spot.alias.replace(/^Núi /, 'núi ')
}
export function correctAnswer(chapter:string,answer:number[]) {
  const solution=chapterById[chapter]?.solution
  return !!solution && solution.length===answer.length && solution.every((v,i)=>v===answer[i])
}
export function isDone(p:Progress,id:string) {
  const item=spotById[id]
  if (!item) return p.visited.includes(id)
  return (item.action==='pick'?p.found:item.action==='talk'?p.met:p.pages).includes(id)
}
export function nextTask(p:Progress,chapter:string) {
  return objectives[chapter].find(id=>!isDone(p,id))
}
export function closestSpot(p:Progress, point:Point, target:string) {
  let best:Spot|undefined, range=actionRange
  for (const spot of spots) {
    if (spot.action!=='talk' && isDone(p,spot.id)) continue
    const d=distance(point,spot)
    if (d>actionRange) continue
    if (spot.id===target) return spot
    if (d<range) { range=d; best=spot }
  }
  return best
}

export const knownIds = {
  visited:places.map(p=>p.id), met:[...people,...vendors].map(p=>p.role),
  found:spots.filter(s=>s.action==='pick').map(s=>s.id), pages:chapters.map(c=>c.id),
}
