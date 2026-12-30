import { useId } from 'react'

// Bốn tranh trong sổ ông. Tọa độ theo khổ ngang 480 × 280.
type Motif={x:number;y:number;s?:number}

function Sky({x,y,top,base}:{x:number;y:number;top:string;base:string}) {
  const id=useId()
  return <>
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={top}/><stop offset="1" stopColor={base}/>
      </linearGradient>
    </defs>
    <path fill={`url(#${id})`} d="M0 0H480V164H0Z"/>
    <g fill="#fff2ba">
      <circle cx={x} cy={y} r="51" opacity=".18"/>
      <circle cx={x} cy={y} r="39" opacity=".23"/>
      <circle cx={x} cy={y} r="32"/>
      <path opacity=".82" d="M0 37Q37 38 48 31Q62 23 76 30Q101 36 140 36L22 41H0ZM261 26Q321 25 341 18Q355 12 369 20Q391 26 458 26ZM22 70Q86 70 98 62Q118 48 147 64Q163 67 237 67ZM266 82Q315 82 347 73Q371 60 412 74L480 75V80Z"/>
    </g>
  </>
}

function Birds({x,y,s=1}:Motif) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} fill="#214b4b" d="M-30 10Q-24 6 -19 10Q-15 2 -8 2Q-15 5 -18 14Q-23 10 -30 10ZM-10 -6Q-3 -7 2 -2Q9 -10 18 -9Q9 -7 2 2Q-4 -4 -10 -6ZM20 11Q26 9 29 12Q32 6 38 6Q32 9 30 15Q26 11 20 11Z"/>
}

function Shrub({x,y,s=1,color}:Motif & {color:string}) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} fill={color}
    d="M-69 1Q-71 -20 -48 -21Q-44 -38 -22 -34Q-2 -56 20 -36Q41 -39 46 -26Q69 -28 68 -9Q85 10 51 16Q22 28 5 17Q-30 31 -46 18Q-67 19 -69 1Z"/>
}

function Flowers({x,y,s=1}:Motif) {
  return <g transform={`translate(${x} ${y})scale(${s})`}>
    <path fill="#1e6550" d="M-22 7Q-31 -22 -63 -33Q-38 -39 -21 -13Q-28 -60 -9 -72Q-2 -40 -8 -17Q7 -47 32 -46Q16 -26 8 -6Q30 -31 60 -23L23 11Z"/>
    <path fill="#93ab4d" d="M-18 8Q-24 -16 -39 -20Q-23 -22 -13 -6L-9 -48L-7 -7Q6 -31 15 -30L0 -2Q27 -19 47 -14L24 6Z"/>
    <path fill="#143e37" d="M-47 12Q-73 -17 -85 -11Q-49 -15 -21 -2Q-30 -25 -39 -31Q-18 -23 -9 -2Q19 -19 44 -15Q28 -11 23 -6Q42 -10 69 -1L61 18Z"/>
    <path fill="none" stroke="#e6bf53" strokeWidth="2" d="M-6 5L-36 -48M1 4L18 -64M4 2L33 -27"/>
    {[[-36,-48],[18,-64],[33,-27]].map(([cx,cy],i)=><g key={cx} transform={`translate(${cx} ${cy})scale(${1-i*.14})`}>
      <path fill={i===1?'#ffc445':'#ef6532'} d="M-4 0C-22 -7 -7 -17 -3 -7Q0 -21 7 -7Q19 -6 7 2Q3 13 -4 0Z"/>
      <circle cy="-3" r="3" fill="#ffed92"/>
    </g>)}
  </g>
}

function Pagoda({x,y,s=1}:Motif) {
  return <g transform={`translate(${x} ${y})scale(${s})`}>
    <path fill="#8b3e29" d="M-3 -78L0 -103L3 -78Z"/>
    <circle cy="-93" r="2.5" fill="#ffc33d"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={`translate(0 ${-15*i})scale(${1-.105*i} 1)`}>
      <path fill="#ffe29a" d="M-18 0V-17H18V0Z"/>
      <path fill="#d37a42" d="M8 0V-17H18V0Z"/>
      <path fill="#713325" d="M-13 0V-6Q-10 -14 -7 -6V0ZM-3 0V-6Q0 -14 3 -6V0ZM9 0V-6Q12 -14 15 -6V0Z"/>
      <path fill="#9e3223" d="M-30 -20Q-21 -12 0 -24Q21 -12 30 -20L25 -12H-25Z"/>
      <path fill="#ffbd47" d="M-31 -22Q-23 -12 0 -24Q-26 -8 -31 -22ZM-27 -15H27L23 -13H-24Z"/>
    </g>)}
  </g>
}

function Bench() {
  return <>
    <Sky x={281} y={64} top="#5ab3b5" base="#ffe58e"/>
    <Birds x={205} y={44} s={.78}/>
    <path fill="#7eaca0" d="M0 86Q40 82 113 55Q131 51 159 86Q197 87 223 102Q271 102 309 78L390 104L480 55V160H0Z"/>
    <path fill="#337c75" d="M0 66Q36 43 93 91Q123 80 163 107Q220 106 247 117Q345 108 410 89Q460 79 480 56V168H0Z"/>
    <path fill="#a7c9a5" d="M103 114Q187 121 203 119Q247 117 285 125L250 134L126 131Z"/>
    <Shrub x={282} y={120} s={.53} color="#286454"/>
    <Shrub x={436} y={116} s={.72} color="#266454"/>
    <Pagoda x={303} y={124} s={.58}/><Pagoda x={399} y={124} s={.54}/>
    <Pagoda x={353} y={125} s={.98}/>
    <path fill="#853321" d="M302 124H401L417 135H291Z"/>
    <path fill="#ffd985" d="M301 122H399L403 125H297Z"/>
    <path fill="#99af52" d="M0 99Q133 174 303 133Q400 125 480 99V280H0Z"/>
    <path fill="#266b50" d="M0 102Q127 167 260 152L173 171L245 190L108 252H0ZM397 136Q434 130 480 102V280H296Q487 190 360 176L404 169Z"/>
    <path fill="#f2ab52" d="M354 131C244 173 468 140 398 195C348 228 292 229 322 280H101C140 220 273 222 342 196C442 158 180 176 346 131Z"/>
    <path fill="#ffdf86" d="M354 131C200 185 460 142 377 195Q357 208 291 227Q249 243 242 280H118Q154 245 249 223Q452 171 330 166Q222 161 346 131Z"/>
    <Shrub x={454} y={144} s={.73} color="#436f38"/>
    <Shrub x={472} y={169} s={.74} color="#174f41"/>
    <path fill="#183f39" d="M0 0H73L49 70Q106 22 188 19Q92 40 48 92Q38 141 69 186L18 204H0Z"/>
    <path fill="#844527" d="M35 0L18 88L40 165L32 83L55 2ZM48 83Q96 34 162 26Q104 41 48 91Z"/>
    <Shrub x={55} y={10} s={1.49} color="#215840"/>
    <Shrub x={159} y={4} s={.74} color="#41783e"/>
    <Shrub x={112} y={-3} s={.88} color="#103d36"/>
    <Shrub x={0} y={34} color="#103d36"/>
    <Shrub x={12} y={157} s={.82} color="#1a563f"/>
    <path fill="#749342" d="M0 177Q133 158 282 216L144 280H0Z"/>
    <path fill="#255441" d="M0 210L191 209L246 215L131 224L228 235L52 252L0 241Z"/>
    <g transform="translate(51 119) rotate(4)">
      <path fill="#532f29" d="M12 -2H24L35 57V93H22ZM151 0H163L175 52V87H163ZM52 66H66V115H52ZM195 61H208V107H195Z"/>
      <path fill="#df7740" d="M-1 2L179 -2L181 16L3 21ZM4 25L182 20L184 36L8 42Z"/>
      <path fill="#87372a" d="M3 18L181 13V17L3 22ZM8 38L184 32V37L8 43ZM8 52L198 45L221 65V74L43 83L8 63Z"/>
      <path fill="#ffbc60" d="M8 52L190 44L222 65L43 73Z"/>
      <path fill="none" stroke="#ac532d" strokeWidth="2" d="M19 58L200 50M27 65L210 57"/>
      <path fill="#ffe299" d="M0 2L179 -2L179 0L1 5ZM4 25L182 20V22L5 28ZM43 73L222 65V68L43 76Z"/>
      <path fill="#81432f" d="M75 64L128 47L173 59L117 71Z"/>
      <path fill="#0a3743" d="M79 55L129 44L164 52V59L115 70L79 61Z"/>
      <path fill="#ffeab5" d="M81 55L164 52V57L115 66L81 59Z"/>
      <path fill="#00858c" d="M77 53L127 42L164 52L115 63Z"/>
      <path fill="#63c1a5" d="M84 52L134 44L141 46L90 54Z"/>
      <path fill="#dd4024" d="M104 55L142 49L145 51L107 58ZM127 63L135 61L147 71L139 70Z"/>
    </g>
    <path fill="#153f3c" d="M0 222L35 228L89 254L204 280H0ZM285 280Q415 240 480 156V280Z"/>
    <Flowers x={58} y={283}/><Flowers x={438} y={276} s={1.22}/><Flowers x={369} y={280} s={.61}/>
  </>
}

function Basket() {
  return <>
    <Sky x={102} y={75} top="#64bbba" base="#fff2a4"/>
    <Birds x={156} y={44} s={.82}/>
    <path fill="#76a993" d="M0 95Q35 82 84 100Q133 90 174 68L216 82Q232 62 294 79L353 57L395 82Q436 54 480 42V170H0Z"/>
    <path fill="#236c67" d="M0 63Q50 71 95 107Q148 107 185 121Q254 128 274 103Q317 90 361 90Q421 70 480 95V165H0Z"/>
    <path fill="#508a5c" d="M0 63Q53 71 95 107Q69 99 42 97ZM280 123Q314 92 362 90Q421 70 480 95Q364 90 280 123Z"/>
    <path fill="#d9d05a" d="M0 130Q117 114 200 138Q379 151 480 115V280H0Z"/>
    <path fill="#91ab47" d="M0 122L152 134Q27 135 0 158ZM0 172Q283 118 480 156V280H0Z"/>
    <path fill="#417e48" d="M0 147Q87 189 174 167Q350 154 480 102V280H0Z"/>
    <Shrub x={480} y={123} s={1.21} color="#175545"/>
    <Shrub x={24} y={168} s={.92} color="#1f624b"/>
    <path fill="#b6b544" d="M0 215Q132 151 348 186L480 237V280H0Z"/>
    <ellipse cx="236" cy="232" rx="140" ry="19" fill="#526732"/>
    <path stroke="#783520" strokeWidth="15" fill="none" d="M154 149C145 2 326 0 325 149"/>
    <path stroke="#f4a947" strokeWidth="7" fill="none" d="M151 149C145 8 319 0 322 149"/>
    <path stroke="#ffdf86" strokeWidth="4" strokeDasharray="12 4" fill="none" d="M149 149C143 2 318 0 320 149"/>
    <ellipse cx="232" cy="152" rx="107" ry="22" fill="#622f24" stroke="#fbb74b" strokeWidth="6"/>
    {/* Lá chuối gói xôi và lạt buộc. */}
    <path fill="#194e36" d="M147 155L159 123L225 99L282 131L285 163ZM217 133L239 100L275 89L322 120L313 162L254 171Z"/>
    <path fill="#6e9b3b" d="M152 148L160 123L225 99L277 135L202 155ZM238 102L275 89L322 120L287 135Z"/>
    <path fill="#b9ce59" d="M160 123L224 100L233 107L194 133ZM238 102L275 89L294 103L267 116Z"/>
    <path fill="none" stroke="#ffe291" strokeWidth="4" d="M174 165L181 132L236 107M191 112L242 146L245 168M254 95L301 130L295 161"/>
    <path fill="#c16a28" d="M125 151Q220 185 339 151L314 224Q242 259 151 226Z"/>
    <path fill="#ffbf52" d="M125 151Q199 178 303 160L273 234Q213 244 151 226Z"/>
    <path fill="none" stroke="#9f5024" strokeWidth="3" d="M133 169Q233 202 333 169M139 185Q232 218 327 185M145 202Q232 231 320 202M149 218Q232 250 316 217"/>
    {[0,1,2,3].map(i=><path key={i} fill="none" stroke="#72361f" strokeDasharray="12 10" strokeDashoffset={i%2*10}
      strokeWidth="5" d={`M${132+i*5} ${163+i*16}q${100-i*5} 33 ${201-i*10} 0`}/>)}
    <path fill="none" stroke="#ffe38a" strokeWidth="5" d="M126 150Q232 184 338 150"/>
    <path fill="none" stroke="#8b3726" strokeWidth="6" d="M148 223Q232 258 316 223"/>
    {/* Lông chim cài ở quai. */}
    <path fill="#12425a" d="M307 135Q296 90 324 63L322 79C342 47 373 53 418 19Q400 65 379 80L391 74Q376 100 347 106L357 108Z"/>
    <path fill="#1ba2ac" d="M307 132Q296 89 324 63L322 79Q345 49 416 22Q352 66 307 132Z"/>
    <path fill="#50d5c3" d="M315 110L311 93L320 103L330 89L329 74L335 84Q344 46 418 19Q350 66 315 110Z"/>
    <path fill="#ffe49a" d="M291 153Q332 72 409 30Q339 77 297 155Z"/>
    <path fill="#176247" d="M175 160Q127 162 115 99Q151 110 179 144Q200 112 234 128Q220 152 175 160Z"/>
    <g transform="translate(172 128)">
      {[0,60,120,180,240,300].map(a=><g key={a} transform={`rotate(${a})`}>
        <path fill="#ffbf23" d="M0 3L-16 -25L-8 -45L12 -36L15 -23Z"/>
        <path fill="#fff08d" d="M-16 -25L-8 -45L0 0Z"/>
        <path fill="#f5831f" d="M0 0L11 -22L4 -25Z"/>
      </g>)}
      <circle r="12" fill="#b14b1f"/><circle r="7" fill="#ff941c"/>
    </g>
    <path fill="#143e37" d="M0 158Q37 205 105 234T282 280H0ZM239 280Q416 241 480 148V280Z"/>
    <Flowers x={46} y={253} s={1.31}/><Flowers x={117} y={278} s={.67}/>
    <Flowers x={415} y={267} s={1.35}/><Flowers x={341} y={283} s={.72}/>
  </>
}

function Palm({x,y,s=1}:Motif) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="#173d37">
    <path d="M-7 0Q6 -48 -1 -104H5Q11 -58 7 0Z"/>
    <path fill="#78452d" d="M-7 0Q6 -48 -1 -104H1Q9 -39 -2 0Z"/>
    {[0,39,83,121,154,205,244,285,322].map((a,i)=><g key={a} transform={`translate(0 -101)rotate(${a})scale(${i%3===0?.94:1.12})`}>
      <path d="M-1 0L-4 -14Q-13 -17 -19 -35L-9 -28L-16 -42L-6 -36L-3 -48L2 -37L11 -45L9 -34L19 -40L12 -26L19 -30Q16 -22 3 -14L2 0Z"/>
      <path fill="#477141" d="M-2 -16L-12 -32L-5 -26L-6 -35L-2 -31L1 -39L1 -17Z"/>
    </g>)}
    <circle cy="-105" r="12"/>
    <path fill="#cb6825" d="M-15 -95Q-13 -108 -5 -97Q-7 -89 -15 -95ZM-11 -89Q-6 -99 0 -90Q-5 -82 -11 -89Z"/>
  </g>
}

function Jar({x,kind}:{x:number;kind:'flower'|'leaf'|'plain'}) {
  const blue=kind==='plain'
  return <g transform={`translate(${x} 191)`}>
    <ellipse cx="10" cy="54" rx="56" ry="10" fill="#8b4024"/>
    <path fill="#7c3420" d="M-32 -49H32V-30Q57 -17 36 47Q30 62 -30 54Q-44 51 -44 -6Q-44 -24 -32 -30Z"/>
    <path fill="#d66f1f" d="M-32 -36H26Q46 -5 24 48Q-42 62 -42 27V-9Z"/>
    <path fill="#ffac28" d="M-36 -22Q-18 -33 19 -24Q-9 -9 0 48H-29Q-48 -17 -36 -22Z"/>
    <path fill="#ffe499" d="M-39 -9Q-38 -26 -32 -24L-33 -10ZM-35 35L-30 44L-34 43Z"/>
    <path fill="#ffde86" d="M-32 -59Q-1 -68 32 -59L34 -46Q-1 -39 -34 -46Z"/>
    <path fill={blue?'#12685f':'#ae3925'} d="M-34 -55Q1 -60 34 -55L44 -29L28 -27L22 -20L7 -24L-10 -19L-22 -24L-41 -22L-36 -36L-42 -34Z"/>
    <path fill={blue?'#2ea694':'#f26a33'} d="M-36 -55Q-7 -62 31 -55L27 -51L33 -30L17 -34L9 -25L2 -35L-8 -24L-13 -33L-30 -28L-27 -45L-36 -36Z"/>
    <path fill="none" stroke="#f5cc6b" strokeWidth="3" d="M-36 -46Q-1 -39 35 -46M-17 -44L-25 -35M-17 -44L-10 -33"/>
    {blue ? <path fill="#ffba3e" d="M-29 -13Q-4 -7 26 -13Q10 7 13 44Q-3 46 -17 43Q-27 36 -29 -13Z"/> : <>
      <path fill="#fff0b8" d="M-41 -8Q-3 0 40 -8L37 25Q4 39 -39 28Z"/>
      <path fill="none" stroke="#d18946" strokeWidth="1.5" d="M-40 -4Q2 5 39 -4M-39 23Q3 35 36 21"/>
    </>}
    {blue && <path fill="#fff1a7" d="M-31 -14L-23 -12L-21 11L-28 21ZM-28 27L-22 21L-21 31L-26 35ZM-20 -10L12 -11L-18 -6ZM5 4L7 10L13 12L7 14L5 20L3 14L-3 12L3 10Z"/>}
    {kind==='leaf' && <g>
      <path fill="#347048" d="M-10 15Q-7 -5 17 3Q6 25 -10 15ZM-14 21Q-7 12 -20 5Q-25 15 -14 21Z"/>
      <path fill="#68934a" d="M-10 15Q-7 -5 17 3Q-1 7 -10 15Z"/>
      <path stroke="#26543a" strokeWidth="1.7" fill="none" d="M-18 25Q-8 12 7 7"/>
    </g>}
    {kind==='flower' && <g transform="translate(-2 13)">
      {[0,72,144,216,288].map(a=><ellipse key={a} transform={`rotate(${a})`} cy="-8" rx="5" ry="7" fill="#d53925"/>)}
      <circle r="5" fill="#ffbb29"/>
    </g>}
  </g>
}

function Fields() {
  return <>
    <Sky x={170} y={80} top="#e56742" base="#ffc852"/>
    <Birds x={216} y={51} s={.85}/>
    <path fill="#bd6340" d="M0 88Q41 89 139 108Q199 111 255 91L280 93Q331 62 376 62Q387 61 418 91L480 102V141H0Z"/>
    <path fill="#724331" d="M0 83Q153 137 275 105Q359 80 480 99V141H0Z"/>
    <path fill="#ffc243" d="M0 120H480V178H0Z"/>
    <path fill="#e78524" d="M0 122L179 121L27 131L0 130ZM48 153L206 123L127 156ZM209 122L418 123L480 130ZM243 133L413 130L480 158L380 158Z"/>
    <path fill="#fff28c" d="M0 136L186 124L19 149ZM214 124L339 128L231 129ZM343 140L480 154L446 159Z"/>
    <path fill="#482f29" d="M253 120V103L276 88L316 102V121H304V109H296V121Z"/>
    <path fill="#ffe596" d="M260 108H268V114H260ZM277 108H284V114H277Z"/>
    <path fill="#ad3922" d="M244 104L265 87H302L323 104H282L265 92L256 104Z"/>
    <path fill="#f58433" d="M269 90H302L316 101H283Z"/>
    <Palm x={62} y={159} s={1.07}/><Palm x={105} y={132} s={.49}/>
    <Palm x={240} y={121} s={.36}/><Palm x={333} y={130} s={.61}/>
    <Palm x={440} y={179} s={1.63}/>
    <path fill="#6c802f" d="M0 147L84 160L182 151L276 159L480 135V196H0Z"/>
    <path fill="#ec9840" d="M0 186L480 182V280H0Z"/>
    <path fill="#b7572d" d="M0 211L478 202L480 204L0 214ZM0 242L480 226L480 229L0 246ZM37 280L480 255V258L101 280Z"/>
    <path fill="#ffcf60" d="M0 201L480 191L387 196ZM260 260L430 247L387 254ZM0 255L129 252L38 259Z"/>
    <Jar x={137} kind="leaf"/><Jar x={241} kind="plain"/><Jar x={345} kind="flower"/>
    {[false,true].map(right=><g key={String(right)} transform={right?'translate(480 0) scale(-1 1)':undefined}>
      <path fill="#184738" d="M0 150Q34 170 30 235Q47 206 78 205Q45 225 49 246Q93 236 120 280H0Z"/>
      <path fill="#718434" d="M11 162Q46 203 29 245Q29 206 11 162ZM8 262Q30 258 91 219Q76 246 8 262Z"/>
      <path stroke="#ffcc56" strokeWidth="2" fill="none" d="M1 280Q87 148 55 157Q34 164 26 210"/>
      <path stroke="#ffab2f" strokeWidth="10" strokeDasharray="5 2" fill="none" d="M55 157Q35 163 26 210"/>
    </g>)}
  </>
}

function Cajeput({x,y,s=1}:Motif) {
  return <g transform={`translate(${x} ${y})scale(${s})`}>
    <path fill="#113f3e" d="M-17 0L-7 -13L-6 -73L-35 -109L-28 -110L-7 -90L-10 -140H4L4 -86L29 -115L38 -119L5 -72L8 -11L22 4L5 0L-4 4L-4 -4Z"/>
    <path fill="#cb9656" d="M-5 -8L-1 -71L-29 -104L-3 -81L-6 -119H0L-1 -80L32 -111L1 -71L5 -12L14 -1L1 -8L0 -21Z"/>
    <path fill="#fee18b" d="M2 -16L1 -55L4 -71L17 -85L4 -66L5 -48Z"/>
    <Shrub x={-20} y={-127} s={.91} color="#1a6052"/>
    <Shrub x={40} y={-126} s={.57} color="#3e8349"/>
    <Shrub x={-38} y={-110} s={.56} color="#104c42"/>
    <Shrub x={-5} y={-151} s={.66} color="#92ab48"/>
    <path fill="#73a145" d="M-32 3L-50 -17L-22 -9L-33 -31L-14 -14L-8 -20L-6 -7L3 4L-12 7Z"/>
  </g>
}

function Egret({x,y,s=1}:Motif) {
  return <g transform={`translate(${x} ${y})scale(${s})`}>
    <path fill="#133a3d" d="M-9 -2L-45 -7L-34 -3L-48 -2L-5 1Z"/>
    <path fill="#a0dac0" d="M-10 1Q-24 -26 -56 -23L-44 -17L-51 -16L-24 -8Z"/>
    <path fill="#ffffd7" d="M-33 -6Q-12 -3 -10 -26Q-7 -43 13 -54L10 -41L17 -46L9 -34L16 -36L-1 -12Q-3 -3 10 -6Q18 -15 28 -9Q27 -4 20 -5Q0 15 -33 -6Z"/>
    <path fill="#ff9724" d="M26 -9L45 -4L25 -6Z"/>
    <circle cx="24" cy="-9" r="1.5" fill="#10433c"/>
  </g>
}

function Canal() {
  return <>
    <Sky x={250} y={67} top="#358d99" base="#ffe698"/>
    <path fill="#87b687" d="M0 87Q147 55 211 107Q240 99 258 104Q292 87 311 95Q364 52 480 77V138H0Z"/>
    <path fill="#116e72" d="M0 128H480V280H0Z"/>
    <path fill="#52baa6" d="M169 128H343L270 142L332 158L262 161L358 175L210 205L102 186L193 160L135 152L212 145Z"/>
    <path fill="#ffed9a" d="M171 130L320 129L221 135L274 140L202 142L229 139ZM214 148L291 145L240 151ZM161 159L261 156L226 161ZM216 167L281 164L241 170ZM202 180L260 175L236 180Z"/>
    <path fill="#104f4c" d="M0 126H216L138 150L189 166L43 217L118 280H0ZM480 129H291L417 186L374 207L480 252Z"/>
    <path fill="#9cc34e" d="M0 127H214L145 144L195 151L102 162L129 175L56 185L86 190L0 207ZM480 124H276L350 146L318 147L351 157L480 172Z"/>
    <Cajeput x={193} y={133} s={.39}/><Cajeput x={282} y={131} s={.38}/>
    <Cajeput x={150} y={144} s={.73}/><Cajeput x={328} y={135} s={.68}/>
    <Cajeput x={103} y={158} s={.99}/><Cajeput x={388} y={153} s={1.16}/>
    <Cajeput x={33} y={188} s={1.46}/><Cajeput x={465} y={182} s={1.59}/>
    <path fill="#113e3a" d="M0 0H228Q191 27 148 27Q106 66 50 47L0 75ZM261 0H480V65Q398 26 345 44Q328 13 261 0Z"/>
    <Egret x={167} y={76} s={.92}/><Egret x={206} y={99} s={.45}/>
    {/* Cầu ván qua rừng tràm. */}
    <path fill="#542e22" d="M274 124L297 121L480 184V254L275 128Z"/>
    <path fill="#ffc272" d="M274 124L297 121L480 183V239Z"/>
    <path fill="#b96832" d="M287 131L309 126L298 133ZM309 144L341 136L319 149ZM348 166L392 153L356 172ZM407 199L469 181L419 206Z"/>
    <path fill="#623b2b" d="M273 114H276V136H273ZM298 120H302V154H298ZM339 131H345V192H339ZM407 154H417V256H407Z"/>
    <path stroke="#79432a" strokeWidth="4" fill="none" d="M273 115L341 133L480 180"/>
    <path fill="#eda451" d="M408 163L412 164V250L408 246ZM340 134H342V185L340 184Z"/>
    <path fill="#123c3b" d="M66 204L113 231L267 228L333 199Q194 217 66 204Z"/>
    <path fill="#83d8b0" d="M21 220L162 221L100 223ZM171 236L281 230L239 236ZM274 220L367 216L317 222ZM150 257L378 243L331 250Z"/>
    <path fill="#552a21" d="M48 179Q168 205 341 162Q315 197 253 214Q121 238 48 179Z"/>
    <path fill="#cb4827" d="M48 179Q186 202 341 162Q328 182 268 195Q136 227 48 179Z"/>
    <path fill="#ffae4c" d="M48 179Q192 196 341 162Q203 222 48 179Z"/>
    <path fill="#652d21" d="M66 183Q193 197 322 169Q194 206 66 183Z"/>
    <path fill="#ef9442" d="M123 207Q201 218 298 191Q238 218 134 211ZM109 186L126 184L133 193L118 193ZM249 180L261 178L269 186L256 188Z"/>
    <path fill="#ffa744" d="M129 183L166 154L202 183Q167 193 129 183Z"/>
    <path fill="#ffea99" d="M129 183L166 154L173 182Z"/>
    <path fill="#752d24" d="M208 169L289 221L282 222L205 171Z"/>
    <path fill="#f6ae50" d="M272 207L299 219L312 232L298 233L270 213Z"/>
    <path fill="#ffefb6" d="M218 182L238 175L255 185L226 189Z"/>
    <path fill="#0a3d3e" d="M0 204Q85 246 223 280H0ZM336 280Q431 260 480 221V280Z"/>
    <Flowers x={47} y={273} s={1.03}/><Flowers x={448} y={290} s={.84}/>
  </>
}

export function HillCard({role}:{role:string}) {
  return <svg viewBox="0 0 480 280" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
    {role==='boat' ? <Canal/> : role==='herbalist' ? <Basket/> : role==='sugar' ? <Fields/> : <Bench/>}
  </svg>
}
