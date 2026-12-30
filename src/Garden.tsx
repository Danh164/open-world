import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, Color, DoubleSide, Fog, Group, InstancedMesh, Object3D, SRGBColorSpace, Vector3 as V } from 'three'
import { Batch, palm } from './Flora'
import { useGame } from './game'
import { randomSequence } from './terrain'
import { villageY } from './village'
import { weather } from './weather'

const wood=0x8f4a26, walnut=0x562e22, bamboo=0xe5a84e, straw=0xf7cc73
const jade=0x226b5a, chili=0xe04c21, green=0x559335, lime=0x9bbd36, tea=0x28663d
const tau=Math.PI*2
const p=(x:number,y:number,z:number)=>new V(x,y,z)
const radial=(a:number,r:number,h=0)=>p(Math.cos(a)*r,h,Math.sin(a)*r)
const add=(u:V,v:V)=>u.clone().add(v)

// Gộp các mảng gỗ, mây tre và lá cây theo tầm nhìn. Gốc tọa độ ở giữa bếp.
class Yard extends Batch {
  private dye=new Color()
  private rnd=randomSequence(410)
  panel(c:number,a:V,b:V,d:V,e:V,light=1) {
    this.face(a,b,d,this.dye.setHex(c),light)
    this.face(a,d,e,this.dye,light)
  }
  block(c:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    const corner=(u:number,v:number,t:number)=>p(x+u*w/2,y+v*h/2,z+t*d/2)
    for (const s of [-1,1]) {
      this.panel(c,corner(s,-1,-1),corner(s,-1,1),corner(s,1,1),corner(s,1,-1))
      this.panel(c,corner(-1,s,-1),corner(-1,s,1),corner(1,s,1),corner(1,s,-1))
      this.panel(c,corner(-1,-1,s),corner(-1,1,s),corner(1,1,s),corner(1,-1,s))
    }
  }
  pole(c:number,a:V,b:V,r:number,end=r,n=6) {
    this.stem(a,b,r,end,this.dye.setHex(c),n)
  }
  // Mặt cắt xoay quanh trục đứng, mỗi điểm gồm độ cao và bán kính.
  pot(c:number,o:V,profile:[number,number][],n=10) {
    for(let i=1;i<profile.length;i++) {
      const [y,r]=profile[i-1],[h,w]=profile[i]
      this.pole(c,add(o,p(0,y,0)),add(o,p(0,h,0)),r,w,n)
    }
  }
  fruit(c:number,o:V,r:number,h=r,d=r) {
    this.clump(o,p(r,h,d),this.dye.setHex(c),this.rnd)
  }
  leaf(c:number,a:V,b:V,width:number,bend:number) {
    const rib=a.clone().lerp(b,.49)
    const side=p(b.z-a.z,0,a.x-b.x).normalize().multiplyScalar(width)
    const mid=add(rib,p(0,bend,0))
    for(const s of [-1,1]) {
      const edge=rib.clone().addScaledVector(side,s)
      this.panel(c,a,edge,b,mid,1+s*.18)
    }
  }
  basket(o:V,r:number) {
    const at=(y:number)=>add(o,p(0,y*r,0))
    this.pole(0xbe7337,o,at(.51),r*.71,r,12)
    for (const y of [.13,.44]) this.pole(bamboo,at(y),at(y+.084),r*(.745+y*.56),r*(.787+y*.56),12)
    this.pole(0x946136,at(.47),at(.46),r*.97,0,12)
  }
}

function kitchen(shell:Yard,d:Yard,glow:Yard) {
  const rnd=randomSequence(190)
  shell.block(walnut,0,.08,0,5.84,.16,3.55)
  for(let i=-8;i<=8;i++) d.block(i%3?0xbf763a:0xd6884c,i*.34,.161,0,.33,.025,3.55)
  shell.block(0xad693b,0,1.53,-1.47,5.52,2.81,.12)
  for(let i=-14;i<=14;i++) {
    d.block(i%2?0xcd8844:0xc67b3d,i*.19,1.55,-1.37,.17,2.8,.048)
  }
  for(const s of [-1,1]) {
    const x=s*2.68
    for(const z of [-1.43,1.43]) {
      shell.pole(wood,p(x,0,z),p(x,3.1,z),.107,.094,8)
      d.pole(walnut,p(x,2.07,z),p(x-s*.75,2.89,z),.062)
      for(const y of [.26,.48,2.1,2.23,2.77]) d.pole(bamboo,p(x,y,z),p(x,y+.069,z),.119)
    }
    shell.block(walnut,0,2.89,s*1.45,5.9,.19,.17)
    shell.pole(wood,p(x,2.9,-1.91),p(x,2.9,1.91),.09)
    shell.block(jade,x,.56,0,.082,.8,2.84)
    d.block(0xfdbf58,x,1.02,0,.12,.068,2.85)
    // Bốn hàng lá chồng mép, nóc buộc lạt và diềm lá so le.
    shell.panel(0xb26d2e,p(-3.2,4.22,0),p(3.2,4.22,0),p(3.2,2.84,s*2.02),p(-3.2,2.84,s*2.02))
    shell.face(p(x,2.94,-1.73),p(x,4.19,0),p(x,2.94,1.73),new Color(wood))
    for(let k=0;k<4;k++) {
      const onRoof=(u:number,t:number)=>p(u,4.335-t*1.39-k*.018,s*t*2.09)
      for(let i=0;i<37;i++) {
        const u=(i-18)*.174
        const t=(k+1)*.25+.036+rnd()*.038
        const c=[0xda923e,0xe4a240,0xd59642,0xf2bc57,0xc87a33][Math.floor(rnd()*5)]
        d.panel(c,onRoof(u-.091,k/4),onRoof(u+.09,k/4),onRoof(u+.088,t),onRoof(u-.09,t+.02*rnd()),.95+.06*k)
        const a=onRoof(u-.09,t), b=onRoof(u+.09,t)
        d.face(a,b,add(onRoof(u,t),p(0,-.055-rnd()*.15,s*.034)),new Color(c),.88)
      }
    }
    d.pole(walnut,p(x,4.22,0),p(x,2.77,s*2.18),.074)
    // Đèn lồng dọc hiên.
    const o=p(s*2.12,2.19,1.73)
    d.pole(walnut,o,add(o,p(0,.8,0)),.014)
    d.pot(wood,o,[[-.29,.091],[-.22,.091],[.24,.09],[.29,.09]])
    glow.pot(0xff9634,o,[[-.22,.105],[-.1,.188],[.1,.188],[.22,.105]],8)
    glow.pot(0xffdb69,o,[[-.04,.193],[.04,.193]],8)
    d.pot(chili,o,[[-.46,.055],[-.27,.018]],6)
  }
  shell.block(wood,0,4.28,0,6.66,.17,.21)
  d.block(bamboo,0,4.37,0,6.64,.067,.2)
  shell.block(walnut,0,3.02,2.23,2.81,.71,.12)
  // Mẹt treo, kệ chén và chùm ớt trên vách sau.
  for(const x of [-1.92,-1.1,.05,.93]) {
    const o=p(x,2.1+rnd()*.21,-1.32)
    const r=.29+rnd()*.09
    d.pole(bamboo,o,add(o,p(0,0,.1)),r,r*.98,12)
    d.pole(0xd98b38,add(o,p(0,0,.101)),add(o,p(0,0,.12)),r*.93,0,12)
    for(let i=-2;i<=2;i++) d.block(0xf1af55,x+i*.084,o.y,-1.195,.017,r*1.5,.014)
  }
  d.block(walnut,0,1.44,-1.16,5.37,.103,.48)
  for(let i=-4;i<5;i++) {
    const o=p(i*.56,1.49,-1.12)
    if(i%2) {
      d.pot(i<0?jade:0xb04a1d,o,[[0,.12],[.21,.166],[.29,.096],[.31,.12],[.36,.12]])
      d.pot(straw,o,[[.34,.134],[.39,.13],[.404,0]])
    } else {
      for(const y of [0,.075,.15]) {
        d.pot(0xffecbb,add(o,p(0,y,0)),[[0,.09],[.12,.18],[.126,0]],8)
        d.pot(0x1c7190,add(o,p(0,y,0)),[[.072,.153],[.097,.169]],8)
      }
    }
  }
  for(const x of [1.55,1.97,2.34]) {
    d.pole(straw,p(x,2.26,-.84),p(x,2.89,-.84),.014)
    for(let i=0;i<8;i++){
      const at=p(x,2.55-i*.054,-.84)
      d.pole(i%2 ? chili : 0xfe7522,at,add(at,radial(i*2.4,.136,-.19)),.059,.006,5)
    }
  }
  // Bàn sơ chế với hai rổ rau, thớt, ống đũa và khăn rằn.
  for (const x of [-2.25,-.69,.65,2.28]) for (const z of [.93,1.57]) {
    shell.block(walnut,x,.52,z,.103,.84,.103)
  }
  shell.block(wood,0,.96,1.28,4.98,.184,.92)
  d.block(0xecad56,0,1.074,1.28,5.07,.064,.97)
  d.block(jade,0,.775,1.645,4.62,.205,.05)
  d.block(0xffbb49,0,.754,1.679,4.59,.038,.022)
  d.block(0xb73721,.14,.83,1.785,.65,.59,.025)
  d.block(0xb73721,.14,1.11,1.43,.65,.026,.71)
  for(let i=-2;i<=2;i++){
    d.block(0xffc994,.14+i*.132,.83,1.801,.034,.578,.011)
    d.block(0xffc994,.14,.83+i*.11,1.802,.65,.025,.011)
  }
  for(const x of [.92,1.84]){
    const o=p(x,1.105,1.29)
    d.basket(o,.438)
    for(let i=0;i<10;i++) {
      const t=i*2.4
      const at=add(o,radial(t,.22,.238))
      if (x<1) d.fruit(i%2?chili:0xff8d22,at,.113,.104)
      else d.leaf(i%2?green:lime,at,add(at,radial(t,.28,.186+.22*rnd())),.116,.065)
    }
  }
  const cup=p(-.45,1.103,1.1)
  d.pot(jade,cup,[[0,.11],[.29,.124]])
  for(let i=0;i<7;i++) d.pole(bamboo,cup,add(cup,radial(i,.12,.47+rnd()*.18)),.015)
  d.pole(0xc5884a,p(.065,1.122,1.3),p(.065,1.18,1.3),.245,.245,10)
  d.pole(0xf0bb78,p(.065,1.18,1.3),p(.065,1.182,1.3),.245,0,10)
  d.block(0xc3d3c9,.096,1.207,1.31,.327,.043,.14)
  d.block(walnut,-.176,1.214,1.31,.212,.06,.064)
  // Bếp lò đất nung, nồi gang và củi chụm vào miệng lò.
  const fire=p(-1.46,1.107,1.24)
  shell.pot(0xb84923,fire,[[0,.34],[.18,.394],[.38,.36],[.42,.4],[.46,.39]])
  d.block(0x402122,-1.46,1.33,1.62,.43,.295,.084)
  for(const s of [-1,0,1]) {
    const end=add(fire,p(.19*s,.063,.821-rnd()*.1))
    d.pole(wood,add(fire,p(0,.17,.28)),end,.059,.05,6)
    d.pole(bamboo,end,add(end,p(0,0,.008)),.05,0,6)
  }
  const iron=0x353537
  shell.pot(iron,fire,[[.437,.23],[.51,.34],[.755,.361],[.79,.39],[.83,.39]])
  d.pot(0x8e9989,fire,[[.82,.41],[.865,.403],[.96,.12],[.962,0]],12)
  d.pot(iron,fire,[[.954,.057],[1.03,.088],[1.04,0]],8)
  for(const s of [-1,1]) {
    d.pole(iron,add(fire,p(.29*s,.7,0)),add(fire,p(.526*s,.765,0)),.052)
    d.pole(iron,add(fire,p(.526*s,.75,0)),add(fire,p(.531*s,.835,0)),.047)
  }
  for(let i=0;i<9;i++) {
    const a=p(-1.96+i%4*.23,.29+Math.floor(i/4)*.18,.8)
    const b=add(a,p(.018,.021,.76+rnd()*.2))
    d.pole(walnut,a,b,.102)
    d.pole(0xebaa68,b,add(b,p(0,0,.01)),.085,0)
  }
}

function mango(shell:Yard,d:Yard,fruit:Yard) {
  const o=p(-9,0,3), elbow=add(o,p(.1,1.64,-.16))
  const rnd=randomSequence(1719)
  shell.pole(walnut,o,elbow,.313,.176,8)
  for(let i=0;i<9;i++) {
    const a=i*2.4, h=i<6?2.58+rnd()*.8:3.95+rnd()*.43
    const top=add(o,radial(a,i<6?1.85:.82,h))
    const joint=elbow.clone().lerp(top,.61).add(p(0,.32,0))
    shell.pole(wood,elbow,joint,.137,.082)
    shell.pole(wood,joint,top,.081,.047)
    shell.fruit([tea,0x388540,0x5f9c38,0x85a635][i%4],top,1.37,.99,1.29)
    if (i>=6) continue
    for(let k=0;k<3;k++) {
      const tip=add(top,radial(a-.58+.48*k,1.02,-.92))
      d.pole(0x6c7330,top,tip,.022,.009,4)
      for(const side of [-1,1]) {
        const stalk=add(tip,p(0,.33,0))
        d.leaf(side<0?tea:green,stalk,add(stalk,radial(a+side*1.35,.5,-.22)),.14,.065)
        const at=add(tip,radial(a+side*1.51,.107,-.164+.086*side))
        fruit.fruit(k===2?0xe3cb31:side===1?0xffbb15:0xff8d17,at,.124,.198,.132)
      }
    }
  }
}

function sugarPalm(shell:Yard,d:Yard,fruit:Yard) {
  const o=p(9,0,2), h=5.48
  const rnd=randomSequence(917)
  const crown=add(o,radial(rnd()*tau,h*.075,h))
  palm(shell,o,h,randomSequence(917),false)
  for(let i=0;i<5;i++) {
    const a=i*tau/5
    const tip=add(crown,radial(a,.615,-1.14))
    d.pole(0x868733,crown,tip,.052,.034)
    for(let k=0;k<5;k++) {
      const at=add(tip,radial(k*2.4,.164,-.125*k))
      fruit.fruit(k%2?0x553242:0x362337,at,.169,.195,.169)
      fruit.fruit(0xb3be45,add(at,p(0,.116,0)),.153,.103,.153)
    }
  }
  const basket=add(o,p(0,.01,.602))
  d.basket(basket,.517)
  for(let i=0;i<6;i++) {
    const at=add(basket,radial(i*2.4,i===5?0:.27,i===5?.52:.32))
    fruit.fruit(0x48253a,at,.163,.17)
    fruit.fruit(0xe59b32,add(at,p(0,.104,0)),.137,.088)
  }
}

function blossoms(shell:Yard,d:Yard,fruit:Yard) {
  const o=p(-8,0,11)
  shell.block(0x734128,o.x,.073,o.z,1.89,.15,1.83)
  for (const s of [-1,1]) {
    d.block(wood,o.x+s*.99,.11,o.z,.12,.22,2)
    d.block(wood,o.x,.11,o.z+s*.97,1.93,.22,.119)
  }
  const rnd=randomSequence(592)
  for(let i=0;i<12;i++) {
    const a=i*2.4
    const stem=add(o,radial(a,.49,.1))
    const top=add(o,radial(a,.81+.42*rnd(),1.36+rnd()*.89))
    shell.pole(tea,stem,top,.025,.014,4)
    shell.fruit(i%2?green:tea,add(stem,p(0,.47,0)),.46,.42,.4)
    for(let j=0;j<4;j++) {
      const b=a+1.64*j
      const start=stem.clone().lerp(top,.44+j*.17)
      const tip=add(start,radial(b,.57,.08+rnd()*.14))
      d.pole(green,start,tip,.011,.007,3)
      // Lá kép và từng chùm hoa vàng rủ xuống bên dưới ngọn.
      for(let k=0;k<6;k++) {
        const mid=start.clone().lerp(tip,k*.15+.09)
        for(const s of [-1,1]) {
          d.leaf(k%2?0x84b338:0x608f33,mid,add(mid,radial(b+s*1.21,.136,.023)),.041,.014)
        }
      }
      if(j===0) continue
      for(let k=0;k<3;k++) {
        const base=start.clone().lerp(tip,.46+.17*k)
        const end=add(base,radial(b,.055,-.159-k*.033))
        fruit.pole(0xe7a715,base,end,.011,.031,4)
        fruit.leaf(k===1?0xffc419:0xffdf23,base,add(end,radial(b,.09,.012)),.108,.023)
        fruit.leaf(0xffbf0c,end,add(end,radial(b,.13,.07)),.067,.018)
      }
    }
  }
}

function grain(shell:Yard,d:Yard,fruit:Yard) {
  const o=p(9,0,11)
  const rnd=randomSequence(1709)
  for(const x of [-.7,.7]) for (const z of [-.44,.44]) {
    d.pole(wood,add(o,p(x,0,z)),add(o,p(x,.86,z)),.061)
  }
  shell.block(0xad652e,9,.81,11,1.78,.14,1.18)
  for(let k=0;k<9;k++) d.block(bamboo,9,.89,10.47+k*.132,1.83,.049,.117)
  for(const s of [-1,1]){
    const at=add(o,p(s*.443,.913,0))
    d.basket(at,.43)
    fruit.fruit(s<0?0xffedb4:0xecad32,add(at,p(0,.206,0)),.404,.195,.4)
    for(let j=0;j<28;j++) {
      const r=.347*rnd()
      const u=add(at,radial(j*2.4,r,.404-r*r))
      fruit.pole(s<0?0xe7c595:0xffdd73,u,add(u,p(.044,.013,.032)),.022,.005,3)
    }
    const bag=add(o,p(s*.59,0,-.82))
    shell.pot(s<0?0xf9d189:0xdc9143,bag,[[0,.249],[.34,.335],[.56,.291],[.73,.105],[.84,.165],[.841,0]])
    d.pot(walnut,bag,[[.688,.164],[.731,.141]])
    d.pot(s<0?jade:chili,bag,[[.27,.335],[.325,.346]])
  }
  for(let j=0;j<2;j++) {
    const base=add(o,p(.88,0,j*.67+.12))
    for(let i=0;i<22;i++){
      const a=i*2.4
      const end=add(base,radial(a,.234*rnd(),.96+rnd()*.37))
      d.pole(bamboo,add(base,radial(a,.197)),end,.025,.018,3)
      fruit.pole(straw,end,add(end,radial(a,.16,.24)),.056,.011,4)
    }
    d.pot(chili,base,[[.45,.208],[.53,.209]])
  }
  // Bó lúa phơi trên sào, giữ hai chân chống cùng phía với giàn gạo.
  for (const s of [-1,1]) {
    const foot=p(9.71,0,11+s*.85)
    d.pole(wood,foot,add(foot,p(0,2.45,0)),.064)
    d.pole(bamboo,add(foot,p(0,2.2,0)),add(foot,p(0,2.34,0)),.075)
  }
  d.pole(bamboo,p(9.71,2.28,9.8),p(9.71,2.28,12.2),.058)
  for(let i=0;i<5;i++) {
    const at=p(9.71,2.31,10.36+i*.32)
    const mid=add(at,p(-.105,-.174,0))
    d.pole(straw,at,mid,.044,.051)
    d.pole(chili,mid,add(mid,p(0,-.049,0)),.065)
    for(let k=0;k<8;k++) {
      const end=add(mid,radial(k*.82,.12,-.36-rnd()*.11))
      d.pole(k%2?0xd88422:0xf8b035,mid,end,.023,.062,4)
      fruit.pole(straw,end,add(end,radial(k*.82,.052,-.156)),.068,.014,4)
    }
  }
}

function yardEdges(d:Yard) {
  const rnd=randomSequence(578)
  for (const side of [-1,1]) {
    // Bụi chuối sau mái lá. Mỗi tàu lá gập theo sống giữa.
    const base=p(side*2.49,0,-2.21)
    for (let j=0;j<2;j++) {
      const crown=add(base,p(side*(.71+j*.99),3.51-j*1.54,-.24))
      d.pole(0x738537,base,crown,.209,.081,7)
      for (let k=0;k<11;k++) {
        const angle=k*2.4
        const dir=radial(angle,1)
        const spine=(t:number)=>crown.clone().addScaledVector(dir,t*(1.93-j*.33))
          .add(p(0,t*(2.95-3.33*t+(k%3-1)*.71),0))
        const c=[tea,0x338939,0x649c35,0x8aad36][k%4]
        for (let m=0;m<5;m++) {
          const a=m/5,b=(m+1)/5
          for(const s of [-1,1]){
            const edge=(t:number)=>add(spine(t),radial(angle+Math.PI/2,.374*s*Math.sin(t*Math.PI),-.107))
            d.panel(c,spine(a),spine(b),edge(b),edge(a+.027),s<0?.78:1.08)
          }
        }
      }
    }
    // Bông trang trước hiên và lu nước có gáo dừa.
    const jar=p(side*2.595,.17,1.054)
    d.pot(0x974721,jar,[[0,.231],[.312,.372],[.56,.346],[.73,.233],[.78,.26]])
    d.pot(0xffbb58,jar,[[.52,.36],[.562,.359]])
    d.pot(jade,jar,[[.78,.259],[.79,.238],[.75,.21],[.751,0]])
    d.pole(wood,add(jar,p(.057,.73,0)),add(jar,p(side*.33,.97,.12)),.019)
    d.block(wood,side*2.75,.98,-.01,.37,.29,1.38)
    for(let i=0;i<20;i++){
      const at=p(side*(2.65+.15*rnd()),1.07,.95*rnd()-.49)
      const a=i*2.4
      const tip=add(at,radial(a,.426,.145+.473*rnd()))
      d.leaf(i%2?tea:green,at,tip,.15,.097)
      if(i%2) continue
      d.pole(green,at,tip,.018,.012,3)
      d.fruit(i%4?0xec4552:0xf76a31,tip,.119,.096)
    }
    // Đá bước dọc bậc bếp và những cụm cỏ non quanh gốc cây.
    for(let i=0;i<3;i++) d.fruit(i%2?0xbb9166:0xd9b681,p(side*(.49+i*.97),.004,2.08),.54,.04,.23)
    for(let i=0;i<17;i++){
      const angle=i*2.4
      const o=p(side*9+.47*Math.cos(angle),.025,(side<0?3:2)+.4*Math.sin(angle))
      d.leaf(i%3===0?tea:lime,o,add(o,radial(angle,.42,.28+.24*rnd())),.093,.124)
    }
    // Phên tre thấp tựa gốc cây, nằm về phía ngoài lối hái quả.
    const x=side*9.39
    const z=side<0?3:2
    for(let i=-2;i<=2;i++){
      const foot=p(x,0,z+i*.31)
      d.pole(wood,foot,add(foot,p(0,.67+.11*rnd(),0)),.048)
    }
    for(let i=0;i<5;i++) d.block(i%2?0xd69947:0xc38837,x+.042,.15+i*.089,z,.034,.077,1.32)
  }
  for(let i=0;i<108;i++){
    const o=p((rnd()-.5)*19,.012,2.33+10*rnd())
    const u=.028+rnd()*.074
    d.panel(i%3?0xd19960:0xf3c783,o,add(o,p(-u,.002,u*.37)),add(o,p(.031,.002,u*.74)),add(o,p(u,0,.024)))
  }
}

function sign() {
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=180
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#1f594b'
  ctx.fillRect(0,0,768,180)
  ctx.strokeStyle='#ffc769'
  ctx.lineWidth=6
  ctx.strokeRect(9,9,750,162)
  ctx.fillStyle='#fff2bd'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.font='bold 104px Georgia, serif'
  ctx.fillText('BẾP QUÊ',384,102,532)
  for(const x of [76,692]) {
    ctx.save()
    ctx.translate(x,90)
    ctx.rotate(Math.PI/4)
    ctx.fillStyle='#ffd167'
    ctx.fillRect(-12,-12,24,24)
    ctx.restore()
  }
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  return map
}

function makeYard() {
  const shell=new Yard(), detail=new Yard(), lights=new Yard(), flame=new Yard()
  const crops={mango:new Yard(),palm:new Yard(),flower:new Yard(),rice:new Yard()}
  kitchen(shell,detail,lights)
  mango(shell,detail,crops.mango)
  sugarPalm(shell,detail,crops.palm)
  blossoms(shell,detail,crops.flower)
  grain(shell,detail,crops.rice)
  yardEdges(detail)
  for (const s of [-1,0,1]) {
    const o=p(s*.091,0,0)
    flame.pole(0xff6322,o,add(o,p(-s*.067,.177+.049*(1-Math.abs(s)),0)),.096,.017)
    flame.pole(0xffcc3f,add(o,p(0,0,.043)),add(o,p(-s*.045,.108, .033)),.072,.009)
  }
  const count=shell.positions.length/3
  shell.positions=shell.positions.concat(detail.positions)
  shell.colors=shell.colors.concat(detail.colors)
  const harvest=Object.entries(crops).map(([role,g])=>({role,geometry:g.geometry()}))
  return {structure:shell.geometry(),count,lights:lights.geometry(),map:sign(),flame:flame.geometry(),harvest}
}

export function Garden({picked}:{picked:readonly string[]}) {
  const assets=useMemo(makeYard,[])
  const root=useRef<Group>(null!),near=useRef<Group>(null!),fire=useRef<Group>(null!)
  const smoke=useRef<InstancedMesh>(null!)
  const puff=useMemo(()=>new Object3D(),[])
  const quality=useGame(s=>s.quality)
  useEffect(()=>()=>assets.map.dispose(),[assets])
  useFrame(({camera,scene})=>{
    const d=Math.hypot(camera.position.x-111,camera.position.z-37)
    root.current.visible=d<Math.min(102,scene.fog instanceof Fog ? scene.fog.far+12 : 102)
    if (!root.current.visible) return
    near.current.visible=d<(quality==='low'?25:quality==='medium'?31:48)
    assets.structure.setDrawRange(0,near.current.visible?Infinity:assets.count)
    if (!near.current.visible) return
    const t=weather.elapsed
    fire.current.scale.set(.9+Math.sin(11*t)*.13,.85+Math.cos(15*t)*.27,1)
    for(let i=0;i<6;i++) {
      const a=(t*.69+i/6)%1
      puff.position.set(-1.46+.21*a*Math.sin(3*t+7*a),2.13+.68*a,1.24+.091*Math.sin(t*3+i))
      puff.scale.setScalar(.025+.115*Math.sin(a*Math.PI))
      puff.updateMatrix()
      smoke.current.setMatrixAt(i,puff.matrix)
    }
    smoke.current.instanceMatrix.needsUpdate=true
  })
  return <group ref={root} position={[111,villageY,31]} name="Vườn bếp">
    <mesh geometry={assets.structure} castShadow={quality==='high'} receiveShadow>
      <meshLambertMaterial vertexColors side={DoubleSide}/>
    </mesh>
    <group ref={near}>
      {assets.harvest.map(({role,geometry})=><mesh key={role} geometry={geometry} visible={!picked.includes(role)}>
        <meshLambertMaterial vertexColors side={DoubleSide}/>
      </mesh>)}
      <mesh geometry={assets.lights}><meshBasicMaterial vertexColors side={DoubleSide}/></mesh>
      <mesh position={[0,3.02,2.294]}>
        <planeGeometry args={[2.73,.653]}/>
        <meshBasicMaterial map={assets.map}/>
      </mesh>
      <group ref={fire} position={[-1.46,1.21,1.696]}>
        <mesh geometry={assets.flame}><meshBasicMaterial vertexColors side={DoubleSide}/></mesh>
      </group>
      <instancedMesh ref={smoke} args={[undefined,undefined,6]} frustumCulled={false}>
        <icosahedronGeometry args={[1,0]}/>
        <meshBasicMaterial color="#fff6d7" transparent opacity={.22} depthWrite={false}/>
      </instancedMesh>
    </group>
  </group>
}
