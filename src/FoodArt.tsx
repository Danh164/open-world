// Tranh nhỏ trong túi đồ. Mọi màu và đường nét đều nằm trong SVG.
function Herb({ x, y, angle, size=1 }: { x:number, y:number, angle:number, size?:number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
    <path fill="#195740" d="M0 2Q-13-5-3-17L0-22 5-17Q14-6 0 2"/>
    <path fill="#5ca52b" d="M0 0Q-10-8 0-22Q3-11 0 0"/>
    <path fill="#b9d344" d="M0 0Q-2-7 0-16Q2-7 0 0"/>
  </g>
}

function Cake({ x, y }: { x:number, y:number }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cy="14" rx="22" ry="8" fill="#153d25" opacity=".5"/>
    <path fill="#8b3716" d="M-21-3L-18 12Q-13 23 12 17Q18 16 19 9L21-3Z"/>
    <path fill="#df731c" d="M-20-3L-17 11Q-12 21 13 14L17-2Z"/>
    <path fill="#fa9a20" d="M-14-3L-12 13Q-5 17 4 16L5 0Z"/>
    <path fill="#ffcb61" d="M-16 3L-14 12L-12 13L-13 5ZM-9 6L-8 14L-5 15L-6 6Z"/>
    <path fill="#f59912" d="M-21-3Q-22-19-8-16Q0-25 12-15Q22-14 21-4Q20 7 2 8Q-15 9-21-3Z"/>
    <path fill="#ffcb32" d="M-21-5Q-21-19-8-16Q0-25 12-15Q19-15 19-8Q16 1 7-1Q2 8-11 4Q-20 2-21-5"/>
    <path fill="#ffe478" d="M-18-7Q-15-18-6-14L-4-17Q3-21 9-14Q1-16-1-10Q-10-13-18-7Z"/>
    <path fill="#cc6013" d="M-14-11L-2-7 10-14 5-7 16-3 2-4-8 3-5-5Z"/>
    <path fill="#fff2b5" d="M-14-12L-3-9 10-15 3-8 13-5 1-6-8 2-6-6Z"/>
    <path fill="none" stroke="#fff8d6" strokeWidth="2.1" d="M-11-8L-16-5M-9-3L-13-2M4-3L2 1M9 0L7-2M1-15L-4-12"/>
  </g>
}

function PalmCakes() {
  return <>
    <path fill="#154833" d="M4 58L28 26 88 22 116 54 103 77 53 91 13 79Z"/>
    <path fill="#41853e" d="M5 57L48 40 115 54 96 75 53 88 18 76Z"/>
    <path fill="#98b839" d="M5 57L18 76 33 81 19 65ZM53 88L72 75 96 75ZM107 63L115 54 92 58Z"/>
    <path stroke="#79a43c" strokeWidth="2" d="M8 57L56 85M15 57L60 82M86 77L110 55"/>
    <Cake x={61} y={33}/><Cake x={35} y={55}/><Cake x={79} y={62}/>
  </>
}

function Mango() {
  return <>
    <Herb x={41} y={37} angle={-65} size={1.55}/>
    <Herb x={45} y={34} angle={-21} size={1.32}/>
    <path fill="#28583b" d="M4 62L41 32 89 30 116 67 74 90 35 86Z"/>
    <path fill="#71932b" d="M4 62L59 54 116 67 68 77 35 86Z"/>
    <g transform="translate(48 25)">
      {[-8,15,38,61,84].map((angle,i)=><g key={angle} transform={`rotate(${angle})`}>
        <path fill="#406627" d="M0-2Q17-16 48-4L56 6Q23 23-1 7Z"/>
        <path fill="#99bc34" d="M0-3Q21-13 48-4L55 3Q26 18 1 5Z"/>
        <path fill="#ed8a1b" d="M0-3Q18-19 48-4L54 1Q31 12 0 3Z"/>
        <path fill={i%2?'#ffda35':'#fff06a'} d="M0-3Q17-20 48-4Q30 6 0-3Z"/>
        <path fill="#fff7a7" d="M1-3Q22-15 44-5Q20-10 1-1Z"/>
        <path stroke="#bf401f" strokeWidth="2.7" d="M16-3L16-4M25-8L26-7M32-3L31-2M40-5L40-4"/>
      </g>)}
    </g>
    <path fill="#f4a11d" d="M15 55Q22 31 47 24L51 30Q32 40 21 61L16 64Z"/>
    <path fill="#ffdd43" d="M15 55Q22 31 47 24Q36 42 15 55"/>
    <path fill="#ff6032" d="M82 79Q102 73 98 59Q101 52 107 59Q116 74 82 79"/>
    <path fill="#bd2c22" d="M82 79Q105 76 106 61Q115 74 82 79"/>
    <path fill="#175939" d="M97 59Q100 55 104 54L109 47L111 48L106 56L108 62L102 58Z"/>
    <path stroke="#ce3424" strokeWidth="3.2" d="M29 42L30 42M38 45L38 46M23 50L24 51M50 65L51 65"/>
    <path stroke="#fffee7" strokeWidth="2.6" d="M37 59L38 60M57 50L58 50M82 58L82 59M75 31L75 32"/>
  </>
}

function Flower({ x, y, angle }: { x:number, y:number, angle:number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path fill="#dc7015" d="M0 2Q-19-6-10-13Q-5-17 1-10Q9-19 10-10Q11-3 0 2"/>
    <path fill="#ffcb12" d="M0 0Q-18-8-9-15Q-5-17 0-12Q9-20 10-12Q11-6 0 0"/>
    <path fill="#fff184" d="M-10-11Q-7-17-2-12L-3-8Q-6-13-10-11M2-7Q3-14 8-13Q4-11 2-7"/>
    <path fill="#fff29b" d="M0-1Q-6-10-1-10Q3-9 0-1"/>
    <path fill="#568128" d="M0 4L-5-2L0 0L4-4Z"/>
  </g>
}

function Salad() {
  return <>
    <path fill="#a55339" d="M4 52H116Q108 82 78 85V89Q60 96 42 89V85Q11 82 4 52Z"/>
    <path fill="#f4ca8c" d="M5 51H114Q101 84 60 86Q14 85 5 51Z"/>
    <path fill="#fffce4" d="M6 53L86 64Q79 88 45 84Q15 79 6 53Z"/>
    <ellipse cx="60" cy="52" rx="56" ry="21" fill="#f8efd0"/>
    <ellipse cx="60" cy="51" rx="51" ry="18" fill="#196046"/>
    <path d="M17 70Q60 90 104 70" stroke="#cf5332" strokeWidth="3" fill="none"/>
    {[[24,50,-52],[30,41,-17],[36,40,14],[56,37,-12],[80,39,30],[91,43,45],[97,49,63],[61,33,30]].map(([x,y,angle])=>
      <Herb key={x} x={x} y={y} angle={angle} size={1.2}/>)}
    <path fill="#78a81d" d="M14 50L39 32L63 24L99 47L84 61L40 62Z"/>
    <path d="M26 56Q72 25 94 52M34 33Q48 50 84 57M36 60L73 33" stroke="#f48946" strokeWidth="4" fill="none"/>
    {[[35,47,-61],[56,31,-35],[67,38,17],[83,46,43],[51,50,-25],[70,56,39],[45,60,-65]].map(([x,y,angle])=>
      <Flower key={x} x={x} y={y} angle={angle}/>)}
    <path stroke="#dc3726" strokeWidth="4" fill="none" d="M32 51Q36 45 43 45M64 23Q65 19 74 18M77 57L86 51"/>
    <path stroke="#ffe7b1" strokeWidth="4" d="M53 53L56 54M58 41L60 40M78 30L79 32M35 31L37 32M90 43L93 42"/>
    <Herb x={85} y={51} angle={127} size={.85}/><Herb x={63} y={57} angle={209} size={.7}/>
  </>
}

function FishSoup() {
  return <>
    <path fill="#12536b" d="M7 41H113Q111 72 81 84V89Q60 97 39 89V84Q10 72 7 41"/>
    <path fill="#9ccbc4" d="M8 41H111Q106 80 63 87Q16 83 8 41"/>
    <path fill="#fff9db" d="M8 41H81Q84 77 59 86Q16 81 8 41"/>
    <path d="M11 55Q60 86 109 55" fill="none" stroke="#216f83" strokeWidth="3"/>
    <path d="M60 82Q54 77 60 74Q66 77 60 82M55 81Q46 81 46 74Q52 74 55 81M65 81Q73 81 74 74Q69 74 65 81" fill="#277288"/>
    <ellipse cx="60" cy="41" rx="53" ry="24" fill="#17677b"/>
    <ellipse cx="60" cy="41" rx="50" ry="22" fill="#fffbdc"/>
    <ellipse cx="60" cy="43" rx="47" ry="18" fill="#db6b22"/>
    <ellipse cx="60" cy="45" rx="45" ry="15" fill="#feb427"/>
    <path d="M18 42Q40 25 62 42T99 42M18 48Q40 31 64 48T96 49M26 51Q43 39 57 52" stroke="#fff5c9" strokeWidth="3.5" fill="none"/>
    <path stroke="#713b22" strokeWidth="4" d="M72 37L105 7M80 37L114 13"/>
    <path stroke="#dc8f42" strokeWidth="1.5" d="M77 33L105 7M86 33L114 13"/>
    <path stroke="#a93857" strokeWidth="5" d="M19 35L45 42M28 29L42 39M37 27L46 39"/>
    <path stroke="#ffb79f" strokeWidth="2.5" d="M19 34L45 41M28 28L42 38M37 26L46 38"/>
    <Herb x={57} y={35} angle={-44} size={.86}/><Herb x={58} y={35} angle={22} size={1.08}/>
    <Herb x={80} y={49} angle={74} size={.79}/>
    {[0,1].map(i=><g key={i} transform={`translate(${40+i*19} ${39+i*5}) rotate(-16)`}>
      <path fill="#713e24" d="M0 0L20-6L24 4L19 11L1 12Z"/>
      <path fill="#f59512" d="M0 0L20-6L22 4L15 10L1 9Z"/>
      <path fill="#ffe47c" d="M0 0L17-7L22-2L15 4L0 6Z"/>
      <path stroke="#fff7be" strokeWidth="2" d="M6-1L8 4M11-4L14 3"/>
    </g>)}
    <path fill="#278748" d="M26 46L37 44L34 49L24 50M58 51L62 56L56 58L52 52M80 37L85 34L88 38L81 41M32 37L28 34L33 32L37 35"/>
    <path d="M46 31Q53 20 71 23Q58 23 52 33Z" fill="#e33720"/>
    <ellipse cx="86" cy="48" rx="5" ry="3.5" fill="#da3d25"/>
    <path stroke="#fff2c1" strokeWidth="2.8" d="M85 48H87"/>
  </>
}

export function FoodArt({role}:{role:string}) {
  const Dish=role==='baker'?PalmCakes:role==='orchard'?Mango:role==='greens'?Salad:role==='broth'?FishSoup:null
  if (!Dish) return null
  return <svg viewBox="0 0 120 100" width="100%" height="100%" fill="none" aria-hidden="true"
    strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="60" cy="86" rx="46" ry="9" fill="#4c3216" opacity=".16"/>
    <Dish/>
  </svg>
}
