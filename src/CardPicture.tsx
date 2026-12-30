import { HillCard } from './HillCards'
import { VillageCard } from './VillageCards'
import { people } from './story'

export default function CardPicture({role}:{role:string}) {
  return people.some(p=>p.role===role) ? <HillCard role={role}/> : <VillageCard role={role}/>
}
