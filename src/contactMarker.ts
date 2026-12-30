import { Part } from './Traveler'

// Dùng cùng hình cho biển ở các sạp chợ và người đứng bên đường.
export function contactMarker(ready:boolean) {
  const part=new Part()
  part.oval('#ffda81',[0,0,0],[.183,.179,.025],14)
  part.oval('#174637',[0,0,.012],[.165,.161,.025],14)
  if (ready) {
    const ribbon='#ffe289'
    part.box('#ed6338',[0,-.037,.046],[.174,.114,.022])
    part.box('#ff9956',[0,.019,.05],[.198,.04,.022])
    part.box(ribbon,[0,-.028,.063],[.036,.135,.012])
    for (const side of [-1,1]) {
      part.rod(ribbon,[0,.04,.05],[side*.045,.087,.05],.014,5)
      part.rod(ribbon,[side*.045,.087,.05],[side*.068,.052,.05],.014,5)
      part.rod(ribbon,[side*.068,.052,.05],[0,.04,.05],.014,5)
    }
  } else {
    for (const x of [-.072,0,.072]) part.oval('#fff6cc',[x,0,.04],[.021,.021,.01],5)
  }
  return part
}
