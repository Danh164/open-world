import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Fog, Group, Mesh, MeshBasicMaterial,
  SRGBColorSpace, Vector3 as V,
} from 'three'
import { marketStoolOffset } from './rest'
import { Batch, palm } from './Flora'
import { calendar } from './calendar'
import { useGame } from './game'
import { randomSequence, smooth } from './terrain'
import { marketOpen, stalls, villageY } from './village'

type P = [number, number, number]
const timber=0x804126, dark=0x4a2b23, gold=0xffbf52, cane=0xd69a51, jade=0x1d6e65
const ivory=0xffedc2, clay=0xc74524, leaf=0x5c963d
const cloth=[0xe36225,0x2e9b94,0x829f31,0xd34540]
const tau=Math.PI*2
const signs=[0x864023,0x105955,0x44612f,0x933c32,0x914725]

// Đổi hệ trục theo mặt tiền mỗi quầy rồi gộp đồ đạc vào lưới chung của chợ.
class Workshop extends Batch {
  private x=0
  private z=0
  private facing=0
  private tint=new Color()
  private rnd=randomSequence(8714)

  move(x:number,z:number,face=0) {
    this.x=x
    this.z=z
    this.facing=face
  }
  at([u,y,v]:P) {
    return this.facing ? new V(this.x+this.facing*v,y,this.z-this.facing*u) : new V(this.x+u,y,this.z+v)
  }
  plane(tone:number,...points:P[]) {
    const a=this.at(points[0]), c=this.tint.setHex(tone)
    let b=this.at(points[1])
    for (let i=2;i<points.length;i++) {
      const end=this.at(points[i])
      this.face(a,b,end,c)
      b=end
    }
  }
  box(tone:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    const ring=(a:number):P[]=>[[x-w/2,a,z-d/2],[x+w/2,a,z-d/2],[x+w/2,a,z+d/2],[x-w/2,a,z+d/2]]
    const base=ring(y-h/2), top=ring(y+h/2)
    this.plane(tone,...base)
    this.plane(tone,...top)
    for (let i=0;i<4;i++) this.plane(tone,base[i],base[(i+1)%4],top[(i+1)%4],top[i])
  }
  rail(tone:number,a:P,b:P,r:number,end=r,n=5) {
    this.stem(this.at(a),this.at(b),r,end,this.tint.setHex(tone),n)
  }
  oval(tone:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    this.clump(this.at([x,y,z]),new V(w,h,d),this.tint.setHex(tone),this.rnd)
  }
  disk(tone:number,x:number,y:number,z:number,r:number,n=10) {
    const ring:P[]=[]
    for (let i=0;i<n;i++) ring.push([x+r*Math.cos(i*tau/n),y,z+r*Math.sin(i*tau/n)])
    this.plane(tone,...ring)
  }
}

// Biển gỗ trên nhà lồng và bốn sạp dùng chung một ảnh ghép vẽ tại chỗ.
class Boards extends Workshop {
  private uv:number[]=[]
  private canvas=document.createElement('canvas')

  constructor(){
    super()
    this.canvas.width=1024
    this.canvas.height=640
  }
  paint(index:number,label:string,y:number,z:number,w:number,h:number) {
    const ctx=this.canvas.getContext('2d')!
    const main=index===0
    const left=main ? 0 : ((index-1)%2)*512
    const top=main ? 0 : 256+Math.floor((index-1)/2)*128
    const width=main ? 1024 : 512, height=main ? 256 : 128
    ctx.save()
    ctx.translate(left,top)
    ctx.fillStyle=main ? '#12564c' : '#'+signs[index-1].toString(16)
    ctx.fillRect(0,0,width,height)
    ctx.strokeStyle='#ffbf65'
    ctx.lineWidth=main ? 7 : 4
    ctx.strokeRect(10,10,width-20,height-20)
    ctx.fillStyle='#ffe8a4'
    for(const px of [width*.077,width*.923]){
      ctx.save()
      ctx.translate(px,height/2)
      ctx.rotate(Math.PI/4)
      ctx.fillRect(-height*.05,-height*.05,height*.1,height*.1)
      ctx.restore()
    }
    ctx.font=main?'bold 144px Georgia, serif':'bold 65px "Be Vietnam Pro", sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.shadowOffsetY=main?6:3
    ctx.shadowColor='#382519'
    ctx.fillStyle='#fff1b3'
    ctx.fillText(label,width/2,height*.55,width*.75)
    ctx.restore()
    this.plane(0xffffff,[-w/2,y-h/2,z],[w/2,y-h/2,z],[w/2,y+h/2,z],[-w/2,y+h/2,z])
    const l=(left+2)/1024,r=(left+width-2)/1024,b=1-(top+height-2)/640,t=1-(top+2)/640
    this.uv.push(l,b,r,b,r,t,l,b,r,t,l,t)
  }
  build() {
    const g=this.geometry()
    g.setAttribute('uv',new Float32BufferAttribute(this.uv,2))
    const map=new CanvasTexture(this.canvas)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    return {g,map}
  }
}

function lantern(detail:Workshop,glow:Workshop,x:number,y:number,z:number,scale=1) {
  detail.rail(dark,[x,y+.18*scale,z],[x,y+.54*scale,z],.019)
  for(const s of [-1,1]) {
    detail.rail(timber,[x,y+s*.19*scale,z],[x,y+s*.25*scale,z],.128*scale)
    glow.rail(0xffb440,[x,y+s*.02*scale,z],[x,y+s*.2*scale,z],.19*scale,.125*scale,8)
  }
  glow.rail(0xffec98,[x,y-.02*scale,z],[x,y+.02*scale,z],.19*scale,.19*scale,8)
  detail.rail(clay,[x,y-.25*scale,z],[x,y-.43*scale,z],.018,.041)
}

function hall(g:Workshop,d:Workshop,glow:Workshop,boards:Boards) {
  for (const layer of [g,d,glow,boards]) layer.move(88,33)
  g.box(0xc09064,0,.14,0,16,.32,7.58)
  g.box(0x744028,0,1.85,-.65,15.7,3.28,6)
  g.box(0xeca460,0,3.31,0,16.1,.47,7.5)
  g.box(dark,0,3.03,3.57,16.2,.2,.35)
  g.box(jade,0,3.29,3.79,16.2,.25,.11)
  g.box(gold,0,3.14,3.84,16.3,.048,.1)
  for (const s of [-1,1]) {
    const z=s*4.14
    g.plane(0xc84926,[-8.48,3.5,z],[8.48,3.5,z],[8.48,5.37,0],[-8.48,5.37,0])
    g.plane(0x783a28,[s*8,3.44,-4.14],[s*8,3.44,4.14],[s*8,5.37,0])
    g.box(0x8c3322,0,3.47,z,17,.18,.16)
    for(let i=0;i<44;i++){
      const x=-8.34+i*.385
      if (s===1 && Math.abs(x)<3.5) continue
      d.rail(i%3 ? 0xe86434:0xee7941,[x,3.53,z],[x,5.39,0],.054,.054,4)
    }
  }
  g.box(0xf8a44c,0,5.39,0,17,.18,.26)
  // Mái đầu hồi cao, lam gió và viền gỗ hai lớp.
  g.box(0x963d28,0,4.11,0,7.32,2.03,7.62)
  for (const s of [-1,1]) {
    g.plane(0xa74b2e,[-3.66,5.1,s*3.81],[0,7.2,s*3.81],[3.66,5.1,s*3.81])
    g.plane(clay,[s*4.08,4.93,4.28],[s*4.08,4.93,-4.14],[0,7.25,-4.14],[0,7.25,4.28])
    for(let i=0;i<17;i++) d.rail(0xf47437,[s*4.08,4.96,i*.5-4],[0,7.29,i*.5-4],.06,.06,4)
    for (const [h,c,r] of [[4.8,timber,.17],[4.98,0xffb558,.10],[5.105,clay,.065]]) {
      g.rail(c,[s*4.11,h,4.25],[0,h+2.33,4.25],r,r,5)
    }
    g.box(0x6a301d,s*3.6,4.05,3.87,.22,1.81,.23)
    for(let i=0;i<5;i++){
      d.box(0x6b3224,s*(2.71+i*.14),4.3,3.83,.06,1.12,.11)
    }
    d.rail(gold,[s*3.37,5.08,3.91],[0,6.94,3.91],.042)
    d.rail(gold,[0,5.08,3.91],[s*3.37,5.08,3.91],.042)
    lantern(d,glow,s*3.05,3.9,4.08,1.28)
  }
  g.box(0xf89146,0,7.25,0,.19,.18,8.8)
  for(let j=0;j<6;j++){
    const y=5.27+.2*j,w=3.1-.4*j
    d.box(dark,0,y,3.84,w,.17,.09)
    d.box(jade,0,y+.055,3.92,w+.12,.083,.16)
  }
  g.box(dark,0,4.33,3.95,5.46,1.4,.22)
  boards.paint(0,'CHỢ QUÊ',4.33,4.071,5.33,1.29)
  for(let i=-3;i<=3;i++) {
    const x=2.24*i
    g.box(dark,x,1.51,2.37,1.98,2.43,.06)
    glow.box(0xffb244,x,2.38,2.425,1.85,.57,.037)
    for(let k=-2;k<=2;k++) d.box(timber,x+k*.32,2.38,2.459,.052,.61,.04)
    for(const s of [-1,1]) {
      d.box(i%2?0x186558:0x965537,x+s*.464,1.17,2.41,.9,1.73,.024)
      for(let k=0;k<4;k++) d.box(i%2?0x46887a:0x824326,x+s*(.09+.23*k),1.17,2.45,.041,1.73,.055)
      d.box(cane,x+s*.463,1.45,2.46,.9,.077,.056)
    }
  }
  for(let i=0;i<=7;i++){
    const x=2.24*(i-3.5)
    g.box(0x6b3723,x,1.56,3.49,.19,3.02,.2)
    d.box(0xe6ba81,x,.51,3.49,.31,.58,.34)
    d.box(0xd39143,x,.87,3.49,.26,.15,.25)
    for(const s of [-1,1]) d.rail(0xa7653a,[x,2.39,3.5],[x+.6*s,2.99,3.5],.081)
    if (i%2===0) lantern(d,glow,x+1.1,2.47,3.56)
  }
  // Quầy nông sản nằm trong mái hiên, sát mặt trước nhà lồng.
  d.box(dark,0,2.71,3.73,2.95,.72,.13)
  boards.paint(5,'NÔNG SẢN',2.71,3.81,2.86,.65)
  d.box(timber,0,.58,3.2,2.03,.85,.98)
  d.box(cane,0,1,3.2,2.1,.1,1.03)
  for(let i=-4;i<=4;i++) d.box(0xb16a38,i*.218,.6,3.71,.186,.67,.06)
  // Hàng thốt nốt phía sau nhà lồng, chừa lối đi trước các sạp.
  const random=randomSequence(721)
  for(const side of [-1,1]){
    palm(g,new V(88+side*9.1,0,32),side<0 ? 7.3 : 8.4,random,false)
    palm(d,new V(88+side*10.5,0,30.5),5.35,random,false)
  }
}

// Vạt bạt hơi võng giữa hai thanh tre, viền rủ ở mép trước và sau.
function stall(g:Workshop,d:Workshop,glow:Workshop,boards:Boards,index:number) {
  const {x,z,face,name}=stalls[index]
  for (const layer of [g,d,glow,boards]) layer.move(x,z,face)
  const hue=cloth[index]
  for (const side of [-1,1]) {
    for (const depth of [-1.53,1.55]){
      const u=side*2.27
      g.rail(0x9a6438,[u,0,depth],[u,2.79,depth],.07)
      d.rail(cane,[u,2.04,depth],[u-.5*side,2.55,depth],.045)
      d.rail(cane,[u,2.41,depth],[u,2.49,depth],.09)
    }
    g.rail(timber,[-2.6,2.46,side*1.64],[2.6,2.46,side*1.64],.054)
    d.rail(timber,[side*2.26,2.41,1.8],[side*2.26,3.08,-.45],.064)
    d.rail(timber,[side*2.26,2.5,-1.89],[side*2.26,3.08,-.45],.064)
    d.rail(dark,[side*.73,2.42,1.96],[side*.73,2.51,1.65],.018)
    lantern(d,glow,side*1.91,1.99,1.64,.85)
  }
  for(let j=0;j<13;j++){
    const a=-2.7+5.4*j/13,b=-2.7+5.4*(j+1)/13
    const shade=j%2 ? 0xffedc9:hue
    g.plane(shade,[a,2.52,-1.9],[b,2.52,-1.9],[b,3.15,-.45],[a,3.15,-.45])
    g.plane(shade,[a,3.15,-.45],[b,3.15,-.45],[b,2.66,1.0],[a,2.66,1.0])
    g.plane(shade,[a,2.66,1.0],[b,2.66,1.0],[b,2.45,1.9],[a,2.45,1.9])
    for(const side of [-1,1]){
      const y=side>0 ? 2.45:2.52, v=side*1.9
      g.plane(shade,[a,y,v],[b,y,v],[b,y-.135,v],[(a+b)/2,y-.226,v],[a,y-.135,v])
    }
  }
  g.box(dark,0,2.22,1.956,1.97,.51,.082)
  boards.paint(index+1,name,2.22,2.003,1.92,.476)
  // Mặt quầy dài 4,4 m, cách nền 86 cm.
  g.box(0x80422a,0,.416,1.12,4.29,.79,.98)
  g.box(0xe6b578,0,.808,1.12,4.4,.104,1.05)
  g.box(timber,0,.62,-1.33,4.4,1.24,.7)
  d.box(cane,0,1.21,-1.33,4.53,.1,.79)
  for(let i=0;i<9;i++) {
    const x=(i-4)*.48
    d.box(i%2 ? 0xad6035:0x995332,x,.58,-1.335,.446,1.05,.73)
  }
  for (let j=0;j<19;j++) d.box(j%2 ? 0xba7943:0xa06133,.222*(j-9),.418,1.62,.209,.69,.027)
  d.box(timber,0,.118,1.649,4.34,.09,.052)
  d.box(hue,0,.642,1.644,2.17,.305,.046)
  d.box(ivory,0,.54,1.67,2.17,.032,.012)
  for(const side of [-1,1]){
    d.box(timber,side*2.12,.432,1.646,.121,.664,.055)
    d.box(timber,0,1.24+side*.35,-1.57,4.36,.058,.08)
    // Hông sạp ghép nan gỗ và treo một chậu hoa nhỏ dưới giàn bạt.
    const u=side*2.2
    for (let i=0;i<4;i++) d.box(0xad6232,u,.187+i*.262,-1.33,.054,.23,.691)
    d.rail(cane,[u,.11,-1.63],[u,1.09,-1.02],.04)
    for (const k of [-1,1]) d.rail(timber,[u,2.71,-.87],[u,1.84,-.87+k*.19],.014,.014,3)
    d.rail(0xaa4530,[u,1.59,-.87],[u,1.87,-.87],.118,.203,8)
    d.rail(0xffac58,[u,1.82,-.87],[u,1.89,-.87],.212,.212,8)
    for (let i=0;i<5;i++) {
      const z=-.87+.198*Math.cos(i*2.5), x=u+.198*Math.sin(i*2.5)
      d.oval(i%2 ? 0x5c9f38:0x3f7831,x,1.88,z,.15,.124,.16)
      d.oval(i%2 ? gold:ivory,x,1.99+i*.014,z,.064,.06,.058)
    }
  }
}

function basket(g:Workshop,x:number,y:number,z:number,r:number) {
  g.rail(0xc8853b,[x,y,z],[x,y+.13,z],r*.78,r,10)
  g.rail(0xf8c272,[x,y+.117,z],[x,y+.16,z],r*1.03,r*1.03,10)
  g.disk(0xa16a34,x,y+.16,z,r*1.03)
  for(let j=0;j<8;j++){
    const a=j*tau/8, u=r*Math.sin(a), v=r*Math.cos(a)
    g.rail(0x966034,[x+u*.78,y,z+v*.78],[x+u,y+.11,z+v],.012,.012,3)
  }
}

function produce(g:Workshop,index:number) {
  const {x,z,face}=stalls[index]
  g.move(x,z,face)
  const random=randomSequence(43+index)
  const fruit=[0xfea121,0x90b543,0xec543c,0xf9c131]
  for(let j=0;j<4;j++) {
    const u=-1.765+j*.89, v=1.12+(j%2 ? -.055:.055)
    if (index===3 && j===1) {
      // Nồi nước dùng, nắp hé và muôi cán dài.
      g.rail(0x456465,[u,.86,v],[u,1.38,v],.327,.373,12)
      g.rail(0xd2dbd0,[u,1.365,v],[u,1.4,v],.396,.396,12)
      g.disk(0xefaa4b,u,1.4,v,.396,12)
      g.rail(0x9fb9af,[u,1.406,v-.09],[u,1.49,v-.09],.329,.165,12)
      g.disk(0xcadcd2,u,1.49,v-.09,.165)
      g.rail(dark,[u,1.49,v-.09],[u,1.56,v-.09],.052)
      g.rail(0xfff4d1,[u+.1,1.398,v+.23],[u+.27,1.815,v+.24],.022)
      continue
    }
    basket(g,u,.86,v,.399)
    if (index===3 && j===0) {
      for(let i=0;i<3;i++){
        const a=u+.15*(i-1)
        g.rail(0xa0c4cd,[a,1.065,v-.201],[a,1.092,v+.167],.043,.092,7)
        g.rail(0x8cafb5,[a,1.092,v+.167],[a,1.071,v+.25],.092,.02,7)
        g.oval(dark,a+.022,1.17,v+.162,.015,.016,.015)
        g.plane(0x5f878e,[a,1.05,v-.13],[a-.079,1.13,v-.29],[a+.08,1.13,v-.28])
      }
      continue
    }
    for(let k=0;k<13;k++){
      const a=k*2.4+j, r=.295*Math.sqrt(k/13), top=1.245-r*.5
      const b=u+Math.cos(a)*r, c=v+Math.sin(a)*r
      if (index===0){
        const cake=j%2 ? 0xffaf36 : 0xffdd84
        g.rail(leaf,[b,top-.09,c],[b,top-.012,c],.081,.109,6)
        g.oval(cake,b,top,c,.103,.07,.103)
        if(k%2===1) g.oval(ivory,b,top+.052,c,.061,.024,.059)
      } else if (index===1) {
        g.oval(fruit[j],b,top,c,.113,j===3?.162:.107,.116)
        if (k%2) g.plane(leaf,[b,top+.09,c],[b+.057,top+.171,c-.051],[b+.15,top+.175,c])
      } else {
        const vegetable=[0x5f8e32,0xe06920,0x8dc647,0x7b4673][j]
        if(index===3 && j===3) {
          if(k>2) continue
          const bx=u+.205*(k-1)
          g.rail(ivory,[bx,1.022,v],[bx,1.21,v],.07,.147,9)
          g.disk(0xedaa66,bx,1.21,v,.147)
          g.oval(leaf,bx,1.219,v,.08,.026,.08)
          g.rail(timber,[bx,1.2,v],[bx+.046,1.426,v-.08],.008)
        } else {
          g.oval(vegetable,b,top,c,.087,.143,.10)
          const dx=Math.cos(a)*.1
          g.plane(k%2?leaf:0xa7c844,[b,top+.105,c],[b+dx-.048,top+.184+random()*.105,c-.071],
            [b+dx+.05,top+.252,c+.045])
        }
      }
    }
  }
  // Cân đồng hồ và đĩa cân.
  g.box(jade,1.74,.939,1.14,.535,.147,.49)
  g.rail(jade,[1.74,1.012,1.14],[1.74,1.39,1.14],.18,.085)
  g.rail(0xc4dad7,[1.74,1.38,1.14],[1.74,1.481,1.14],.171,.309,10)
  g.disk(0x859f9d,1.74,1.482,1.14,.309)
  g.rail(0x1b4b41,[1.74,1.183,1.19],[1.74,1.183,1.334],.183,.183,12)
  const dial:P[]=[]
  for(let i=0;i<12;i++) dial.push([1.74+.181*Math.sin(i*tau/12),1.183+.181*Math.cos(i*tau/12),1.34])
  g.plane(ivory,...dial)
  g.rail(clay,[1.74,1.183,1.36],[1.687,1.318,1.36],.015,.009)
  for(const side of [-1,1]){
    const b=side*1.49
    for(let i=0;i<3;i++) basket(g,b,1.26+i*.113,-1.29,.31)
    g.rail(cane,[side*1.977,1.24,-1.28],[side*1.977,1.59,-1.28],.111,.097)
    for (let i=0;i<6;i++){
      const u=side*(1.86+.16*random()), v=-1.32+.081*random()
      g.rail(0xfdd695,[u,1.55,v],[u+random()*.1,1.79+.15*random(),v-.055],.009,.009,3)
    }
  }
}

// Ghế thấp sát quầy vẫn còn khi người bán đã dọn hàng.
function seats(g:Workshop) {
  for (const side of [-1,1]) {
    const x=side*marketStoolOffset
    g.box(cane,x,.446,-.02,.54,.094,.49)
    for(const i of [-1,1]) for(const j of [-1,1])
      g.rail(timber,[x+i*.194,.411,j*.167],[x+i*.237,0,j*.19],.043,.038,4)
  }
}

function bunting(g:Workshop) {
  g.move(88,50.31)
  for(const side of [-1,1]) g.rail(cane,[side*4.48,2.32,0],[side*4.48,4.94,0],.047,.032)
  const point=(k:number):P=>[(k-.5)*8.96,4.1+3.1*(k-.5)**2,0]
  const colors=[0xf6ad2e,0xef5436,0x1d917e,0xffce56,0x5e92b9]
  for(let i=0;i<17;i++){
    const [u,y]=point((i+.5)/17)
    g.rail(timber,point(i/17),point((i+1)/17),.014,.014,3)
    g.plane(colors[i%5],point((i+.133)/17),point((i+.857)/17),[u+.046,y-.427,.08+i%3*.038])
  }
}

// Viền gạch tàu trước sạp, dấu bánh xe và sỏi nhỏ dùng chung lưới chi tiết.
function paving(g:Workshop) {
  g.move(88,58)
  const rnd=randomSequence(871)
  const tiles=[0xc47953,0xce855e,0xd69065,0xc8805c]
  for (const side of [-1,1]) {
    for (let i=0;i<30;i++) {
      const z=-21.05+i*.47
      for (let j=0;j<2;j++) {
        const x=side*(3.63+j*.48)
        const c=tiles[Math.floor(rnd()*tiles.length)]
        g.plane(c,[x-.23,.009,z],[x-.23,.009,z+.45],[x+.23,.009,z+.45],[x+.23,.009,z])
      }
    }
    for (let i=0;i<32;i++) {
      const x=-37+i*2.35+rnd()*.5
      const z=side*(1.42+.095*Math.sin(x*.46))
      const len=.65+rnd()*1.64
      const width=.025+rnd()*.055
      g.plane(0xc88e59,[x,.008,z],[x+len*.38,.008,z+width],[x+len,.008,z],[x+len*.5,.008,z-width])
    }
  }
  for (let i=0;i<320;i++) {
    const yard=i<96
    const x=(rnd()-.5)*(yard?7.1:76)
    const z=yard ? -5-rnd()*16 : (rnd()-.5)*8.3
    const w=.025+.088*rnd()
    const c=i%4===0?0xedbb7e:0xc48a56
    g.plane(c,[x-w,.007,z],[x-w*.44,.009,z+.45*w],[x+w,.007,z+w*.12],[x+.17*w,.007,z-.43*w])
  }
}

function marketplace() {
  const shell=new Workshop(), trim=new Workshop(), goods=new Workshop(), lights=new Workshop()
  const boards=new Boards()
  hall(shell,trim,lights,boards)
  for (let i=0;i<stalls.length;i++) {
    stall(shell,trim,lights,boards,i)
    seats(trim)
    produce(goods,i)
  }
  goods.move(88,36.18)
  for (const side of [-1,1]) {
    const x=side*.49
    goods.rail(cane,[x,1.04,0],[x,1.28,0],.32,.45,12)
    for (let i=0;i<9;i++) {
      const a=i*tau/9
      goods.oval(side===1?ivory:i%2?gold:leaf,x+.285*Math.sin(a),1.29,.285*Math.cos(a),.105,.14,.102)
    }
    goods.oval(side===1?ivory:gold,x,1.42,0,.16,.18,.14)
  }
  bunting(trim)
  paving(trim)
  const {g,map}=boards.build()
  return {
    shell:shell.geometry(),trim:trim.geometry(),goods:goods.geometry(),lights:lights.geometry(),labels:g,map,
  }
}

export function Market() {
  const assets=useMemo(marketplace,[])
  const quality=useGame(s=>s.quality)
  const root=useRef<Group>(null!), near=useRef<Group>(null!)
  const goods=useRef<Mesh>(null!)
  const lamps=useRef<Mesh<BufferGeometry,MeshBasicMaterial>>(null!)
  useEffect(()=>()=>{ for(const asset of Object.values(assets)) asset.dispose() },[assets])
  useFrame(({camera,scene})=>{
    const d=Math.hypot(camera.position.x-88,camera.position.z-42)
    root.current.visible=d<Math.min(120,scene.fog instanceof Fog ? scene.fog.far+16:120)
    if (!root.current.visible) return
    const radius=quality==='high'?63:quality==='medium'?44:33
    near.current.visible=d<radius
    goods.current.visible=d<radius*.79 && marketOpen(calendar.hour)
    const dusk=1-smooth(-.21,.13,Math.sin((calendar.hour-6)*Math.PI/12))
    lamps.current.material.color.setScalar(.33+.81*dusk)
  })
  return <group ref={root} position-y={villageY}>
    <mesh geometry={assets.shell} receiveShadow castShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <group ref={near}>
      <mesh geometry={assets.trim} receiveShadow>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <mesh geometry={assets.goods} ref={goods}>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <mesh geometry={assets.lights} ref={lamps}>
        <meshBasicMaterial vertexColors side={DoubleSide}/>
      </mesh>
      <mesh geometry={assets.labels}>
        <meshBasicMaterial map={assets.map}/>
      </mesh>
    </group>
  </group>
}
