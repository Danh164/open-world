// Màu da, áo và tóc theo Locals, Residents và Traveler.
const looks = {
  monk:      ['#db9462','#b45528','#614439',  0],
  herbalist: ['#dc9267','#644073','#42313b', -3],
  sugar:     ['#e89b6b','#f6c46c','#34262a',  3],
  boat:      ['#c27a4e','#286677','#393135', -2],
  baker:     ['#e8a06b','#ce4432','#38272b',  3],
  orchard:   ['#e8a06b','#258579','#38272b', -3],
  greens:    ['#e8a06b','#6a62a9','#38272b', -2],
  broth:     ['#e8a06b','#4278ad','#38272b',  2],
  player:    ['#eaa070','#fff0cb','#30232a', -2],
} as const
type Role=keyof typeof looks

function Collar({role}:{role:Role}) {
  if (role==='monk') return <>
    <path fill="#e28a37" d="M18 82L40 69L55 76L64 69L77 80L53 100H39Z"/>
    <path fill="#923e1e" d="M34 72L70 100H51L22 78Z"/>
    <path fill="#f4a03a" d="M27 76L59 100H48L21 80Z"/>
  </>
  if (role==='player'||role==='boat') return <>
    {role==='player' && <path fill="#743c27" d="M20 80L29 76L34 100H23ZM80 80L71 76L66 100H77Z"/>}
    <path fill={role==='player'?'#e73c2b':'#f5dca1'} d="M32 68L48 75L66 68L72 78L52 87L44 85L41 100H30L35 82L28 77Z"/>
    <path fill={role==='player'?'#a42b29':'#326368'} d="M29 77L46 82L70 75L72 78L52 87L44 85L34 82ZM34 88L42 90V93L33 91ZM32 95L41 97V100L31 98Z"/>
  </>
  if (role==='sugar') return <path fill="#a54238" d="M23 78L30 75L39 93H61L70 75L77 78L68 100H32ZM36 70L50 76L64 70L66 77L50 85L34 77Z"/>
  return <>
    <path fill={role==='herbalist'?'#d585a4':'#f9dd98'} d="M31 74L37 71L50 78L63 71L69 74L50 86Z"/>
    <circle cx="50" cy="92" r="2.2" fill="#ffcb68"/>
  </>
}

function Hat({role}:{role:Role}) {
  if (role==='boat') return <>
    <path fill="#d79846" d="M6 33L21 28L29 11L35 7H65L71 11L79 28L94 33L90 37L9 36Z"/>
    <path fill="#efbd65" d="M22 27L29 11L35 7H59L53 23Z"/>
    <path fill="#604339" d="M22 24L49 25L76 22L79 29L50 32L20 30Z"/>
    <path fill="#ffcf7c" d="M6 33L49 31L94 33L86 36H13Z"/>
  </>
  if (role==='sugar') return <>
    <path fill="#9b3e34" d="M22 31L25 22Q50 11 75 22L78 31Q50 22 22 31Z"/>
    <path fill="none" stroke="#f4ae70" strokeWidth="2" d="M23 28Q50 17 77 28"/>
    <path fill="#dc6846" d="M72 25L72 14L81 16L79 25L86 30L81 36L74 30Z"/>
    <circle cx="75" cy="25" r="4" fill="#ffb656"/>
  </>
  if (role==='monk'||role==='broth'||role==='orchard') return null
  const player=role==='player'
  return <>
    <path fill="none" stroke={role==='herbalist'?'#883557':'#973336'} strokeWidth="2.6" d="M17 32L33 64L50 74L67 64L83 32"/>
    <path fill="#8a4927" d="M2 32L50 20L98 32L96 36H4Z"/>
    <path fill={role==='herbalist'?'#ecc67b':'#f6bc68'} d="M2 32L48 5H52L98 32L50 34Z"/>
    <path fill="#ffdf8c" d="M2 32L49 5L35 33Z"/>
    <path fill="#d78f42" d="M50 5L98 32L73 33Z"/>
    <path fill="none" stroke="#ad5231" opacity=".58" strokeWidth="1.2" d="M32 15Q50 17 68 15M19 22Q50 25 81 22M9 28Q50 32 91 28"/>
    {player && <path fill="#ae3927" d="M43 8L48 4H52L57 8Q50 10 43 8Z"/>}
  </>
}

export function Speaker({role}:{role:string}) {
  const id=Object.hasOwn(looks,role)?role as Role:'player'
  const [skin,shirt,hair,tilt]=looks[id]
  const monk=id==='monk', youth=id==='player'||id==='broth'
  const bun=id==='sugar', aunt=id==='herbalist'||id==='baker'
  const female=bun||aunt||id==='greens'
  return <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
    <path fill={shirt} d="M6 100L12 85L24 77L40 70H60L76 77L88 85L94 100Z"/>
    <path fill="#3f1c22" opacity=".21" d="M65 73L88 85L94 100H76Z"/>
    <path fill={skin} d="M39 57H61V73L50 80L39 73Z"/>
    <path fill="#833323" opacity=".36" d="M39 61H61V72L48 77L39 73Z"/>
    <Collar role={id}/>
    <g transform={`rotate(${tilt} 50 48)`}>
      {!monk && <path fill={hair} d="M21 43L22 29L31 17L45 12L61 13L74 23L79 37L74 59L60 66H36L25 57Z"/>}
      {bun && <path fill={hair} d="M35 18L37 9L46 3L59 5L65 13L62 22Z"/>}
      {[-1,1].map(s=><g key={s}>
        <ellipse cx={50+s*25} cy="51" rx="5.4" ry="7.8" fill={skin}/>
        <ellipse cx={50+s*26} cy="52" rx="2.4" ry="4" fill="#a14a35" opacity=".45"/>
        {(bun||id==='herbalist') && <circle cx={50+s*26} cy="59" r="2.5" fill="#ffcb68"/>}
      </g>)}
      <path fill={skin} d="M24 39L26 29L31 21L41 15L50 14L59 15L69 21L74 29L76 39L74 55L69 63L58 70L50 72L42 70L31 63L26 55Z"/>
      <path fill="#ffda9c" opacity=".38" d="M26 42L29 29L34 22L43 17L54 17L65 23L69 34L67 52L54 63L38 63L28 55Z"/>
      <path fill="#9c482e" opacity=".26" d="M76 39L74 55L69 63L58 70L50 72L42 70L36 66L53 68L66 59L70 42Z"/>
      {!monk && <path fill={hair} d={id==='broth'||id==='player'
        ? 'M23 47L22 31L29 20L46 12L61 14L74 26L76 48L68 34L58 37L61 30L45 37L47 32L30 36L28 45Z'
        : 'M22 45L22 30L30 20L46 12L59 13L75 24L78 43L72 48L68 32L55 26L44 32L31 35L27 48Z'}/>}
      {(aunt||id==='orchard') && <path fill="#997e70" d="M25 33L29 32L27 47ZM69 32L74 34L72 47Z"/>}
      <Hat role={id}/>
      {[-1,1].map(s=><g key={s} transform={`translate(${50+s*10.5} 48) scale(${s} 1)`}>
        <path fill={hair} d="M-6-7Q1-12 8-7L8-5Q2-8-5-4Z"/>
        {monk||id==='baker'
          ? <path fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" d="M-4 1Q0-4 4 1"/>
          : <>
            <ellipse fill="#39262a" rx={youth?3.3:2.9} ry={female||youth?4.1:3.4}/>
            <circle fill="#fff9e7" cx={-s} cy="-1.5" r="1.2"/>
          </>}
        <ellipse fill="#cb573f" opacity={female||youth ? .53 : .24} cx="4" cy="6.3" rx="4.6" ry="2.3"/>
      </g>)}
      <path fill="#b55537" opacity=".65" d="M49 49L46 55L50 57L54 55L50 55Z"/>
      {id==='boat' && <path fill={hair} d="M49 57L50 59L51 57L59 59L63 63L50 61L37 63L41 59Z"/>}
      <path fill="none" stroke="#873f33" strokeLinecap="round" strokeWidth="2" d={id==='boat'?'M46 63Q50 66 54 63':monk?'M44 60Q50 64 56 60':'M43 60Q50 66 57 60'}/>
    </g>
  </svg>
}
