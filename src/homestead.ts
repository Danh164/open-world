import type { Place, Point } from './trails'

// Điểm tương tác nằm ngay trước bậc cửa, hàng rào và quầy trong nhà lồng.
export const farmStops=['home','field','coop','trade','dog'] as const
export type FarmStop=typeof farmStops[number]
type Destination=Place & {key:FarmStop; pitch:number; reach:number; span:number}
function stop(key:FarmStop,name:string,alias:string,x:number,z:number,front:number,pitch:number,span:number):Destination {
  return {id:'farm-'+key,key,name,alias,x,z,kind:'farm',approach:{x,z:front},pitch,reach:front-z+1.1,span}
}
export const farmSites={
  home:stop('home','Nhà mình','Vào nhà',89,87,90.8,-.09,4.3),
  field:stop('field','Luống bắp','Chăm bắp',79,93.9,96,.42,3.45),
  coop:stop('coop','Chuồng gà','Chăm gà',99,93.9,96,.4,3.45),
  trade:stop('trade','Quầy nông sản','Mua bán nông sản',88,36.8,39.45,-.04,1.48),
  dog:stop('dog','Nhà cún','Chăm cún',94,90.26,92.25,.32,1.35),
}
export const farmPlaces=Object.values(farmSites)
export const farmBuildings=[
  {x:89,z:84,width:9,depth:6,height:5},
  {x:79,z:91.6,width:6.6,depth:4.6,height:1.55},
  {x:99,z:91.6,width:6.6,depth:4.6,height:1.55},
  {x:94,z:89.45,width:1.72,depth:1.48,height:1.62},
]
export const inFarm=(x:number,z:number)=>x>=71 && x<=107 && z>=77 && z<=103
export function farmObstacle({x,z}:Point) {
  return inFarm(x,z) && farmBuildings.some(b=>{
    const dx=Math.max(Math.abs(x-b.x)-b.width/2,0)
    const dz=Math.max(Math.abs(z-b.z)-b.depth/2,0)
    return dx*dx+dz*dz<.315**2
  })
}
export function farmAt({x,z}:Point) {
  if (!inFarm(x,z) && !(x>86 && x<90 && z>36 && z<41)) return
  return farmPlaces.find(s=>Math.abs(x-s.x)<=s.span && z>=s.z && z<=s.z+s.reach)
}
